import { Inject, Injectable } from "@nestjs/common";
import { Annotation, END, MemorySaver, messagesStateReducer, START, StateGraph } from "@langchain/langgraph";

import { RecommendationState } from "./interfaces/recommendation-state.interface";
import { GenerateResponseNode } from "../nodes/generate-response.node";
import { SearchCollegesNode } from "../nodes/search-colleges.node";
import { SearchCoursesNode } from "../nodes/search-courses.node";
import { ExtractTagsNode } from "../nodes/extract-tags.node";
import { IntentClassifierNode } from "../nodes/intent-classifier.node";
import { Intent } from "./enums/intent.enum";
import { ListCollegesNode } from "../nodes/list-colleges.node";
import { ListCoursesNode } from "../nodes/list-courses.node";
import { RecommendationAgentNode } from "../nodes/recommendation-agent.node";
import { RecommendationOutput } from "../schemas/recommendation-output.schema";
import { BaseMessage, HumanMessage } from "langchain";
import { PostgresSaver } from "@langchain/langgraph-checkpoint-postgres";

@Injectable()
export class RecommendationGraph {

    private readonly app;

    constructor(
        private readonly extractTagsNode: ExtractTagsNode,
        private readonly searchCoursesNode: SearchCoursesNode,
        private readonly searchCollegesNode: SearchCollegesNode,
        private readonly generateResponseNode: GenerateResponseNode,
        private readonly intentClassifier: IntentClassifierNode,
        private readonly listClassifierNode: ListCollegesNode,
        private readonly listCoursesNode: ListCoursesNode,
        private readonly recommendationAgentNode: RecommendationAgentNode,

        @Inject('POSTGRES_CHECKPOINTER')
        private readonly checkpointer: PostgresSaver,

    ) {

        const stateAnnotation = Annotation.Root({
            message: Annotation<string>(),
            tags: Annotation<string[]>(),
            courses: Annotation<any[]>(),
            colleges: Annotation<any[]>(),
            response: Annotation<string>(),
            intent: Annotation<Intent>(),
            ai_recommendations: Annotation<RecommendationOutput | undefined>(),
            messages: Annotation<BaseMessage[]>({
                reducer: messagesStateReducer,
                default: () => []
            })
        });

        const graph = new StateGraph(stateAnnotation)
            .addNode("classify_intent", (state: RecommendationState) => this.intentClassifier.execute(state),)
            .addNode("extract_tags", async (state: RecommendationState) => this.extractTagsNode.execute(state),)
            // .addNode("search_courses", async (state: RecommendationState) => this.searchCoursesNode.execute(state),)
            // .addNode("search_colleges", async (state: RecommendationState) => this.searchCollegesNode.execute(state),)
            .addNode("generate_response", async (state: RecommendationState) => this.generateResponseNode.execute(state),)
            .addNode('list_colleges', async (state: RecommendationState) => this.listClassifierNode.execute(state),)
            .addNode('list_courses', async (state: RecommendationState) => this.listCoursesNode.execute(state),)
            .addNode('recommendation_agent', async (state: RecommendationState) => this.recommendationAgentNode.execute(state),)
        // graph.addEdge(START, "extract_tags");
        graph.addEdge(START, "classify_intent");
        graph.addConditionalEdges('classify_intent', (state) => this.routeByIntent(state), {
            // extract_tags: "extract_tags",
            // search_courses: "search_courses",
            // search_colleges: "search_colleges",
            list_colleges: "list_colleges",
            list_courses: "list_courses",
            recommend: 'extract_tags',
            course_details: 'recommendation_agent'
        });
        // graph.addEdge("extract_tags", "search_courses");
        graph.addEdge("extract_tags", "recommendation_agent");
        graph.addEdge("recommendation_agent", END);

        // graph.addEdge("search_courses", "search_colleges");
        // graph.addEdge("search_colleges", "generate_response");
        graph.addEdge('list_colleges', 'generate_response');
        graph.addEdge("list_courses", 'generate_response');
        graph.addEdge("generate_response", END);

        // this.app = graph.compile({ checkpointer: new MemorySaver() });
        this.app = graph.compile({ checkpointer: this.checkpointer });
    }

    // Routing helper method
    private routeByIntent(state: RecommendationState): string {
        switch (state.intent) {
            case Intent.LIST_COURSES:
                return "list_courses";

            case Intent.LIST_COLLEGES:
                return "list_colleges";

            case Intent.RECOMMEND_COURSES:
            case Intent.RECOMMEND_COLLEGES:
                return "recommend";
            case Intent.COURSE_DETAILS:
                return 'course_details'

            default:
                return "extract_tags";
        }
    }

    async execute(message: string, thread_id: string) {
        const configs = {
            configurable: {
                thread_id: thread_id,
            },
        }
        // const state = await this.app.getState(configs);

        // console.log(state.values);

        return this.app.invoke(
            {
                message,
                messages: [
                    new HumanMessage(message)
                ]
            },
            configs
        );
    }
}
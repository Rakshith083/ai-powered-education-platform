import { Injectable } from "@nestjs/common";
import { Annotation, END, START, StateGraph } from "@langchain/langgraph";

import { RecommendationState } from "./interfaces/recommendation-state.interface";
import { GenerateResponseNode } from "../nodes/generate-response.node";
import { SearchCollegesNode } from "../nodes/search-colleges.node";
import { SearchCoursesNode } from "../nodes/search-courses.node";
import { ExtractTagsNode } from "../nodes/extract-tags.node";
import { IntentClassifierNode } from "../nodes/intent-classifier.node";
import { Intent } from "./enums/intent.enum";

@Injectable()
export class RecommendationGraph {

    private readonly app;

    constructor(
        private readonly extractTagsNode: ExtractTagsNode,
        private readonly searchCoursesNode: SearchCoursesNode,
        private readonly searchCollegesNode: SearchCollegesNode,
        private readonly generateResponseNode: GenerateResponseNode,
        private readonly intentClassifier: IntentClassifierNode
    ) {

        const stateAnnotation = Annotation.Root({
            message: Annotation<string>(),
            tags: Annotation<string[]>(),
            courses: Annotation<any[]>(),
            colleges: Annotation<any[]>(),
            response: Annotation<string>(),
            intent: Annotation<Intent>(),
        });

        const graph = new StateGraph(stateAnnotation)
            .addNode("classify_intent", (state: RecommendationState) => this.intentClassifier.execute(state))
            .addNode("extract_tags", async (state: RecommendationState) => this.extractTagsNode.execute(state),)
            .addNode("search_courses", async (state: RecommendationState) => this.searchCoursesNode.execute(state),)
            .addNode("search_colleges", async (state: RecommendationState) => this.searchCollegesNode.execute(state),)
            .addNode("generate_response", async (state: RecommendationState) => this.generateResponseNode.execute(state),)

        graph.addEdge(START, "classify_intent");

        graph.addConditionalEdges(
            "classify_intent",
            (state: RecommendationState) => this.routeByIntent(state),
            {
                // Map the return value of routeByIntent -> target node name
                [Intent.RECOMMEND_COURSES]: "extract_tags",
                [Intent.RECOMMEND_COLLEGES]: "extract_tags",
                [Intent.LIST_COURSES]: "search_courses",
                [Intent.LIST_COLLEGES]: "search_colleges",
                // [Intent.COURSE_DETAILS]: "course_details",
            }
        );

        // 4. Add a second branch after extract_tags (since both recommendation intents use tags)
        graph.addConditionalEdges(
            "extract_tags",
            (state: RecommendationState) => state.intent,
            {
                [Intent.RECOMMEND_COURSES]: "search_courses",
                [Intent.RECOMMEND_COLLEGES]: "search_colleges",
            }
        );
        // After search_courses: skip summary if user just asked to list courses
        graph.addConditionalEdges(
            "search_courses",
            (state: RecommendationState) =>
                state.intent === Intent.LIST_COURSES ? END : "search_colleges",
            {
                [END]: END,
                search_colleges: "search_colleges",
            }
        );

        // After search_colleges: skip summary if user just asked to list colleges
        graph.addConditionalEdges(
            "search_colleges",
            (state: RecommendationState) =>
                state.intent === Intent.LIST_COLLEGES ? END : "generate_response",
            {
                [END]: END,
                generate_response: "generate_response",
            }
        );

        graph.addEdge("generate_response", END);

        this.app = graph.compile();
    }

    // Routing helper method
    private routeByIntent(state: RecommendationState): Intent {
        // Fallback to LIST_COURSES if intent is somehow undefined
        return state.intent ?? Intent.LIST_COURSES;
    }

    async execute(message: string) {

        return this.app.invoke({
            message,
            tags: [],
            courses: [],
            colleges: [],
            response: "",
            intent: Intent.LIST_COURSES,
        });
    }
}
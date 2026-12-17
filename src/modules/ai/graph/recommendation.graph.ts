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
            // .addNode("classify_intent", (state: RecommendationState) => this.intentClassifier.execute(state))
            .addNode("extract_tags", async (state: RecommendationState) => this.extractTagsNode.execute(state),)
            .addNode("search_courses", async (state: RecommendationState) => this.searchCoursesNode.execute(state),)
            .addNode("search_colleges", async (state: RecommendationState) => this.searchCollegesNode.execute(state),)
            .addNode("generate_response", async (state: RecommendationState) => this.generateResponseNode.execute(state),)

       graph.addEdge(START, "extract_tags");
       graph.addEdge("extract_tags", "search_courses");
       graph.addEdge("search_courses", "search_colleges");
       graph.addEdge("search_colleges", "generate_response");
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
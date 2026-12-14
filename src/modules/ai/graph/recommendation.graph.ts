import { Injectable } from "@nestjs/common";
import { RecommendationState } from "../interfaces/recommendation-state.interface";
import { GenerateResponseNode } from "../nodes/generate-response.node";
import { SearchCollegesNode } from "../nodes/search-colleges.node";
import { SearchCoursesNode } from "../nodes/search-courses.node";
import { ExtracttagsNode } from "../nodes/extract-tags.node";
import { Annotation, END, START, StateGraph } from "@langchain/langgraph";


@Injectable()
export class RecommendationGraph {

    constructor(
        private readonly extractTagsNode:
            ExtracttagsNode,

        private readonly searchCoursesNode:
            SearchCoursesNode,

        private readonly searchCollegesNode:
            SearchCollegesNode,

        private readonly generateResponseNode:
            GenerateResponseNode,
    ) { }

    // async execute(
    //     message: string,
    // ): Promise<RecommendationState> {

    //     let state: RecommendationState = {
    //         message,
    //         tags: [],
    //         courses: [],
    //         colleges: [],
    //         response: '',
    //     };

    //     state = await this.extractTagsNode.execute(state,);

    //     state = await this.searchCoursesNode.execute(state,);

    //     state = await this.searchCollegesNode.execute(state,);

    //     state = await this.generateResponseNode.execute(state,);

    //     return state;
    // }

    async execute(message: string) {

        const stateAnnotation = Annotation.Root({
            message: Annotation<string>(),
            tags: Annotation<string[]>(),
            courses: Annotation<string[]>(),
            colleges: Annotation<string[]>(),
            response: Annotation<string>(),
        })

        const graph = new StateGraph(stateAnnotation);

        //Define Nodes
        graph.addNode(
            'extract_tags',
            async (state: RecommendationState) => { return await this.extractTagsNode.execute(state) }
        );

        graph.addNode(
            'search_courses',
            async (state: RecommendationState) => { return await this.searchCoursesNode.execute(state) }
        )

        graph.addNode(
            'search_colleges',
            async (state: RecommendationState) => { return await this.searchCollegesNode.execute(state) }
        )

        graph.addNode(
            'generate_response',
            async (state: RecommendationState) => { return await this.generateResponseNode.execute(state) }
        )

        //Define edges
        graph.addEdge(START, "extract_tags",);
        graph.addEdge("extract_tags", "search_courses",);
        graph.addEdge("search_courses", "search_colleges",);
        graph.addEdge("search_colleges", "generate_response",);
        graph.addEdge("generate_response", END,);

        const app = graph.compile();
    }
}

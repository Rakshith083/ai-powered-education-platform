import { Injectable, Inject } from "@nestjs/common";
import { RecommendationState } from "../graph/interfaces/recommendation-state.interface";
import type { AiModel } from "../models/interfaces/ai-model.interface";
import { CustomLogger } from "src/common/logger/custom-logger/custom-logger";

@Injectable()
export class GenerateResponseNode {

    constructor(
        @Inject('AI_MODEL')
        private readonly model: AiModel,
    ) { }
    private readonly logger = new CustomLogger(GenerateResponseNode.name)
    async execute(
        state: RecommendationState,
    ): Promise<RecommendationState> {
        this.logger.log("Running summary generation");
        const prompt = `
            You are an education advisor helping a student choose a course or college.

            Student query:
            ${state.message}

            Extracted interests/tags:
            ${JSON.stringify(state.tags)}

            Courses found by the system:
            ${JSON.stringify(state.courses)}

            Colleges found by the system:
            ${JSON.stringify(state.colleges)}

            Instructions:
            - Use only the courses and colleges provided above.
            - Do not invent courses, colleges, course details, or links.
            - Recommend the most relevant options based on the student's query and extracted tags.
            - Explain briefly why each recommendation matches the student's interests.
            - Present recommendations as a numbered list.
            - If no courses or colleges are available, clearly state that no matching results were found.
            - Keep the response concise, helpful, and easy to read.
            `;

        state.response = await this.model.invoke(prompt,);
        this.logger.log("Summary generation completed")
        return state;
    }
}
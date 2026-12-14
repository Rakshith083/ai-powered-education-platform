import { Injectable, Inject } from "@nestjs/common";
import { RecommendationState } from "../interfaces/recommendation-state.interface";
import type { AiModel } from "../models/interfaces/ai-model.interface";

@Injectable()
export class GenerateResponseNode {

    constructor(
        @Inject('AI_MODEL')
        private readonly model: AiModel,
    ) { }

    async execute(
        state: RecommendationState,
    ): Promise<RecommendationState> {

        const prompt = `
            Student Query:
            ${state.message}

            Tags:
            ${JSON.stringify(state.tags)}

            Courses:
            ${JSON.stringify(state.courses)}

            Colleges:
            ${JSON.stringify(state.colleges)}

            Generate a helpful recommendation.
            `;

        state.response = await this.model.invoke(prompt,);

        return state;
    }
}
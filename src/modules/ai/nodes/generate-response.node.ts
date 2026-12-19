import { Injectable, Inject } from "@nestjs/common";
import { RecommendationState } from "../graph/interfaces/recommendation-state.interface";
import type { AiModel } from "../models/interfaces/ai-model.interface";
import { CustomLogger } from "src/common/logger/custom-logger/custom-logger";
import { PromptsClass } from "../prompts/prompts";

@Injectable()
export class GenerateResponseNode {

    constructor(
        @Inject('AI_MODEL')
        private readonly model: AiModel,

        private prompts: PromptsClass
    ) { }
    private readonly logger = new CustomLogger(GenerateResponseNode.name)
    async execute(
        state: RecommendationState,
    ): Promise<RecommendationState> {
        this.logger.log("Running summary generation");
        const prompt = this.prompts.generateSummaryPrompt(state);

        state.response = await this.model.invoke(prompt,);
        this.logger.log("Summary generation completed")
        return state;
    }
}
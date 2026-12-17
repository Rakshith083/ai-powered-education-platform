import { Injectable, Inject } from "@nestjs/common";
import { RecommendationState } from "../graph/interfaces/recommendation-state.interface";
import type { AiModel } from "../models/interfaces/ai-model.interface";
import { Intent } from "../graph/enums/intent.enum";
import { CustomLogger } from "src/common/logger/custom-logger/custom-logger";

@Injectable()
export class IntentClassifierNode {

    constructor(
        @Inject('AI_MODEL')
        private readonly model: AiModel,
    ) { }
    private readonly logger = new CustomLogger(IntentClassifierNode.name)

    async execute(state: RecommendationState,): Promise<RecommendationState> {
        this.logger.log("Running intent classifier")
        const prompt = `
                Deeply analyse the user's query, and classify the intent as any one of the given list.
                Intent Lists:
                1.    ${Intent.RECOMMEND_COLLEGES}
                2.    ${Intent.RECOMMEND_COLLEGES}
                3.    ${Intent.LIST_COURSES}
                4.    ${Intent.LIST_COLLEGES}

                User's query:
                ${state.message}

                Return only the intent as string.
                `;

        let intentResponse: string;
        try { intentResponse = await this.model.invoke(prompt) }
        catch (e) {
            this.logger.error(`Error invoking AI model for intent classification: ${e}`)
            throw new Error(`Error invoking AI model for intent classification: ${e}`);
        }

        const intentMap: Record<string, Intent> = {
            [Intent.LIST_COURSES]: Intent.LIST_COURSES,
            [Intent.LIST_COLLEGES]: Intent.LIST_COLLEGES,
            [Intent.RECOMMEND_COURSES]: Intent.RECOMMEND_COURSES,
            [Intent.RECOMMEND_COLLEGES]: Intent.RECOMMEND_COLLEGES,
            [Intent.COURSE_DETAILS]: Intent.COURSE_DETAILS,
        };

        console.log(intentResponse)
        const intent = intentMap[intentResponse.trim()];

        if (!intent) {
            this.logger.error(`Failed to classify intent`)
            throw new Error(`Invalid intent returned by the model: ${intentResponse}`);
        }
        this.logger.log(`Intent found: ${intent}`)
        state.intent = intent;
        return state;
    }
}
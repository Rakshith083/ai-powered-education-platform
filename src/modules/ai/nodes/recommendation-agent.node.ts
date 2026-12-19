import { Injectable } from "@nestjs/common";
import { RecommendationAgent } from "../agents/recommendation.agent";
import { RecommendationState } from "../graph/interfaces/recommendation-state.interface";
import { CustomLogger } from "src/common/logger/custom-logger/custom-logger";
import { RecommendationOutputSchema } from "../schemas/recommendation-output.schema";

@Injectable()
export class RecommendationAgentNode {
    constructor(
        private readonly recommendationAgent: RecommendationAgent
    ) { }

    private logger = new CustomLogger(RecommendationAgentNode.name);

    async execute(state: RecommendationState): Promise<Partial<RecommendationState>> {
        this.logger.log(`Running ${RecommendationAgentNode.name}`);
        const result = await this.recommendationAgent.execute(state.message, state.tags);
        // this.logger.log("STRUCTURED RESPONSE:" + JSON.stringify(result.structuredResponse))
        // const finalMessage = result.messages.at(-1);

        const output = RecommendationOutputSchema.parse(result.structuredResponse)

        // const response =
        //     typeof finalMessage?.content === 'string'
        //         ? finalMessage.content
        //         : '';

        return {
            ai_recommendations: output,
            response: output.summary,
        };
    }
}
import { Injectable, Inject } from "@nestjs/common";
import type { AiModel } from "./models/interfaces/ai-model.interface";
import { SearchCoursesTool } from "./tools/search-courses.tool";
import { InterestAgent } from "./agents/interest.agent";
import { InterestExtractorProvider } from "./provider/interest-extractor.provider.ts";

@Injectable()
export class AiService {
    constructor(
        @Inject('AI_MODEL')
        private readonly model: AiModel,

        private readonly interestAgent: InterestAgent,
        private readonly interestExtractor: InterestExtractorProvider,
    ) { }

    async chat(prompt: string) {
        const interests = await this.interestExtractor.extract(prompt);
        const recommendations = await this.interestAgent.execute(interests);

        const summary = await this.model.invoke(`Student interests: ${interests.join(', ')}
                            Recommendations: ${JSON.stringify(recommendations)}
                            Generate a short recommendation.
                        `);
        return {
            recommendations,
            summary
        };
    }

}
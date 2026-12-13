import { Injectable, Inject } from "@nestjs/common";
import type { AiModel } from "./models/interfaces/ai-model.interface";
import { InterestAgent } from "./agents/interest.agent";
import { InterestExtractorProvider } from "./provider/interest-extractor.provider.ts";
import prompts from "./configs/prompts";
import { CourseRecommendation } from "./tools/interfaces/course-recommendation.interface";

@Injectable()
export class AiService {
    constructor(
        @Inject('AI_MODEL')
        private readonly model: AiModel,

        private readonly interestAgent: InterestAgent,
        private readonly interestExtractor: InterestExtractorProvider,
    ) { }

    async chat(user_prompt: string) {
        const interests = await this.interestExtractor.extract(user_prompt);

        const recommendations: CourseRecommendation[] = await this.interestAgent.execute(interests);
        if (recommendations.length === 0) {
            return { recommendations: "", summary: "" };
        }
        const prompt = prompts.RECOMMENDATIONS
            .replace(`{{interests}}`, interests.join(', '))
            .replace(`{{recommendations}}`, JSON.stringify(recommendations));
        const summary = await this.model.invoke(prompt);
        return { recommendations, summary };

    }

}
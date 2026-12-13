import { Injectable, Inject } from "@nestjs/common";
import type { AiModel } from "./models/interfaces/ai-model.interface";
import { InterestAgent } from "./agents/interest.agent";
import { InterestExtractorProvider } from "./provider/interest-extractor.provider.ts";
import prompts from "./configs/prompts";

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
        if (interests.length) {
            const recommendations = await this.interestAgent.execute(interests);
            const prompt = prompts.RECOMMENDATIONS
                .replace(`{{interests}}`, interests.join(', '))
                .replace(`{{recommendations}}`, JSON.stringify(recommendations));
            const summary = await this.model.invoke(prompt);
            return { recommendations, summary };
        }
        else {
            return { recommendations: null, summary: "" };
        }
    }

}
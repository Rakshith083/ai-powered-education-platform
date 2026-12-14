import { Injectable } from "@nestjs/common";
import { CourseRecommendationAgent } from "./agents/course-recommendation.agent";
import { TagExtractorProvider } from "./provider/tag-extractor.provider.ts";
import { PromptsClass } from "./prompts/prompts";
import { RecommendationGraph } from "./graph/recommendation.graph";

@Injectable()
export class AiService {
    constructor(
        private readonly tagExtractor: TagExtractorProvider,
        private readonly courseRecommendationAgent: CourseRecommendationAgent,
        private readonly prompts: PromptsClass,
        private readonly recommendationGraph: RecommendationGraph
    ) { }

    async chat(message: string) {

        //Direct model.invoke
        /*
        const interests = await this.tagExtractor.extract(user_prompt);

        const recommendations: CourseRecommendation[] = await this.interestAgent.execute(interests);
        if (recommendations.length === 0) {
            return { recommendations: "", summary: "" };
        }
        const prompt = prompts.RECOMMENDATIONS
            .replace(`{{interests}}`, interests.join(', '))
            .replace(`{{recommendations}}`, JSON.stringify(recommendations));
        const summary = await this.model.invoke(prompt);
        return { recommendations, summary };
        */

        //Invocation through model
        /*
        const extractedTags = await this.tagExtractor.extract(message);
        const result = await this.courseRecommendationAgent.invoke({
            messages: [
                {
                    role: 'user',
                    content: this.prompts.searchCoursePrompt(message, extractedTags),
                },
            ],
        });
        const finalMessage = result.messages[result.messages.length - 1];
        return finalMessage.content.toString();
        */

        //Invocation through LANGRAPH
        const result = await this.recommendationGraph.execute(message)
        return result.response;
    }
}
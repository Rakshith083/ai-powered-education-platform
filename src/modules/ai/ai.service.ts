import { Injectable } from "@nestjs/common";
import { CourseRecommendationAgent } from "./agents/course-recommendation.agent";
import { TagExtractorProvider } from "./provider/tag-extractor.provider.ts";
import { PromptsClass } from "./prompts/prompts";
import { RecommendationGraph } from "./graph/recommendation.graph";
import { IntentEvaluatorService } from "./evaluations/intent-evaluator.service";

@Injectable()
export class AiService {
    constructor(
        private readonly tagExtractor: TagExtractorProvider,
        private readonly courseRecommendationAgent: CourseRecommendationAgent,
        private readonly prompts: PromptsClass,
        private readonly recommendationGraph: RecommendationGraph,
        private readonly intentEvaluatorService:IntentEvaluatorService

    ) { }

    async chat(message: string, thread_id: string) {

        /*
         * Reference implementation: direct model invocation.
         *
         * This flow extracts interests, retrieves matching course recommendations,
         * builds a prompt with those recommendations, and asks the model to
         * generate a summary. It is kept here as a simple non-agent alternative.
         */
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

        /*
         * Reference implementation: invocation through a LangChain agent.
         *
         * This flow extracts course tags, sends them with the original user message
         * to the course recommendation agent, and returns the agent's final message.
         * The agent can use its configured tools to retrieve course information.
         */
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

        // Active implementation: invoke the recommendation graph.
        // The graph coordinates intent classification, tag extraction, course/college
        // searches, and final response generation.
        const result = await this.recommendationGraph.execute(message, thread_id)
        return result;
    }
}
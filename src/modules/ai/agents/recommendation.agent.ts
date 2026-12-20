import { BaseMessage, createAgent } from "langchain";
import { SearchCollegesTool } from "../tools/search-colleges.tool";
import { SearchCoursesTool } from "../tools/search-courses.tool";
import type { AiModel } from "../models/interfaces/ai-model.interface";
import { Inject, Injectable } from "@nestjs/common";
import { CustomLogger } from "src/common/logger/custom-logger/custom-logger";
import { PromptsClass } from "../prompts/prompts";
import { RecommendationOutputSchema } from "../schemas/recommendation-output.schema";
import { RecommendationState } from "../graph/interfaces/recommendation-state.interface";

@Injectable()
export class RecommendationAgent {

    private readonly agent: ReturnType<typeof createAgent>;
    private logger = new CustomLogger(RecommendationAgent.name);
    constructor(
        private readonly searchCoursesTool: SearchCoursesTool,
        private readonly searchCollegesTool: SearchCollegesTool,
        @Inject('AI_MODEL')
        private readonly model: AiModel,
        private readonly prompts: PromptsClass,
    ) {
        this.agent = createAgent(
            {
                model: this.model.getModel(),
                tools: [
                    this.searchCoursesTool.searchCourseByInterestTool(),
                    this.searchCollegesTool.searchCollegesByCourseIdsTool(),
                    this.searchCoursesTool.getCourseDetailTool()
                ],
                systemPrompt: this.prompts.recommendationAgentPrompt(),
                responseFormat: RecommendationOutputSchema,
            }
        )
    }

    async execute(state:RecommendationState) {
        this.logger.log(`Invoking agent`);
        
        return this.agent.invoke({
            messages: [
                {
                    role: 'user',
                    content: `
                        Student request:
                        ${state.message}

                        Validated course tags:
                        ${JSON.stringify(state.tags)}

                        Use these tags when calling search_courses.
                        Answer the student's original request.`
                },
                ...state.messages,
            ]
        })
    }
}
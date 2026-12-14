import { Injectable, Inject } from "@nestjs/common";
import type { AiModel } from "./models/interfaces/ai-model.interface";
import { InterestAgent } from "./agents/interest.agent";
import { TagExtractorProvider } from "./provider/tag-extractor.provider.ts";
import prompts from "./configs/prompts";
import { CourseRecommendation } from "./tools/interfaces/course-recommendation.interface";
import { CoursesService } from "../courses/courses.service";
import { createAgent, tool } from "langchain";
import { z } from "zod";
import { CustomLogger } from "src/common/logger/custom-logger/custom-logger";

@Injectable()
export class AiService {
    constructor(
        @Inject('AI_MODEL')
        private readonly model: AiModel,

        private readonly interestAgent: InterestAgent,
        private readonly tagExtractor: TagExtractorProvider,
        private readonly coursesService: CoursesService
    ) { }

    private readonly logger = new CustomLogger(AiService.name);

    async chat(message: string) {
        // const interests = await this.interestExtractor.extract(user_prompt);

        // const recommendations: CourseRecommendation[] = await this.interestAgent.execute(interests);
        // if (recommendations.length === 0) {
        //     return { recommendations: "", summary: "" };
        // }
        // const prompt = prompts.RECOMMENDATIONS
        //     .replace(`{{interests}}`, interests.join(', '))
        //     .replace(`{{recommendations}}`, JSON.stringify(recommendations));
        // const summary = await this.model.invoke(prompt);
        // return { recommendations, summary };

        const agent = createAgent({
            model: this.model.getModel(),
            tools: [
                this.getSearchCoursesTool()
            ]
        });

        const extracted_tags = await this.tagExtractor.extract(message);
        const result = await agent.invoke({
            messages: [
                {
                    role: 'user',
                    content: `Find courses for these tags:${JSON.stringify(extracted_tags)}`,
                },
            ],
        });

        return result;

    }

    private getSearchCoursesTool() {
        return tool(
            async ({ tags }) => {
                // const extracted_tags = await this.tagExtractor.extract(message);
                return this.coursesService.findCoursesByTags(tags);
            },
            {
                name: "search_courses",
                description:"Search courses using course tags. The tags must contain valid course tag names.",
                schema: z.object({
                    tags: z.array(z.string())
                })
            });
    }

}
import { Inject, Injectable } from "@nestjs/common";
import { createAgent, tool } from "langchain";
import { z } from "zod";
import { CoursesService } from "../../courses/courses.service";
import type { AiModel } from "../models/interfaces/ai-model.interface";
import { SearchCoursesTool } from "../tools/search-courses.tool";

@Injectable()
export class CourseRecommendationAgent {
    private readonly agent;

    constructor(
        @Inject('AI_MODEL')
        private readonly model: AiModel,

        private searchCoursesTool: SearchCoursesTool
    ) {
        this.agent = createAgent({
            model: this.model.getModel(),
            tools: [
                this.searchCoursesTool.fetchAllCoursesTool(),
                this.searchCoursesTool.searchCourseByInterestTool()
            ],
        });
    }

    invoke(input: Parameters<typeof this.agent.invoke>[0]) {
        return this.agent.invoke(input);
    }


}

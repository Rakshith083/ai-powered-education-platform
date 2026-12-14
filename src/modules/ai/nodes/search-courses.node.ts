import { Injectable } from "@nestjs/common";
import { CoursesService } from "src/modules/courses/courses.service";
import { RecommendationState } from "../graph/interfaces/recommendation-state.interface";
import { CustomLogger } from "src/common/logger/custom-logger/custom-logger";

@Injectable()
export class SearchCoursesNode {
    constructor(
        private readonly coursesService: CoursesService
    ) { }
    private readonly logger = new CustomLogger(SearchCoursesNode.name)
    async execute(state: RecommendationState): Promise<RecommendationState> {
        this.logger.log("Running search course node");
        state.courses = await this.coursesService.findCoursesByTags(state.tags)
        return state;
    }
}
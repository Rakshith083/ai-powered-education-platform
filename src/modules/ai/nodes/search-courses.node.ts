import { Injectable } from "@nestjs/common";
import { CoursesService } from "src/modules/courses/courses.service";
import { RecommendationState } from "../interfaces/recommendation-state.interface";

@Injectable()
export class SearchCoursesNode {
    constructor(
        private readonly coursesService: CoursesService
    ) { }

    async execute(state: RecommendationState): Promise<RecommendationState> {
        state.courses = await this.coursesService.findCoursesByTags(state.tags)
        return state;
    }
}
import { Injectable } from "@nestjs/common";
import { CoursesService } from "src/modules/courses/courses.service";
import { RecommendationState } from "../interfaces/recommendation-state.interface";
import { CollegesService } from "src/modules/colleges/colleges.service";

@Injectable()
export class SearchCollegesNode {
    constructor(
        private readonly collegeService: CollegesService
    ) { }

    async execute(state: RecommendationState): Promise<RecommendationState> {
        state.colleges = await this.collegeService.findCollegesByCourseIds(state.courses.map(i => i.id))
        return state;
    }
}
import { Injectable } from "@nestjs/common";
import { CoursesService } from "src/modules/courses/courses.service";
import { RecommendationState } from "../graph/interfaces/recommendation-state.interface";
import { CollegesService } from "src/modules/colleges/colleges.service";
import { CustomLogger } from "src/common/logger/custom-logger/custom-logger";

@Injectable()
export class SearchCollegesNode {
    constructor(
        private readonly collegeService: CollegesService
    ) { }
    private readonly logger = new CustomLogger(SearchCollegesNode.name)
    async execute(state: RecommendationState): Promise<RecommendationState> {
        this.logger.log("Running search college node")
        state.colleges = await this.collegeService.findCollegesByCourseNames(state.courses.map(i => i.name))
        return state;
    }
}
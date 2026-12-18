import { Injectable } from "@nestjs/common";
import { CollegesService } from "src/modules/colleges/colleges.service";
import { RecommendationState } from "../graph/interfaces/recommendation-state.interface";
import { CoursesService } from "src/modules/courses/courses.service";
import { CustomLogger } from "src/common/logger/custom-logger/custom-logger";

@Injectable()
export class ListCoursesNode {
    constructor(
        private readonly courseService: CoursesService
    ) { }
    private readonly logger=new CustomLogger(ListCoursesNode.name)

    async execute(state: RecommendationState): Promise<RecommendationState> {
        this.logger.log('Running list colleges node');
        const courses = await this.courseService.fetchAllCourses();
        state.courses = courses.courses;
        return state;
    }
}
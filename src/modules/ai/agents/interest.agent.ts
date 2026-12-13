import { Injectable } from "@nestjs/common";
import { SearchCoursesTool } from "../tools/search-courses.tool";
import { CourseRecommendation } from "../tools/interfaces/course-recommendation.interface";

@Injectable()
export class InterestAgent {
  constructor(
    private readonly searchCoursesTool: SearchCoursesTool,
  ) {}

  async execute(interests: string[]):Promise<CourseRecommendation[]> {
    return this.searchCoursesTool.execute(interests);
  }
}
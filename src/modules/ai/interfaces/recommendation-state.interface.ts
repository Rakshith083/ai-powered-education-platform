import { College } from "src/modules/colleges/college.entity";
import { Course } from "src/modules/courses/courses.entity";

export interface RecommendationState {
  message: string;

  tags: string[];

  courses: Course[];

  colleges: College[];

  response: string;
}
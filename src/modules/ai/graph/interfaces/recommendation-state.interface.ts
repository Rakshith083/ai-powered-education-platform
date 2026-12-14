import { College } from "src/modules/colleges/college.entity";
import { Course } from "src/modules/courses/courses.entity";
import { Intent } from "../enums/intent.enum";

export interface RecommendationState {
  message: string;
  tags: string[];
  courses: Course[];
  colleges: College[];
  response: string;
  intent: Intent;
}
import { College } from "src/modules/colleges/college.entity";
import { Course } from "src/modules/courses/courses.entity";
import { Intent } from "../enums/intent.enum";
import { RecommendationOutput } from "../../schemas/recommendation-output.schema";
import { BaseMessage } from "langchain";

export interface RecommendationState {
  message: string;
  tags: string[];
  courses: Course[];
  colleges: College[];
  response: string;
  intent: Intent;
  // AI-generated structured recommendations
  ai_recommendations?: RecommendationOutput;
  messages: BaseMessage[];
}
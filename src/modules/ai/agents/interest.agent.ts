import { Injectable } from "@nestjs/common";
import { SearchCoursesTool } from "../tools/search-courses.tool";

@Injectable()
export class InterestAgent {
  constructor(
    private readonly searchCoursesTool: SearchCoursesTool,
  ) {}

  async execute(interests: string[]) {
    return this.searchCoursesTool.execute(interests);
  }
}
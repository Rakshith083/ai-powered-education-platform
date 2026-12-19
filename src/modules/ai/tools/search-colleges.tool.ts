import { tool } from "@langchain/core/tools";
import { Injectable } from "@nestjs/common";
import { CustomLogger } from "src/common/logger/custom-logger/custom-logger";
import { CollegesService } from "src/modules/colleges/colleges.service";
import z from "zod";

@Injectable()
export class SearchCollegesTool {
    constructor(
        private readonly collegesService: CollegesService
    ) { }

    private logger = new CustomLogger(SearchCollegesTool.name)

    public searchCollegesByCourseIdsTool() {
        this.logger.log('Executing tool [searchCollegesByCourseIdsTool]')
        return tool(
            async ({ courseIds }) => {
                const colleges = await this.collegesService.findCollegesByCourseIds(courseIds);
                return colleges;
            },
            {
                name: 'search_colleges',
                description: `
                    Find colleges offering specific courses.

                    Use this tool when a student asks which
                    colleges offer courses.

                    The course IDs should come from the
                    search_courses tool results.
                `,
                schema: z.object({
                    courseIds: z.array(z.number().int()).describe('Course IDs obtained from course search results')
                })
            }
        )
    }
}
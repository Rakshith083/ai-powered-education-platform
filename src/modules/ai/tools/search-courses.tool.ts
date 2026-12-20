import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { CourseTagMap } from "src/modules/course-tag-map/course-tag-map.entity";
import { CourseTag } from "src/modules/course-tags/course-tags.entity";
import { Course } from "src/modules/courses/courses.entity";
import { ILike, In, Repository } from "typeorm";
import { CourseRecommendation } from "./interfaces/course-recommendation.interface";
import { tool } from "@langchain/core/tools";
import { z } from "zod";
import { CoursesService } from "src/modules/courses/courses.service";
import { CustomLogger } from "src/common/logger/custom-logger/custom-logger";

@Injectable()
export class SearchCoursesTool {
    constructor(
        @InjectRepository(Course)
        private readonly courseRespo: Repository<Course>,

        @InjectRepository(CourseTagMap)
        private readonly courseTagMapRepo: Repository<CourseTagMap>,

        @InjectRepository(CourseTag)
        private readonly courseTagRepo: Repository<CourseTag>,

        private readonly coursesService: CoursesService
    ) { }
    private readonly logger = new CustomLogger(SearchCoursesTool.name)
    async execute(interests: string[],): Promise<CourseRecommendation[]> {

        const whereConditions = interests.flatMap(
            (interest) => [
                { name: ILike(`%${interest}%`) },
                { description: ILike(`%${interest}%`) },
            ],
        );

        const tags = await this.courseTagRepo.find({ where: whereConditions, });

        const matchedTagIds = tags.map((tag) => tag.id,);

        const matchedTagNames = new Map(
            tags.map((tag) => [tag.id, tag.name]),
        );

        const courseMaps = await this.courseTagMapRepo.find({
            where: {
                tagId: In(matchedTagIds),
            },
            relations: {
                course: {
                    collegeCourseMaps: {
                        college: true,
                    },
                },
                courseTag: true,
            },
        });

        const courseResults = new Map<number, CourseRecommendation>();

        for (const map of courseMaps) {
            const courseId = map.course.id;
            if (!courseResults.has(courseId)) {
                const colleges = map.course.collegeCourseMaps.map((ccm) => ccm.college);
                courseResults.set(courseId, {
                    id: courseId,
                    name: map.course.name,
                    matchedTags: [],
                    score: 0,
                    colleges: [...new Set(colleges.map(c => c.id))].map(i => {
                        const college = colleges.find(item => item.id === i)
                        return {
                            id: college!.id,
                            name: college!.name
                        }
                    }),
                });
            }

            const item = courseResults.get(courseId)!;
            const tagName = matchedTagNames.get(
                map.tagId,
            );
            if (tagName && !item.matchedTags.includes(tagName)) {
                item.matchedTags.push(tagName);
                // score = number of matched tags
                item.score++;
            }
        }

        return [...courseResults.values()]
            .sort((a, b) => b.score - a.score,);
    }

    public searchCourseByInterestTool() {
        this.logger.log('Executing tool [searchCourseByInterestTool]')
        return tool(
            async ({ tags, interests }) => {
                // const extracted_tags = await this.tagExtractor.extract(message);
                const courses = await this.coursesService.findCoursesByTags(tags);
                return courses.map(c => ({ id: c.id, name: c.name, description: c.description, "duration": c.duration }));
            },
            {
                name: "search_courses",
                // description: "Search courses using course tags. The tags must contain valid course tag names.",
                description: `
                Search courses based on student interests.
                Use valid database course tags to find matching courses.
                Return courses that match the supplied tags.
            `,
                schema: z.object({
                    interests: z.array(z.string()).optional(),
                    tags: z.array(z.string()),
                })
            }
        )
    }

    public fetchAllCoursesTool() {
        return tool(
            async () => {
                // const extracted_tags = await this.tagExtractor.extract(message);
                // const courses =
                return await this.coursesService.fetchAllCourses();
            },
            {
                name: "fetch_courses",
                // description: "Search courses using course tags. The tags must contain valid course tag names.",
                description: "Get all courses"
            }
        )
    }

    public getCourseDetailTool() {
        return tool(
            async ({ courseId }) => {
                return await this.coursesService.getCourseById(courseId);
            },
            {
                name: "fetch_course_detail",
                description: "Get the details for a course by its numeric course ID.",
                schema: z.object({
                    courseId: z.number().int().describe("Course ID obtained from course search results")
                })
            }
        )
    }

}
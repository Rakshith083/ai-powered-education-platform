import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { CourseTagMap } from "src/modules/course-tag-map/course-tag-map.entity";
import { CourseTag } from "src/modules/course-tags/course-tags.entity";
import { Course } from "src/modules/courses/courses.entity";
import { ILike, In, Repository } from "typeorm";
import { CourseRecommendation } from "./interfaces/course-recommendation.interface";

@Injectable()
export class SearchCoursesTool {
    constructor(
        @InjectRepository(Course)
        private readonly courseRespo: Repository<Course>,

        @InjectRepository(CourseTagMap)
        private readonly courseTagMapRepo: Repository<CourseTagMap>,

        @InjectRepository(CourseTag)
        private readonly courseTagRepo: Repository<CourseTag>,
    ) { }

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

}
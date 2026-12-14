import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Course } from './courses.entity';
import { Repository } from 'typeorm';
import { CustomLogger } from 'src/common/logger/custom-logger/custom-logger';

@Injectable()
export class CoursesService {
    constructor(
        @InjectRepository(Course)
        private readonly courseRepo: Repository<Course>,

    ) {

    }

    private readonly logger=new CustomLogger(CoursesService.name)

    public async findCoursesByTags(tags: string[]): Promise<Course[]> {
        if (tags.length === 0) {
            return [];
        }
        const tagsArr:string[] = tags.map(
            item => `%${item.toLowerCase()}%`,
        );

        const courses = await this.courseRepo
            .createQueryBuilder('course')
            .leftJoinAndSelect('course.courseTagMaps', 'courseTagMap')
            .leftJoinAndSelect('courseTagMap.courseTag', 'courseTag')
            .where(
                `LOWER(courseTag.name) LIKE ANY(:tagsArr)`,
                // OR LOWER(COALESCE(courseTag.description, '')) LIKE ANY(:tagsArr)`,
                { tagsArr },
            )
            .getMany()

        return courses;
    }
}

import { Injectable, NotFoundException } from '@nestjs/common';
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

    private readonly logger = new CustomLogger(CoursesService.name)

    public async findCoursesByTags(tags: string[]): Promise<Course[]> {
        this.logger.log(`fetching courses for :${JSON.stringify(tags)} tags`);
        if (tags.length === 0) {
            this.logger.log(`No tags found`)
            // throw new NotFoundException('No Tags found');
            return [];
        }
        const tagsArr: string[] = tags.map(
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
        this.logger.log(`${courses.length} courses found`)
        return courses;
    }

    public async fetchAllCourses(): Promise<{ courses: Course[], totalCourseCount: number }> {
        this.logger.log(`listing all courses`);
        const [courses, count] = await this.courseRepo.findAndCount({ select: { name: true, description: true, "level": true } });
        return { courses, totalCourseCount: count }

    }

    public async getCourseById(id: number) {
        this.logger.log('fetching course details by Id '+id)
        return await this.courseRepo.findOneBy({ id });
    }
}

import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Course } from './courses.entity';
import { Repository } from 'typeorm';

@Injectable()
export class CoursesService {
    constructor(
        @InjectRepository(Course)
        private readonly courseRepo: Repository<Course>,

    ) {

    }

    public async findCoursesByTags(interest: string) {

        const courses = await this.courseRepo
            .createQueryBuilder('course')
            .leftJoinAndSelect(
                'course.courseTagMaps',
                'courseTagMap',
            )
            .leftJoinAndSelect(
                'courseTagMap.courseTag',
                'courseTag',
            )
            .where('LOWER(tag.name) LIKE LOWER(:interest)', {
                interest: `%${interest}%`,
            })
            .getMany();

        return courses;
    }
}

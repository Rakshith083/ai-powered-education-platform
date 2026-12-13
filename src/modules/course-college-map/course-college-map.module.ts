import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CollegeCourseMap } from './course-college-map.entity';

@Module({
    imports: [
        TypeOrmModule.forFeature([CollegeCourseMap])
    ],
})
export class CourseCollegeMapModule { }

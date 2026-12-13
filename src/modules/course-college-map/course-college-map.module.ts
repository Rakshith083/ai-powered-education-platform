import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CollegeCourseMapEntity } from './course-college-map.entity';

@Module({
    imports: [
        TypeOrmModule.forFeature([CollegeCourseMapEntity])
    ],
})
export class CourseCollegeMapModule { }

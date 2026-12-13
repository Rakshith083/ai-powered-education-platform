import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CourseTagMap } from './course-tag-map.entity';

@Module({
    imports: [
        TypeOrmModule.forFeature([CourseTagMap])
    ]
})
export class CourseTagMapModule { }

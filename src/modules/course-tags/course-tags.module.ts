import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CourseTag } from './course-tags.entity';

@Module({
    imports: [
        TypeOrmModule.forFeature([CourseTag])
    ],
})
export class CourseTagsModule {}

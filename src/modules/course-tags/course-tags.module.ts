import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CourseTag } from './course-tags.entity';
import { CourseTagsService } from './course-tags.service';

@Module({
    imports: [
        TypeOrmModule.forFeature([CourseTag])
    ],
    providers: [CourseTagsService],
})
export class CourseTagsModule {}

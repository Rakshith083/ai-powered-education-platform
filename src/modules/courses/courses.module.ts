import { Module } from '@nestjs/common';
import { Course } from './courses.entity';
import { TypeOrmModule } from 'node_modules/@nestjs/typeorm/dist/typeorm.module';
import { CoursesService } from './courses.service';
import { CourseTag } from '../course-tags/course-tags.entity';
import { CourseTagMapModule } from '../course-tag-map/course-tag-map.module';
import { CoursesController } from './courses.controller';

@Module({
    imports: [
        TypeOrmModule.forFeature([Course]),
        CourseTagMapModule
    ],
    providers: [CoursesService],
    exports: [CoursesService],
    controllers: [CoursesController]
})
export class CoursesModule { }

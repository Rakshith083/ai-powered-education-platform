import { Controller, Get, Query } from '@nestjs/common';
import { CoursesService } from './courses.service';

@Controller('courses')
export class CoursesController {
    constructor(
        private readonly courseService: CoursesService
    ) { }

    @Get()
    async getCourseByTags(@Query('tag') tag: string) {
        return this.courseService.findCoursesByTags(tag)
    }
}

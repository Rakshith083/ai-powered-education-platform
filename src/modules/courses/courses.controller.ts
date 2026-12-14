import { Controller, Get, Query } from '@nestjs/common';
import { CoursesService } from './courses.service';

@Controller('courses')
export class CoursesController {
    constructor(
        private readonly courseService: CoursesService
    ) { }

    @Get()
    async getCourseByTags(@Query('tags') tags: string) {
        let finalTags: string[] = tags.split(',')
        return this.courseService.findCoursesByTags(finalTags);
    }
}

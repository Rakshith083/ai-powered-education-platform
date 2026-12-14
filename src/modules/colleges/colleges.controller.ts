import { Controller, DefaultValuePipe, Get, ParseIntPipe, Query } from '@nestjs/common';
import { CollegesService } from './colleges.service';

@Controller('colleges')
export class CollegesController {
    constructor(
        private readonly collegeService: CollegesService
    ) { }

    @Get()
    async getColleges(@Query('skip', ParseIntPipe, new DefaultValuePipe(0)) skip: number, @Query('take', ParseIntPipe, new DefaultValuePipe(10)) limit: number) {
        return await this.collegeService.findAll();
    }

    @Get('listByCourseIds')
    async getCollegesByCourseIds(@Query('courseIds') courseIds: string) {
        let finalIds: (string | number)[] = JSON.parse(courseIds);
        return await this.collegeService.findCollegesByCourseIds(finalIds.map(i => Number(i)));
    }
}

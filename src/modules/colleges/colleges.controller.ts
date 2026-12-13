import { Controller, DefaultValuePipe, Get, ParseIntPipe, Query } from '@nestjs/common';
import { CollegeService } from './provider/college.service';

@Controller('colleges')
export class CollegesController {
    constructor(
        private readonly collegeService: CollegeService
    ) { }

    @Get()
    async getColleges(@Query('skip', ParseIntPipe, new DefaultValuePipe(0)) skip: number, @Query('take', ParseIntPipe, new DefaultValuePipe(10)) limit: number) {
        return await this.collegeService.fetchColleges(skip, limit);
    }
}

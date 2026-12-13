import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { College } from '../college.entity';
import { Repository } from 'typeorm';
import { CustomLogger } from 'src/common/logger/custom-logger/custom-logger';

@Injectable()
export class CollegeService {
    constructor(
        @InjectRepository(College)
        private readonly collegeRepository: Repository<College>,
    ) { }

    private readonly logger = new CustomLogger(CollegeService.name);

    public async fetchColleges(skip?: number, take?: number): Promise<College[]> {
        this.logger.log('Fetching colleges from the database');
        return await this.collegeRepository.find({
            skip,
            take
        });
    }
}

import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { College } from './college.entity';
import { Repository } from 'typeorm';
import { CustomLogger } from 'src/common/logger/custom-logger/custom-logger';

@Injectable()
export class CollegesService {
    constructor(
        @InjectRepository(College)
        private readonly collegeRepo: Repository<College>
    ) { }

    private logger = new CustomLogger(CollegesService.name)

    public async findCollegesByCourseIds(courseIds: number[]): Promise<College[]> {
        this.logger.log(`searching colleges by courseIds: ${JSON.stringify(courseIds)}`);
        if (courseIds.length === 0) {
            return await this.collegeRepo.find();
        }

        const colleges = await this.collegeRepo
            .createQueryBuilder('college')
            .leftJoinAndSelect('college.courseMap', 'courseMap')
            .leftJoinAndSelect('courseMap.course', 'course')
            .where('course.id IN (:...courseIds)', { courseIds })
            .getMany();
        this.logger.log(`${colleges.length} college(s) matched`);
        return colleges;
    };

    public async findCollegesByCourseNames(courseNames: string[]) {
        this.logger.log(`searching colleges by Name: ${courseNames.length} courses`);

        const normalizedCourseNames = courseNames.map(name => name.toLowerCase());
        const colleges = await this.collegeRepo
            .createQueryBuilder('college')
            .leftJoinAndSelect('college.courseMap', 'courseMap')
            .leftJoinAndSelect('courseMap.course', 'course')
            .where('LOWER(course.name) IN (:...courseNames)', {
                courseNames: normalizedCourseNames,
            })
            .getMany();
        this.logger.log(`${colleges.length} college(s) matched`);
        return colleges
    }

    public async findAll() {
        return await this.collegeRepo.find();
    }

    public async findCollegeDetails(collegeId: number): Promise<College | null> {
        let college = this.collegeRepo.findOneBy({ id: collegeId });
        if (!college) {
            throw new NotFoundException()
        }
        return college;
    }

    public async findByName(name: string): Promise<College | null> {
        let college = this.collegeRepo.findOneBy({ name: name });
        if (!college) {
            throw new NotFoundException()
        }
        return college;
    }
}

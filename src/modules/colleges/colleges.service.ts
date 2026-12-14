import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { College } from './college.entity';
import { Repository } from 'typeorm';

@Injectable()
export class CollegesService {
    constructor(
        @InjectRepository(College)
        private readonly collegeRepo: Repository<College>
    ) { }

    public async findCollegesByCourseIds(courseIds: number[]): Promise<College[]> {
        const colleges = await this.collegeRepo
            .createQueryBuilder('college')
            .leftJoinAndSelect('collegeCourseMap.college', 'collegeCourseMap')
            .leftJoinAndSelect('collegeCourseMap.course', 'course')
            .where(`course.id IN (:courseIds)`, { courseIds })
            .getMany();
        return colleges;
    };

    public async findCollegesByCourseNames(courseNames: string[]) { }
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

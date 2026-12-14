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
        if (courseIds.length === 0) {
            return await this.collegeRepo.find();
        }

        const colleges = await this.collegeRepo
            .createQueryBuilder('college')
            .leftJoinAndSelect('college.courseMap', 'courseMap')
            .leftJoinAndSelect('courseMap.course', 'course')
            .where('course.id IN (:...courseIds)', { courseIds })
            .getMany();
        return colleges;
    };

    public async findCollegesByCourseNames(courseNames: string[]) {
        const normalizedCourseNames = courseNames.map(name => name.toLowerCase());
        return await this.collegeRepo
            .createQueryBuilder('college')
            .leftJoinAndSelect('college.courseMap', 'courseMap')
            .leftJoinAndSelect('courseMap.course', 'course')
            .where('LOWER(course.name) IN (:...courseNames)', {
                courseNames: normalizedCourseNames,
            })
            .getMany();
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

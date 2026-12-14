import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CourseTag } from './course-tags.entity';
import { Repository } from 'typeorm';

@Injectable()
export class CourseTagsService {
    constructor(
        @InjectRepository(CourseTag)
        private courseTagRepo: Repository<CourseTag>
    ) { }

    async getAllTags(): Promise<string[]> {
        const tags = await this.courseTagRepo.find({ select: { name: true } });
        return tags.map(tag => tag.name);
    }
}

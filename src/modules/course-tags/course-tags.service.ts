import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CourseTag } from './course-tags.entity';

@Injectable()
export class CourseTagsService {
    constructor(
        @InjectRepository(CourseTag)
        private courseTag
    ){}
}

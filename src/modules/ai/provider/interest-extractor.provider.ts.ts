import { Inject, Injectable } from '@nestjs/common';
import type { AiModel } from '../models/interfaces/ai-model.interface';
import prompts from '../configs/prompts';
import { Repository } from 'typeorm';
import { CourseTag } from 'src/modules/course-tags/course-tags.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { CustomLogger } from 'src/common/logger/custom-logger/custom-logger';

@Injectable()
export class InterestExtractorProvider {

    constructor(
        @Inject('AI_MODEL')
        private readonly model: AiModel,
        @InjectRepository(CourseTag)
        private readonly courseTagRepo: Repository<CourseTag>
    ) { }
    private readonly logger = new CustomLogger(InterestExtractorProvider.name)

    async extract(userprompt: string): Promise<string[]> {
        let allTags: CourseTag[] = [];
        try {
            allTags = await this.courseTagRepo.find({ select: { name: true } });
        }
        catch (e: any) {
            this.logger.error(`Error in fetching course tags`, e)
            throw e
        }
        let prompt: string = ``;
        try {
            prompt = prompts.INTEREST_EXTRACTOR
                .replace(`{{user_prompt}}`, userprompt)
                .replace(`{{course_tags}}`, JSON.stringify(allTags.map(item => item.name)));
        }
        catch (e: any) {
            this.logger.error('Error in formatting user prompts', e)
            throw e
        }

        try {
            const response: string = await this.model.invoke(prompt);
            
            const result: { relavant_interests: string[] } = JSON.parse(response);
            return result.relavant_interests;
        }
        catch (e: any) {
            this.logger.error('Error in processing user prompts', e)
            throw e
        }
    }

    private extractJson(response: string) {
    const cleaned = response
        .replace(/^```json\s*/i, '')
        .replace(/^```\s*/, '')
        .replace(/```\s*$/i, '')
        .trim();

    return JSON.parse(cleaned);
}

}

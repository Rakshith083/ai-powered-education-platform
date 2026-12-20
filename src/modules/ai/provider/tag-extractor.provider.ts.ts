import { Inject, Injectable } from '@nestjs/common';
import type { AiModel } from '../models/interfaces/ai-model.interface';
import { Repository } from 'typeorm';
import { CourseTag } from 'src/modules/course-tags/course-tags.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { CustomLogger } from 'src/common/logger/custom-logger/custom-logger';
import { PromptsClass } from '../prompts/prompts';
import { RecommendationState } from '../graph/interfaces/recommendation-state.interface';

@Injectable()
export class TagExtractorProvider {

    constructor(
        @Inject('AI_MODEL')
        private readonly model: AiModel,
        @InjectRepository(CourseTag)
        private readonly courseTagRepo: Repository<CourseTag>,
        private readonly prompts: PromptsClass
    ) { }
    private readonly logger = new CustomLogger(TagExtractorProvider.name)

    async extract(state: RecommendationState): Promise<string[]> {
        const message: string = state.message;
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
            prompt = this.prompts.tagsExtractionPrompt(
                message,
                allTags.map(item => item.name),
                state.messages,
            )
        }
        catch (e: any) {
            this.logger.error('Error in formatting user prompts', e)
            throw e
        }

        try {
            const response: string = await this.model.invoke(prompt);
            const result: { relevant_interests: string[] } = JSON.parse(response);
            return result.relevant_interests;
        }
        catch (e: any) {
            this.logger.error('Error in processing user prompts', e)
            throw e
        }
    }
}

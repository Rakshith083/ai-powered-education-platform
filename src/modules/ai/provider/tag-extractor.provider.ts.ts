import { Inject, Injectable } from '@nestjs/common';
import { ChatPromptTemplate, MessagesPlaceholder } from '@langchain/core/prompts';
import { StringOutputParser } from '@langchain/core/output_parsers';
import type { AiModel } from '../models/interfaces/ai-model.interface';
import { Repository } from 'typeorm';
import { CourseTag } from 'src/modules/course-tags/course-tags.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { CustomLogger } from 'src/common/logger/custom-logger/custom-logger';
import { PromptsClass } from '../prompts/prompts';
import { RecommendationState } from '../graph/interfaces/recommendation-state.interface';
import { TagExtractionParser } from '../schemas/tag-extraction.schema';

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
        // let prompt: string = ``;
        // try {
        //     prompt = this.prompts.tagsExtractionPrompt(
        //         message,
        //         allTags.map(item => item.name),
        //         state.messages,
        //     )
        // }
        // catch (e: any) {
        //     this.logger.error('Error in formatting user prompts', e)
        //     throw e
        // }

        const previousMessages = state.messages.slice(0, -1);
        try {
            const finalPrompt = ChatPromptTemplate.fromMessages([
                [
                    'system',
                    this.prompts.tagsExtractionUpdatedPrompt(),
                ],
                new MessagesPlaceholder('history'),
                ['human', '{message}'],
            ]);

            const chain = finalPrompt
                .pipe(this.model.getModel())
                .pipe(TagExtractionParser);

            const retryableChain = chain.withRetry({
                stopAfterAttempt: 2,
            });

            const result = await retryableChain.invoke({
                availableTags: JSON.stringify(allTags),
                history: previousMessages,
                message
            });

            // const result: { relevant_interests: string[] } = JSON.parse(response1);
            return result.relevant_interests;

            // try {
            //     const response: string = await this.model.invoke(prompt);
            //     const result: { relevant_interests: string[] } = JSON.parse(response);
            //     return result.relevant_interests;
        }
        catch (e: any) {
            this.logger.error('Error in processing user prompts', e)
            throw e
        }
    }
}

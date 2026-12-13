import { Module } from '@nestjs/common';
import { AiService } from './ai.service';
import { AiController } from './ai.controller';
import { GeminiChatModel } from './models/gemini-chat.model';
import { ConfigModule } from '@nestjs/config';
import type { ConfigType } from '@nestjs/config';
import { AI_MODEL_CONFIGS } from './configs/ai-model.config';
import { SearchCoursesTool } from './tools/search-courses.tool';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CourseTagMap } from '../course-tag-map/course-tag-map.entity';
import { CourseTag } from '../course-tags/course-tags.entity';
import { Course } from '../courses/courses.entity';
import { InterestAgent } from './agents/interest.agent';
import { InterestExtractorProvider } from './provider/interest-extractor.provider.ts';
import { OllamaChatModel } from './models/ollama-chat.model';

@Module({
  imports: [
    ConfigModule.forFeature(AI_MODEL_CONFIGS),
    TypeOrmModule.forFeature([
      Course,
      CourseTag,
      CourseTagMap,
    ])
  ],
  providers: [
    AiService,
    SearchCoursesTool,
    InterestAgent,
    {
      provide: 'AI_MODEL',
      useFactory: (
        aiModelConfigs: ConfigType<typeof AI_MODEL_CONFIGS>,
      ) => {
        const provider = aiModelConfigs.provider?.toLowerCase();
        switch (provider) {
          case 'gemini':
            return new GeminiChatModel(aiModelConfigs);
          case 'ollama':
          default:
            return new OllamaChatModel(aiModelConfigs);
        }
      },
      inject: [
        AI_MODEL_CONFIGS.KEY,
      ]
    },
    InterestExtractorProvider,
  ],
  controllers: [AiController],
})
export class AiModule { }

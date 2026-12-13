import { Module } from '@nestjs/common';
import { AiService } from './ai.service';
import { AiController } from './ai.controller';
import { GeminiChatModel } from './models/gemini-chat.model';
import { ConfigModule } from '@nestjs/config';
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
    GeminiChatModel,
    InterestAgent,
    {
      provide: 'AI_MODEL',
      useExisting: GeminiChatModel,
    },
    InterestExtractorProvider,
    OllamaChatModel
  ],
  controllers: [AiController],
})
export class AiModule { }

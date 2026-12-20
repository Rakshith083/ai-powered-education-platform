import { Module } from '@nestjs/common';
import { AiService } from './ai.service';
import { AiController } from './ai.controller';
import { GeminiChatModel } from './models/gemini-chat.model';
import { ConfigModule } from '@nestjs/config';
import { ConfigService, ConfigType } from '@nestjs/config';
import { AI_MODEL_CONFIGS } from './configs/ai-model.config';
import { SearchCoursesTool } from './tools/search-courses.tool';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CourseTagMap } from '../course-tag-map/course-tag-map.entity';
import { CourseTag } from '../course-tags/course-tags.entity';
import { Course } from '../courses/courses.entity';
import { InterestAgent } from './agents/interest.agent';
import { TagExtractorProvider } from './provider/tag-extractor.provider.ts';
import { OllamaChatModel } from './models/ollama-chat.model';
import { GroqChatModel } from './models/groq-chat.model';
import { CoursesModule } from '../courses/courses.module';
import { CourseRecommendationAgent } from './agents/course-recommendation.agent';
import { PromptsClass } from './prompts/prompts';
import { SearchCoursesNode } from './nodes/search-courses.node';
import { SearchCollegesNode } from './nodes/search-colleges.node';
import { ExtractTagsNode } from './nodes/extract-tags.node';
import { CollegesModule } from '../colleges/colleges.module';
import { RecommendationGraph } from './graph/recommendation.graph';
import { GenerateResponseNode } from './nodes/generate-response.node';
import { IntentClassifierNode } from './nodes/intent-classifier.node';
import { UniversalChatModel } from './models/universal-chat.model';
import { ListCollegesNode } from './nodes/list-colleges.node';
import { ListCoursesNode } from './nodes/list-courses.node';
import { SearchCollegesTool } from './tools/search-colleges.tool';
import { RecommendationAgent } from './agents/recommendation.agent';
import { RecommendationAgentNode } from './nodes/recommendation-agent.node';
import { IntentEvaluatorService } from './evaluations/intent-evaluator.service';
import { ToolEvaluatorService } from './evaluations/tool-evaluator.service';
import { PostgresSaver } from '@langchain/langgraph-checkpoint-postgres';

@Module({
  imports: [
    ConfigModule.forFeature(AI_MODEL_CONFIGS),
    TypeOrmModule.forFeature([
      Course,
      CourseTag,
      CourseTagMap,
    ]),
    CoursesModule,
    CollegesModule
  ],
  providers: [
    AiService,
    SearchCoursesNode,
    SearchCollegesNode,
    ExtractTagsNode,
    RecommendationGraph,
    GenerateResponseNode,
    IntentClassifierNode,
    ListCollegesNode,
    ListCoursesNode,
    RecommendationAgentNode,
    PromptsClass,
    SearchCoursesTool,
    SearchCollegesTool,
    InterestAgent,
    TagExtractorProvider,
    RecommendationAgent,
    CourseRecommendationAgent,
    IntentEvaluatorService,
    ToolEvaluatorService,
    // {
    //   provide: 'AI_MODEL',
    //   inject: [AI_MODEL_CONFIGS.KEY,],
    //   useFactory: (aiModelConfigs: ConfigType<typeof AI_MODEL_CONFIGS>,) => {
    //     const provider = aiModelConfigs.provider?.toLowerCase();
    //     switch (provider) {
    //       case 'google-genai':
    //         return new GeminiChatModel(aiModelConfigs);
    //       case 'groq':
    //         return new GroqChatModel(aiModelConfigs);
    //       case 'ollama':
    //       default:
    //         return new OllamaChatModel(aiModelConfigs);
    //     }
    //   },
    // },
    {
      provide: 'AI_MODEL',
      inject: [AI_MODEL_CONFIGS.KEY],
      useFactory: async (aiconfigs: ConfigType<typeof AI_MODEL_CONFIGS>,) => {
        return await UniversalChatModel.create(aiconfigs)
      }
    },
    {
      provide: 'POSTGRES_CHECKPOINTER',
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => {
        const db_name: string = configService.getOrThrow<string>('DB_NAME');
        const db_port: number = configService.getOrThrow<number>('DB_PORT');
        const db_user: string = configService.getOrThrow<string>('DB_USERNAME');
        const db_pwd: string = configService.getOrThrow<string>('DB_PASSWORD');
        const db_host: string = configService.getOrThrow<string>('DB_HOST');

        const connectionString = `postgresql://${encodeURIComponent(db_user)}:${encodeURIComponent(db_pwd)}@${db_host}:${db_port}/${db_name}`;
        const checkpointer = PostgresSaver.fromConnString(connectionString);
        await checkpointer.setup();
        return checkpointer;
      },
    }
  ],
  controllers: [AiController],
})
export class AiModule { }

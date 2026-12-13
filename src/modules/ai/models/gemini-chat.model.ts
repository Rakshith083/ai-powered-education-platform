import { Inject, Injectable } from '@nestjs/common';
import { ChatGoogleGenerativeAI } from '@langchain/google-genai';
import { AiModel } from './interfaces/ai-model.interface';
import { AI_MODEL_CONFIGS } from '../configs/ai-model.config';
import type { ConfigType } from '@nestjs/config';


@Injectable()
export class GeminiChatModel implements AiModel {
    private readonly model: ChatGoogleGenerativeAI;

    constructor(
        @Inject(AI_MODEL_CONFIGS.KEY)
        private readonly aiconfigs: ConfigType<typeof AI_MODEL_CONFIGS>
    ) {
        this.model = new ChatGoogleGenerativeAI({
            model: this.aiconfigs.model || 'gemini-3.1-flash-lite-preview',
            apiKey: this.aiconfigs.api_key,
        });
    }

    async invoke(prompt: string): Promise<{ response: string }> {
        const response = await this.model.invoke(prompt);

        return { response: response.content.toString() };
    }
}
import { Inject, Injectable } from '@nestjs/common';
import { ChatOllama } from '@langchain/ollama';
import { AiModel } from './interfaces/ai-model.interface';
import { AI_MODEL_CONFIGS } from '../configs/ai-model.config';
import type { ConfigType } from '@nestjs/config';

@Injectable()
export class OllamaChatModel implements AiModel {
    private readonly model: ChatOllama;

    constructor(
        @Inject(AI_MODEL_CONFIGS.KEY)
        private readonly ai_model_configs: ConfigType<typeof AI_MODEL_CONFIGS>
    ) {
        this.model = new ChatOllama({
            baseUrl: this.ai_model_configs.apiBaseUrl,
            model: this.ai_model_configs.model,
        });
    }

    async invoke(prompt: string): Promise<string> {
        const response = await this.model.invoke(prompt);
        return response.content.toString();
    }

    getModel() {
        return this.model;
    }
}
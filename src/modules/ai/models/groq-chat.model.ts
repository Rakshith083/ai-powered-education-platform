import { Inject, Injectable } from '@nestjs/common';
import { ChatGroq } from '@langchain/groq';
import { AiModel } from './interfaces/ai-model.interface';
import { AI_MODEL_CONFIGS } from '../configs/ai-model.config';
import type { ConfigType } from '@nestjs/config';

export class GroqChatModel implements AiModel {
    private model: ChatGroq;
    constructor(
        @Inject(AI_MODEL_CONFIGS.KEY)
        private readonly aiconfigs: ConfigType<typeof AI_MODEL_CONFIGS>
    ) {
        this.model = new ChatGroq({
            model: this.aiconfigs.model || "qwen/qwen3-32b",
            temperature: 0,
            maxTokens: 2048,
            topP: 0.95,
            streaming: true,
            reasoningEffort: "default",
            stop: null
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
import { Injectable } from "@nestjs/common";
import { initChatModel } from "langchain";
import { AiModel } from "./interfaces/ai-model.interface";
import { AI_MODEL_CONFIGS } from "../configs/ai-model.config";
import { ConfigType } from "@nestjs/config";

@Injectable()
export class UniversalChatModel implements AiModel {
    private model: Awaited<ReturnType<typeof initChatModel>>;

    constructor(
        model: Awaited<ReturnType<typeof initChatModel>>,
    ) {
        this.model = model;
    }

    static async create(configs: ConfigType<typeof AI_MODEL_CONFIGS>) {
        const modelName = configs.model;
        const provider = configs.provider || "";
        const apiKey = configs.apiKey;
        const baseUrl = configs.apiBaseUrl;

        const model = await initChatModel(modelName.toLocaleLowerCase(), {
            modelProvider: provider.toLocaleLowerCase(),
            apiKey: apiKey,
            baseUrl: baseUrl,
            temperature: 0,
            maxTokens: 2048,
            topP: 0.95,
            streaming: true,
            reasoningEffort: "default",
            stop: null
        });
        return new UniversalChatModel(model);
    }

    async invoke(prompt: string): Promise<string> {
        const response = await this.model.invoke(prompt);
        return typeof response.content === 'string'
            ? response.content
            : JSON.stringify(response.content);
    }

    getModel() {
        return this.model;
    }
}
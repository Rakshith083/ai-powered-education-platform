import { registerAs } from "@nestjs/config";

export const AI_MODEL_CONFIGS = registerAs('ai_model_configs', () => ({
    model: process.env.AI_MODEL || "",
    apiBaseUrl: process.env.API_BASE_URL,
    provider: process.env.AI_PROVIDER,
    apiKey: process.env.AI_API_KEY,
}));
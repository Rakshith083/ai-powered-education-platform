import { registerAs } from "@nestjs/config";

export const AI_MODEL_CONFIGS = registerAs('ai_model_configs', () => ({
    model: process.env.AI_MODEL,
    api_key: process.env.AI_API_KEY
}));
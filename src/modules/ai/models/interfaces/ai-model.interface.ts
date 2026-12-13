export interface AiModel {
    invoke(prompt: string): Promise<{ response: string }>;
}
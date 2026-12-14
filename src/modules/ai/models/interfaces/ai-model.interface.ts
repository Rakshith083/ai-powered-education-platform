export interface AiModel {
    invoke(prompt: string): Promise<string>;
    getModel(): any;
}
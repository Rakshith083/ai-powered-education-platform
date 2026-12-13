import { Injectable } from '@nestjs/common';
import { ChatOllama } from '@langchain/ollama';

@Injectable()
export class OllamaChatModel {
    private readonly model: ChatOllama;

    constructor() {
        this.model = new ChatOllama({
            model: '',
        });
    }
}

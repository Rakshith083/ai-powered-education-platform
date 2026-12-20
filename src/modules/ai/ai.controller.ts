import { Body, Controller, Get, HttpCode, HttpStatus, Param, Post } from '@nestjs/common';
import { ChatDto } from './dtos/chat.dto';
import { AiService } from './ai.service';
import { IntentEvaluatorService } from './evaluations/intent-evaluator.service';
import { ToolEvaluatorService } from './evaluations/tool-evaluator.service';

@Controller('ai')
export class AiController {

    constructor(
        private readonly aiService: AiService,
        private readonly intentEvaluator: IntentEvaluatorService,
         private readonly toolEvaluator: ToolEvaluatorService,
    ) { }

    @Post('chat')
    @HttpCode(HttpStatus.OK)
    async chat(@Body() dto: ChatDto,) {
        return this.aiService.chat(dto.prompt, dto.thread_id);
    }

    @Get('evaluate-intents')
    async evaluateIntents() {
        return this.intentEvaluator.evaluate();
    }

     @Get('evaluate-tools')
    async evaluateTools() {
        return this.toolEvaluator.evaluate();
    }

}

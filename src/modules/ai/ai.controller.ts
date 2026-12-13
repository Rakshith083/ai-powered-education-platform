import { Body, Controller, Get, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { ChatDto } from './dtos/chat.dto';
import { AiService } from './ai.service';

@Controller('ai')
export class AiController {

    constructor(
        private readonly aiService: AiService
    ) { }
    @Post('chat')
    @HttpCode(HttpStatus.OK)
    async chat(
        @Body() dto: ChatDto,
    ) {
        return this.aiService.chat(dto.prompt);
    }

    @Post('recommend')
    recommend() {
        return this.aiService.recommend([
            'Artificial Intelligence',
            'Machine Learning',
        ]);
    }
}

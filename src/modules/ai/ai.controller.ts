import { Body, Controller, Get, HttpCode, HttpStatus, Param, Post } from '@nestjs/common';
import { ChatDto } from './dtos/chat.dto';
import { AiService } from './ai.service';

@Controller('ai')
export class AiController {

    constructor(
        private readonly aiService: AiService
    ) { }

    @Post('chat')
    @HttpCode(HttpStatus.OK)
    async chat(@Body() dto: ChatDto,) {
        return this.aiService.chat(dto.prompt, dto.thread_id);
    }

    @Get('getSavedState/:thread_id')
    async getSavedState(@Param('thread_id') thread_id: string) {
        
    }

}

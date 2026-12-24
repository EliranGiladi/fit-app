import { Controller, Get } from '@nestjs/common';
import { Public } from '../auth/public.decorator';
import { GeminiService } from './gemini.service';

@Controller('ai')
export class AiController {
  constructor(private readonly geminiService: GeminiService) {}

  /** Whether AI meal estimation is configured on the server. */
  @Public()
  @Get('status')
  status(): { enabled: boolean } {
    return { enabled: this.geminiService.isEnabled() };
  }
}

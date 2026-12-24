import { Controller, Get } from '@nestjs/common';
import { Public } from '../auth/public.decorator';

@Controller('ai')
export class AiController {
  /** Whether AI meal estimation is configured on the server. */
  @Public()
  @Get('status')
  status(): { enabled: boolean } {
    return { enabled: Boolean(process.env.GEMINI_API_KEY) };
  }
}

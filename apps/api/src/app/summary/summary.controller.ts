import { Controller, Get } from '@nestjs/common';
import type { DailySummary } from '@fit/types';
import { CurrentUser, TokenPayload } from '../auth/current-user.decorator';
import { SummaryService } from './summary.service';

@Controller('summary')
export class SummaryController {
  constructor(private readonly summaryService: SummaryService) {}

  @Get('today')
  getToday(@CurrentUser() user: TokenPayload): Promise<DailySummary> {
    return this.summaryService.getToday(user.userId);
  }
}

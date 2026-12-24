import { Body, Controller, Get, Post } from '@nestjs/common';
import type { WeightLogOut } from '@fit/types';
import { CurrentUser, TokenPayload } from '../auth/current-user.decorator';
import { WeightLogsService } from './weight-logs.service';
import { LogWeightDto } from './dto/log-weight.dto';

@Controller('weight-logs')
export class WeightLogsController {
  constructor(private readonly weightLogsService: WeightLogsService) {}

  /** All weight entries for the user (oldest first). */
  @Get()
  list(@CurrentUser() user: TokenPayload): Promise<WeightLogOut[]> {
    return this.weightLogsService.list(user.userId);
  }

  /** Log today's weight (upserts the day's entry) and sync the profile. */
  @Post()
  logToday(
    @CurrentUser() user: TokenPayload,
    @Body() dto: LogWeightDto,
  ): Promise<WeightLogOut> {
    return this.weightLogsService.logToday(user.userId, dto);
  }
}

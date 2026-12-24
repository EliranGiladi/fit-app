import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import type { FoodLogOut } from '@fit/types';
import { CurrentUser, TokenPayload } from '../auth/current-user.decorator';
import { todayIso } from '../config/date.util';
import { FoodLogsService } from './food-logs.service';
import { CreateFoodLogDto } from './dto/create-food-log.dto';
import { EstimateMealDto } from './dto/estimate-meal.dto';

@Controller('food-logs')
export class FoodLogsController {
  constructor(private readonly foodLogsService: FoodLogsService) {}

  /** Today's logged meals (oldest first). */
  @Get()
  findToday(@CurrentUser() user: TokenPayload): Promise<FoodLogOut[]> {
    return this.foodLogsService.findForDay(user.userId, todayIso());
  }

  @Post()
  create(
    @CurrentUser() user: TokenPayload,
    @Body() dto: CreateFoodLogDto,
  ): Promise<FoodLogOut> {
    return this.foodLogsService.create(user.userId, dto);
  }

  /** Estimate calories from a free-text meal description and log the items. */
  @Post('ai')
  @Throttle({ default: { ttl: 60_000, limit: 10 } })
  estimate(
    @CurrentUser() user: TokenPayload,
    @Body() dto: EstimateMealDto,
  ): Promise<FoodLogOut[]> {
    return this.foodLogsService.estimateFromText(user.userId, dto.description);
  }

  @Delete(':id')
  @HttpCode(204)
  async remove(
    @CurrentUser() user: TokenPayload,
    @Param('id', ParseIntPipe) id: number,
  ): Promise<void> {
    await this.foodLogsService.remove(user.userId, id);
  }
}

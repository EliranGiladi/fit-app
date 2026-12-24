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
import type { WorkoutOut } from '@fit/types';
import { CurrentUser, TokenPayload } from '../auth/current-user.decorator';
import { todayIso } from '../config/date.util';
import { WorkoutsService } from './workouts.service';
import { CreateWorkoutDto } from './dto/create-workout.dto';

@Controller('workouts')
export class WorkoutsController {
  constructor(private readonly workoutsService: WorkoutsService) {}

  /** Today's logged workouts (oldest first). */
  @Get()
  findToday(@CurrentUser() user: TokenPayload): Promise<WorkoutOut[]> {
    return this.workoutsService.findForDay(user.userId, todayIso());
  }

  @Post()
  create(
    @CurrentUser() user: TokenPayload,
    @Body() dto: CreateWorkoutDto,
  ): Promise<WorkoutOut> {
    return this.workoutsService.create(user.userId, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  async remove(
    @CurrentUser() user: TokenPayload,
    @Param('id', ParseIntPipe) id: number,
  ): Promise<void> {
    await this.workoutsService.remove(user.userId, id);
  }
}

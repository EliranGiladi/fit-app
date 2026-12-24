import { Injectable, NotFoundException } from '@nestjs/common';
import type { WorkoutOut, WorkoutType } from '@fit/types';
import type { Workout } from '../../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { ProfileService } from '../profile/profile.service';
import { estimateCaloriesBurned } from '../summary/calorie-calculator';
import { dateOnlyToUtc, todayIso, utcToDateOnly } from '../config/date.util';
import { CreateWorkoutDto } from './dto/create-workout.dto';

function toOut(workout: Workout): WorkoutOut {
  return {
    id: workout.id,
    workout_type: workout.workoutType as WorkoutType,
    duration_minutes: workout.durationMinutes,
    calories_burned: workout.caloriesBurned,
    performed_on: utcToDateOnly(workout.performedOn),
  };
}

@Injectable()
export class WorkoutsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly profileService: ProfileService,
  ) {}

  async findForDay(userId: number, day: string): Promise<WorkoutOut[]> {
    const workouts = await this.prisma.workout.findMany({
      where: { userId, performedOn: dateOnlyToUtc(day) },
      orderBy: { id: 'asc' },
    });
    return workouts.map(toOut);
  }

  /** Estimates calories burned from the user's current weight + workout */
  async create(userId: number, dto: CreateWorkoutDto): Promise<WorkoutOut> {
    const profile = await this.profileService.getOrCreate(userId);
    const caloriesBurned = estimateCaloriesBurned(
      profile.weight,
      profile.weight_unit,
      dto.workout_type,
      dto.duration_minutes,
    );

    const saved = await this.prisma.workout.create({
      data: {
        userId,
        workoutType: dto.workout_type,
        durationMinutes: dto.duration_minutes,
        caloriesBurned,
        performedOn: dateOnlyToUtc(todayIso()),
      },
    });
    return toOut(saved);
  }

  async remove(userId: number, id: number): Promise<void> {
    // Scoped by userId so a user can only delete their own workouts
    const result = await this.prisma.workout.deleteMany({
      where: { id, userId },
    });
    if (result.count === 0) {
      throw new NotFoundException('Workout not found');
    }
  }
}

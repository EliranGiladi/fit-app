import { Injectable, NotFoundException } from '@nestjs/common';
import type { FoodLogOut } from '@fit/types';
import type { FoodLog } from '../../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { GeminiService } from '../ai/gemini.service';
import { dateOnlyToUtc, todayIso, utcToDateOnly } from '../config/date.util';
import { CreateFoodLogDto } from './dto/create-food-log.dto';

function toOut(log: FoodLog): FoodLogOut {
  return {
    id: log.id,
    name: log.name,
    calories: log.calories,
    logged_on: utcToDateOnly(log.loggedOn),
  };
}

@Injectable()
export class FoodLogsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly geminiService: GeminiService,
  ) {}

  async findForDay(userId: number, day: string): Promise<FoodLogOut[]> {
    const logs = await this.prisma.foodLog.findMany({
      where: { userId, loggedOn: dateOnlyToUtc(day) },
      orderBy: { id: 'asc' },
    });
    return logs.map(toOut);
  }

  async create(userId: number, dto: CreateFoodLogDto): Promise<FoodLogOut> {
    const saved = await this.prisma.foodLog.create({
      data: {
        userId,
        name: dto.name,
        calories: dto.calories,
        loggedOn: dateOnlyToUtc(todayIso()),
      },
    });
    return toOut(saved);
  }

  async remove(userId: number, id: number): Promise<void> {
    // Scoped by userId so a user can only delete their own meals
    const result = await this.prisma.foodLog.deleteMany({
      where: { id, userId },
    });
    if (result.count === 0) {
      throw new NotFoundException('Meal not found');
    }
  }

  async estimateFromText(userId: number, description: string): Promise<FoodLogOut[]> {
    const items = await this.geminiService.estimateMeal(description);
    const loggedOn = dateOnlyToUtc(todayIso());

    const created = await this.prisma.$transaction(
      items.map((item) =>
        this.prisma.foodLog.create({
          data: { userId, name: item.name, calories: item.calories, loggedOn },
        }),
      ),
    );

    return created.map(toOut);
  }
}

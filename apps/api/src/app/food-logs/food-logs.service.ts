import {
  BadRequestException,
  Injectable,
  NotFoundException,
  ServiceUnavailableException,
} from '@nestjs/common';
import type { FoodLogOut } from '@fit/types';
import type { FoodLog } from '../../generated/prisma/client';
import { analyzeMeal } from '../../agents/gemini/gemini';
import { PrismaService } from '../prisma/prisma.service';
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
  constructor(private readonly prisma: PrismaService) {}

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
    if (!process.env.GEMINI_API_KEY) {
      throw new ServiceUnavailableException('AI meal estimation is not configured');
    }

    let analysis: Awaited<ReturnType<typeof analyzeMeal>>;
    try {
      analysis = await analyzeMeal(description);
    } catch {
      throw new BadRequestException('Could not estimate calories for this meal');
    }

    const items = Array.isArray(analysis?.items) ? analysis.items : [];
    const valid = items
      .map((item) => {
        const name = typeof item?.name === 'string' ? item.name.trim().slice(0, 120) : '';
        const caloriesRaw = typeof item?.calories === 'number' ? item.calories : Number(item?.calories);
        const calories = Number.isFinite(caloriesRaw) ? Math.round(caloriesRaw) : NaN;
        return { name, calories };
      })
      .filter((item) => item.name.length > 0 && item.calories >= 0 && item.calories <= 10000)
      .slice(0, 20);

    if (valid.length === 0) {
      throw new BadRequestException('Could not estimate calories for this meal');
    }

    const loggedOn = dateOnlyToUtc(todayIso());
    const created: FoodLogOut[] = [];
    for (const item of valid) {
      const saved = await this.prisma.foodLog.create({
        data: { userId, name: item.name, calories: item.calories, loggedOn },
      });
      created.push(toOut(saved));
    }
    return created;
  }
}

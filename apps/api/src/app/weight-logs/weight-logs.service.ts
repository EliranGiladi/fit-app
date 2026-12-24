import { Injectable } from '@nestjs/common';
import type { WeightLogOut, WeightUnit } from '@fit/types';
import type { WeightLog } from '../../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { dateOnlyToUtc, todayIso, utcToDateOnly } from '../config/date.util';
import { deriveGoal } from '../summary/calorie-calculator';
import { LogWeightDto } from './dto/log-weight.dto';

function toOut(log: WeightLog): WeightLogOut {
  return {
    id: log.id,
    user_id: log.userId,
    weight: Number(log.weight),
    weight_unit: log.weightUnit as WeightUnit,
    logged_on: utcToDateOnly(log.loggedOn),
  };
}

@Injectable()
export class WeightLogsService {
  constructor(private readonly prisma: PrismaService) {}

  async list(userId: number): Promise<WeightLogOut[]> {
    const logs = await this.prisma.weightLog.findMany({
      where: { userId },
      orderBy: [{ loggedOn: 'asc' }, { id: 'asc' }],
    });
    return logs.map(toOut);
  }

  /**
   * Record today's weight (one entry per day). Also syncs the profile's current
   * weight so the daily allowance reflects the latest measurement.
   */
  async logToday(userId: number, dto: LogWeightDto): Promise<WeightLogOut> {
    const loggedOn = dateOnlyToUtc(todayIso());

    const saved = await this.prisma.$transaction(async (tx) => {
      const log = await tx.weightLog.upsert({
        where: { userId_loggedOn: { userId, loggedOn } },
        create: { userId, weight: dto.weight, weightUnit: dto.weight_unit, loggedOn },
        update: { weight: dto.weight, weightUnit: dto.weight_unit },
      });

      const profile = await tx.profile.findUnique({ where: { userId } });
      if (profile) {
        const goal = deriveGoal(
          dto.weight,
          dto.weight_unit,
          Number(profile.targetWeight),
          profile.targetWeightUnit as WeightUnit,
        );
        await tx.profile.update({
          where: { userId },
          data: { weight: dto.weight, weightUnit: dto.weight_unit, goal },
        });
      } else {
        await tx.profile.create({
          data: {
            userId,
            weight: dto.weight,
            weightUnit: dto.weight_unit,
            targetWeight: dto.weight,
            targetWeightUnit: dto.weight_unit,
            weeklyChange: 0,
            weeklyChangeUnit: dto.weight_unit,
            goal: 'maintain',
          },
        });
      }

      return log;
    });

    return toOut(saved);
  }
}

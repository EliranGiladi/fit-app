import { Injectable } from '@nestjs/common';
import type { ProfileOut, WeightUnit } from '@fit/types';
import type { Profile } from '../../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { dateOnlyToUtc, todayIso } from '../config/date.util';
import { deriveGoal } from '../summary/calorie-calculator';
import { UpdateProfileDto } from './dto/update-profile.dto';

const DEFAULT_WEIGHT = 70;
const DEFAULT_UNIT: WeightUnit = 'kg';

function toOut(profile: Profile): ProfileOut {
  return {
    id: profile.id,
    user_id: profile.userId,
    weight: Number(profile.weight),
    weight_unit: profile.weightUnit as WeightUnit,
    target_weight: Number(profile.targetWeight),
    target_weight_unit: profile.targetWeightUnit as WeightUnit,
    weekly_change: Number(profile.weeklyChange),
    weekly_change_unit: profile.weeklyChangeUnit as WeightUnit,
    goal: profile.goal as ProfileOut['goal'],
  };
}

function goalFromDto(dto: UpdateProfileDto) {
  return deriveGoal(dto.weight, dto.weight_unit, dto.target_weight, dto.target_weight_unit);
}

@Injectable()
export class ProfileService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Returns the user's profile, creating a neutral default on first access.
   * Upsert keeps concurrent first requests race-safe (unique user_id).
   */
  async getOrCreate(userId: number): Promise<ProfileOut> {
    const profile = await this.prisma.profile.upsert({
      where: { userId },
      create: {
        userId,
        weight: DEFAULT_WEIGHT,
        weightUnit: DEFAULT_UNIT,
        targetWeight: DEFAULT_WEIGHT,
        targetWeightUnit: DEFAULT_UNIT,
        weeklyChange: 0,
        weeklyChangeUnit: DEFAULT_UNIT,
        goal: 'maintain',
      },
      update: {},
    });
    return toOut(profile);
  }

  async update(userId: number, dto: UpdateProfileDto): Promise<ProfileOut> {
    const goal = goalFromDto(dto);
    const loggedOn = dateOnlyToUtc(todayIso());

    const profile = await this.prisma.$transaction(async (tx) => {
      const saved = await tx.profile.upsert({
        where: { userId },
        create: {
          userId,
          weight: dto.weight,
          weightUnit: dto.weight_unit,
          targetWeight: dto.target_weight,
          targetWeightUnit: dto.target_weight_unit,
          weeklyChange: dto.weekly_change,
          weeklyChangeUnit: dto.weekly_change_unit,
          goal,
        },
        update: {
          weight: dto.weight,
          weightUnit: dto.weight_unit,
          targetWeight: dto.target_weight,
          targetWeightUnit: dto.target_weight_unit,
          weeklyChange: dto.weekly_change,
          weeklyChangeUnit: dto.weekly_change_unit,
          goal,
        },
      });

      // Keep the progress graph in sync with the current weight on the profile.
      await tx.weightLog.upsert({
        where: { userId_loggedOn: { userId, loggedOn } },
        create: { userId, weight: dto.weight, weightUnit: dto.weight_unit, loggedOn },
        update: { weight: dto.weight, weightUnit: dto.weight_unit },
      });

      return saved;
    });

    return toOut(profile);
  }
}
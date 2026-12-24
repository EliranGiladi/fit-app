import { Injectable } from '@nestjs/common';
import type { FitnessGoal, ProfileOut, WeightUnit } from '@fit/types';
import type { Profile } from '../../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateProfileDto } from './dto/update-profile.dto';

const DEFAULT_WEIGHT = 70;
const DEFAULT_WEIGHT_UNIT: WeightUnit = 'kg';
const DEFAULT_GOAL: FitnessGoal = 'maintain';

function toOut(profile: Profile): ProfileOut {
  return {
    id: profile.id,
    user_id: profile.userId,
    weight: Number(profile.weight),
    weight_unit: profile.weightUnit as WeightUnit,
    goal: profile.goal as FitnessGoal,
  };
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
        weightUnit: DEFAULT_WEIGHT_UNIT,
        goal: DEFAULT_GOAL,
      },
      update: {},
    });
    return toOut(profile);
  }

  async update(userId: number, dto: UpdateProfileDto): Promise<ProfileOut> {
    const profile = await this.prisma.profile.upsert({
      where: { userId },
      create: {
        userId,
        weight: dto.weight,
        weightUnit: dto.weight_unit,
        goal: dto.goal,
      },
      update: {
        weight: dto.weight,
        weightUnit: dto.weight_unit,
        goal: dto.goal,
      },
    });
    return toOut(profile);
  }
}

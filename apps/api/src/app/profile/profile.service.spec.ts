import { Test } from '@nestjs/testing';
import { ProfileService } from './profile.service';
import { PrismaService } from '../prisma/prisma.service';

describe('ProfileService', () => {
  let service: ProfileService;
  let prisma: {
    profile: {
      upsert: jest.Mock;
    };
  };

  beforeEach(async () => {
    prisma = {
      profile: {
        upsert: jest.fn(),
      },
    };

    const moduleRef = await Test.createTestingModule({
      providers: [
        ProfileService,
        { provide: PrismaService, useValue: prisma },
      ],
    }).compile();

    service = moduleRef.get(ProfileService);
  });

  it('returns the existing profile as snake_case output', async () => {
    prisma.profile.upsert.mockResolvedValue({
      id: 4,
      userId: 2,
      weight: 82.5,
      weightUnit: 'kg',
      goal: 'lose',
    });

    await expect(service.getOrCreate(2)).resolves.toEqual({
      id: 4,
      user_id: 2,
      weight: 82.5,
      weight_unit: 'kg',
      goal: 'lose',
    });
    // neutral defaults are only used when the row is missing
    expect(prisma.profile.upsert).toHaveBeenCalledWith({
      where: { userId: 2 },
      create: { userId: 2, weight: 70, weightUnit: 'kg', goal: 'maintain' },
      update: {},
    });
  });

  it('creates a neutral default profile on first access', async () => {
    prisma.profile.upsert.mockResolvedValue({
      id: 1,
      userId: 7,
      weight: 70,
      weightUnit: 'kg',
      goal: 'maintain',
    });

    await expect(service.getOrCreate(7)).resolves.toEqual({
      id: 1,
      user_id: 7,
      weight: 70,
      weight_unit: 'kg',
      goal: 'maintain',
    });
  });

  it('updates weight, unit and goal on an existing profile', async () => {
    prisma.profile.upsert.mockResolvedValue({
      id: 1,
      userId: 7,
      weight: 180,
      weightUnit: 'lbs',
      goal: 'gain',
    });

    const updated = await service.update(7, {
      weight: 180,
      weight_unit: 'lbs',
      goal: 'gain',
    });

    expect(prisma.profile.upsert).toHaveBeenCalledWith({
      where: { userId: 7 },
      create: { userId: 7, weight: 180, weightUnit: 'lbs', goal: 'gain' },
      update: { weight: 180, weightUnit: 'lbs', goal: 'gain' },
    });
    expect(updated).toEqual({
      id: 1,
      user_id: 7,
      weight: 180,
      weight_unit: 'lbs',
      goal: 'gain',
    });
  });

  it('creates the profile when updating before it exists', async () => {
    prisma.profile.upsert.mockResolvedValue({
      id: 1,
      userId: 9,
      weight: 60,
      weightUnit: 'kg',
      goal: 'lose',
    });

    const updated = await service.update(9, {
      weight: 60,
      weight_unit: 'kg',
      goal: 'lose',
    });

    expect(updated).toEqual({
      id: 1,
      user_id: 9,
      weight: 60,
      weight_unit: 'kg',
      goal: 'lose',
    });
  });
});

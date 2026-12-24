import { ConflictException, NotFoundException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { Prisma } from '../../generated/prisma/client';
import { UsersService } from './users.service';
import { AuthService } from '../auth/auth.service';
import { PrismaService } from '../prisma/prisma.service';

describe('UsersService', () => {
  let service: UsersService;
  let prisma: {
    user: {
      findMany: jest.Mock;
      findUnique: jest.Mock;
      create: jest.Mock;
      update: jest.Mock;
    };
  };

  beforeEach(async () => {
    prisma = {
      user: {
        findMany: jest.fn().mockResolvedValue([]),
        findUnique: jest.fn().mockResolvedValue(null),
        create: jest.fn(),
        update: jest.fn(),
      },
    };

    const moduleRef = await Test.createTestingModule({
      providers: [
        UsersService,
        { provide: PrismaService, useValue: prisma },
        {
          provide: AuthService,
          useValue: { hashPassword: (p: string) => `hashed:${p}` },
        },
      ],
    }).compile();

    service = moduleRef.get(UsersService);
  });

  it('lists users ordered by id as snake_case output', async () => {
    prisma.user.findMany.mockResolvedValue([
      { id: 1, email: 'a@b.com', passwordHash: 'x', userRole: 'user' },
    ]);

    await expect(service.findAll()).resolves.toEqual([
      { id: 1, email: 'a@b.com', user_role: 'user' },
    ]);
    expect(prisma.user.findMany).toHaveBeenCalledWith({ orderBy: { id: 'asc' } });
  });

  it('hashes the password and applies the default role on create', async () => {
    prisma.user.create.mockImplementation(async ({ data }) => ({ id: 1, ...data }));

    const result = await service.create({
      email: 'a@b.com',
      password: 'GoodPass1',
    });

    expect(prisma.user.create).toHaveBeenCalledWith({
      data: {
        email: 'a@b.com',
        passwordHash: 'hashed:GoodPass1',
        userRole: 'user',
      },
    });
    expect(result).toEqual({ id: 1, email: 'a@b.com', user_role: 'user' });
  });

  it('maps a DB unique violation (P2002) to ConflictException', async () => {
    prisma.user.create.mockRejectedValue(
      new Prisma.PrismaClientKnownRequestError('Unique constraint failed', {
        code: 'P2002',
        clientVersion: '7.10.1',
      }),
    );

    await expect(
      service.create({ email: 'dup@b.com', password: 'GoodPass1' }),
    ).rejects.toThrow(ConflictException);
  });

  it('throws NotFound when updating a missing user', async () => {
    prisma.user.findUnique.mockResolvedValue(null);

    await expect(service.update(99, { user_role: 'admin' })).rejects.toThrow(
      NotFoundException,
    );
    expect(prisma.user.update).not.toHaveBeenCalled();
  });

  it('applies role updates and returns the snake_case output', async () => {
    prisma.user.findUnique.mockResolvedValue({
      id: 3,
      email: 'x@b.com',
      userRole: 'user',
    });
    prisma.user.update.mockResolvedValue({
      id: 3,
      email: 'x@b.com',
      userRole: 'admin',
    });

    const updated = await service.update(3, { user_role: 'admin' });

    expect(prisma.user.update).toHaveBeenCalledWith({
      where: { id: 3 },
      data: { userRole: 'admin' },
    });
    expect(updated).toEqual({ id: 3, email: 'x@b.com', user_role: 'admin' });
  });
});

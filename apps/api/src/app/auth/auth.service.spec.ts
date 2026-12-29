import { Test } from '@nestjs/testing';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { AuthService } from './auth.service';
import { PrismaService } from '../prisma/prisma.service';

describe('AuthService', () => {
  let service: AuthService;
  let prisma: {
    user: { findUnique: jest.Mock; deleteMany: jest.Mock };
    refreshToken: {
      findUnique: jest.Mock;
      create: jest.Mock;
      update: jest.Mock;
      updateMany: jest.Mock;
    };
  };
  let jwt: { sign: jest.Mock; verify: jest.Mock };

  const userWithHash = {
    id: 5,
    email: 'u@b.com',
    userRole: 'admin',
    passwordHash: '',
  };

  beforeEach(async () => {
    // bcrypt hash of 'S3cretPassword' (cost 10 for test speed)
    const bcrypt = require('bcryptjs') as typeof import('bcryptjs');
    userWithHash.passwordHash = bcrypt.hashSync('S3cretPassword', 10);

    prisma = {
      user: {
        findUnique: jest.fn().mockResolvedValue(userWithHash),
        deleteMany: jest.fn().mockResolvedValue({ count: 1 }),
      },
      refreshToken: {
        findUnique: jest.fn().mockResolvedValue(null),
        create: jest.fn(async ({ data }) => ({ id: 1, ...data })),
        update: jest.fn().mockResolvedValue(undefined),
        updateMany: jest.fn().mockResolvedValue({ count: 1 }),
      },
    };

    jwt = { sign: jest.fn().mockReturnValue('jwt-token'), verify: jest.fn() };

    const moduleRef = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: PrismaService, useValue: prisma },
        { provide: JwtService, useValue: jwt },
        {
          provide: ConfigService,
          useValue: { get: (k: string) => (k === 'JWT_REFRESH_TTL_DAYS' ? 7 : 'x') },
        },
      ],
    }).compile();

    service = moduleRef.get(AuthService);
  });

  it('login issues access + refresh tokens for valid credentials', async () => {
    const result = await service.login('u@b.com', 'S3cretPassword');

    expect(jwt.sign).toHaveBeenCalledWith({ sub: 5, role: 'admin' });
    expect(result.accessToken).toBe('jwt-token');
    expect(result.refreshToken).toBeTruthy();
    expect(prisma.refreshToken.create).toHaveBeenCalledWith({
      data: expect.objectContaining({ userId: 5, expiresAt: expect.any(Date) }),
    });
  });

  it('login rejects unknown emails', async () => {
    prisma.user.findUnique.mockResolvedValue(null);

    await expect(service.login('nobody@b.com', 'S3cretPassword')).rejects.toThrow(
      'Invalid credentials',
    );
    expect(jwt.sign).not.toHaveBeenCalled();
  });

  it('login rejects wrong passwords', async () => {
    let caught: unknown;
    try {
      await service.login('u@b.com', 'wrong');
    } catch (error) {
      caught = error;
    }
    expect((caught as Error).message).toBe('Invalid credentials');
    expect(jwt.sign).not.toHaveBeenCalled();
  });

  it('rotate rejects unknown refresh tokens', async () => {
    let caught: unknown;
    try {
      await service.rotateRefreshToken('nope');
    } catch (error) {
      caught = error;
    }
    expect((caught as Error).message).toBe('Invalid token');
  });

  it('rotate revokes the current token and issues a fresh pair', async () => {
    prisma.refreshToken.findUnique.mockResolvedValue({
      id: 9,
      userId: 5,
      revokedAt: null,
      expiresAt: new Date(Date.now() + 60_000),
      user: userWithHash,
    });

    const result = await service.rotateRefreshToken('valid-token');

    expect(prisma.refreshToken.update).toHaveBeenCalledWith({
      where: { id: 9 },
      data: { revokedAt: expect.any(Date) },
    });
    expect(prisma.refreshToken.create).toHaveBeenCalledWith({
      data: expect.objectContaining({ userId: 5 }),
    });
    expect(result.role).toBe('admin');
    expect(result.refreshToken).toBeTruthy();
  });

  it('rotate rejects reuse and revokes all user sessions', async () => {
    prisma.refreshToken.findUnique.mockResolvedValue({
      id: 9,
      userId: 5,
      revokedAt: new Date(),
      expiresAt: new Date(Date.now() + 60_000),
      user: userWithHash,
    });

    let caught: unknown;
    try {
      await service.rotateRefreshToken('reused');
    } catch (error) {
      caught = error;
    }
    expect((caught as Error).message).toBe('Invalid token');
    expect(prisma.refreshToken.updateMany).toHaveBeenCalledWith({
      where: { userId: 5, revokedAt: null },
      data: { revokedAt: expect.any(Date) },
    });
  });

  it('deleteAccount removes the user row (cascades to all owned data)', async () => {
    await service.deleteAccount(5);

    expect(prisma.user.deleteMany).toHaveBeenCalledWith({ where: { id: 5 } });
  });
});

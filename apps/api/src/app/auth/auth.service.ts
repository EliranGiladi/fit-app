import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { createHash, randomBytes } from 'crypto';
import * as bcrypt from 'bcryptjs';
import { PrismaService } from '../prisma/prisma.service';

const BCRYPT_ROUNDS = 12;

export interface TokenPair {
  accessToken: string;
  refreshToken: string;
}

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly config: ConfigService,
  ) {}

  hashPassword(password: string): string {
    return bcrypt.hashSync(password, BCRYPT_ROUNDS);
  }

  verifyPassword(plain: string, hash: string): boolean {
    return bcrypt.compareSync(plain, hash);
  }

  async login(email: string, password: string): Promise<TokenPair> {
    const user = await this.prisma.user.findUnique({ where: { email } });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }
    if (!this.verifyPassword(password, user.passwordHash)) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return this.issueTokenPair(user.id, user.userRole);
  }

  /** Validates + rotates the refresh token; detects token reuse (theft) */
  async rotateRefreshToken(rawToken: string): Promise<TokenPair & { role: string }> {
    const stored = await this.prisma.refreshToken.findUnique({
      where: { tokenHash: this.hashToken(rawToken) },
      include: { user: true },
    });

    if (!stored) {
      throw new UnauthorizedException('Invalid token');
    }
    if (stored.revokedAt) {
      // Reuse of an already-rotated token: revoke every session for that user
      await this.revokeAllForUser(stored.userId);
      throw new UnauthorizedException('Invalid token');
    }
    if (stored.expiresAt.getTime() < Date.now()) {
      throw new UnauthorizedException('Invalid token');
    }

    await this.prisma.refreshToken.update({
      where: { id: stored.id },
      data: { revokedAt: new Date() },
    });
    return {
      ...(await this.issueTokenPair(stored.user.id, stored.user.userRole)),
      role: stored.user.userRole,
    };
  }

  async revokeRefreshToken(rawToken: string): Promise<void> {
    await this.prisma.refreshToken.updateMany({
      where: { tokenHash: this.hashToken(rawToken) },
      data: { revokedAt: new Date() },
    });
  }

  /**
   * Permanently deletes the user and all owned data (profile, meals, workouts,
   * weight logs, refresh tokens) via the ON DELETE CASCADE foreign keys.
   */
  async deleteAccount(userId: number): Promise<void> {
    await this.prisma.user.deleteMany({ where: { id: userId } });
  }

  private async issueTokenPair(userId: number, role: string): Promise<TokenPair> {
    const accessToken = this.jwtService.sign({ sub: userId, role });

    const refreshToken = randomBytes(48).toString('base64url');
    const ttlDays = this.config.get<number>('JWT_REFRESH_TTL_DAYS') ?? 7;
    const expiresAt = new Date(Date.now() + ttlDays * 24 * 60 * 60 * 1000);

    await this.prisma.refreshToken.create({
      data: {
        userId,
        tokenHash: this.hashToken(refreshToken),
        expiresAt,
      },
    });

    return { accessToken, refreshToken };
  }

  private hashToken(raw: string): string {
    return createHash('sha256').update(raw).digest('hex');
  }

  private revokeAllForUser(userId: number): Promise<unknown> {
    return this.prisma.refreshToken.updateMany({
      where: { userId, revokedAt: null },
      data: { revokedAt: new Date() },
    });
  }
}

import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Post,
  Req,
  Res,
} from '@nestjs/common';
import type { Response, Request } from 'express';
import { ConfigService } from '@nestjs/config';
import { Throttle } from '@nestjs/throttler';
import { IsEmail, IsString, MinLength } from 'class-validator';
import { AuthService, TokenPair } from './auth.service';
import { Public } from './public.decorator';
import { CurrentUser } from './current-user.decorator';
import { TokenPayload } from './current-user.decorator';

/**
 * Parses simple TTL strings used for the access token ("15m", "45m", "2h", "7d", "300")
 * into milliseconds for cookie maxAge.
 */
function ttlToMs(ttl: string): number {
  const match = /^(\d+)([smhd]?)$/.exec(ttl.trim());
  if (!match) return 15 * 60 * 1000; // fail-safe default: 15 minutes
  const value = Number(match[1]);
  switch (match[2]) {
    case 's':
      return value * 1000;
    case 'm':
      return value * 60 * 1000;
    case 'h':
      return value * 60 * 60 * 1000;
    case 'd':
      return value * 24 * 60 * 60 * 1000;
    default:
      return value * 1000;
  }
}

class LoginRequest {
  @IsEmail()
  email!: string;

  @IsString()
  @MinLength(1)
  password!: string;
}

@Controller('users')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly config: ConfigService,
  ) {}

  @Public()
  @Throttle({ default: { ttl: 60_000, limit: 8 } })
  @Post('login')
  @HttpCode(200)
  async login(
    @Body() body: LoginRequest,
    @Res() res: Response,
  ): Promise<Response> {
    const tokens = await this.authService.login(body.email, body.password);
    this.setAuthCookies(res, tokens);
    return res.json({ message: 'login successful' });
  }

  @Public()
  @Throttle({ default: { ttl: 60_000, limit: 8 } })
  @Post('refresh')
  @HttpCode(200)
  async refresh(@Req() req: Request, @Res() res: Response): Promise<Response> {
    const raw = req.cookies?.['refresh_token'];
    if (!raw) {
      return res.status(401).json({ statusCode: 401, message: 'Not authenticated' });
    }
    const tokens = await this.authService.rotateRefreshToken(raw);
    this.setAuthCookies(res, tokens);
    return res.json({ message: 'token refreshed' });
  }

  @Public()
  @Throttle({ default: { ttl: 60_000, limit: 8 } })
  @Delete('logout')
  async logout(@Req() req: Request, @Res() res: Response): Promise<Response> {
    const raw = req.cookies?.['refresh_token'];
    if (raw) {
      await this.authService.revokeRefreshToken(raw);
    }
    this.clearAuthCookies(res);
    return res.json({ message: 'Logged out successfully' });
  }

  @Get('identify')
  identify(@CurrentUser() user: TokenPayload): string {
    return user.role;
  }

  /** Permanently delete the signed-in user's account and all of their data */
  @Delete('me')
  @HttpCode(200)
  async deleteMe(
    @CurrentUser() user: TokenPayload,
    @Res() res: Response,
  ): Promise<Response> {
    await this.authService.deleteAccount(user.userId);
    this.clearAuthCookies(res);
    return res.json({ message: 'account deleted' });
  }

  private setAuthCookies(res: Response, tokens: TokenPair): Response {
    const accessTtl = this.config.get<string>('JWT_ACCESS_TTL') ?? '15m';
    const refreshDays = this.config.get<number>('JWT_REFRESH_TTL_DAYS') ?? 7;
    const common = {
      httpOnly: true,
      sameSite: 'strict' as const,
      secure: this.config.get('NODE_ENV') === 'production',
      path: '/',
    };
    res.cookie('access_token', tokens.accessToken, {
      ...common,
      maxAge: ttlToMs(accessTtl),
    });
    res.cookie('refresh_token', tokens.refreshToken, {
      ...common,
      maxAge: refreshDays * 24 * 60 * 60 * 1000,
    });
    return res;
  }

  private clearAuthCookies(res: Response): Response {
    res.clearCookie('access_token', { path: '/' });
    res.clearCookie('refresh_token', { path: '/' });
    return res;
  }
}

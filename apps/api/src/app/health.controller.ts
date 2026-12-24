import { Controller, Get } from '@nestjs/common';
import { Public } from './auth/public.decorator';
import { SkipThrottle } from '@nestjs/throttler';

// Health endpoints are hit by load balancers/probes; never rate-limit or block them
@SkipThrottle()
@Controller('health')
export class HealthController {
  @Public()
  @Get()
  getHealth() {
    return { status: 'ok', timestamp: new Date().toISOString() };
  }
}

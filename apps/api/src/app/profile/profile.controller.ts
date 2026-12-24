import { Body, Controller, Get, Put } from '@nestjs/common';
import type { ProfileOut } from '@fit/types';
import { CurrentUser, TokenPayload } from '../auth/current-user.decorator';
import { ProfileService } from './profile.service';
import { UpdateProfileDto } from './dto/update-profile.dto';

@Controller('profile')
export class ProfileController {
  constructor(private readonly profileService: ProfileService) {}

  @Get()
  get(@CurrentUser() user: TokenPayload): Promise<ProfileOut> {
    return this.profileService.getOrCreate(user.userId);
  }

  @Put()
  update(
    @CurrentUser() user: TokenPayload,
    @Body() dto: UpdateProfileDto,
  ): Promise<ProfileOut> {
    return this.profileService.update(user.userId, dto);
  }
}

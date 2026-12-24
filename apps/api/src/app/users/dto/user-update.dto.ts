import { IsIn, IsOptional } from 'class-validator';

/** Mirrors the FastAPI UserUpdate DTO (snake_case wire name) */
export class UserUpdateDto {
  @IsOptional()
  @IsIn(['user', 'admin'])
  user_role?: string;
}

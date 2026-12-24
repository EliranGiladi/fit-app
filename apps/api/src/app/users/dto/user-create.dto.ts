import { IsEmail, Matches } from 'class-validator';

/**
 * Mirrors the FastAPI UserCreate DTO. Password strength rules:
 * at least 8 chars with lower, upper and digit.
 */
export class UserCreateDto {
  @IsEmail()
  email!: string;

  @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/, {
    message:
      'Password must be at least 8 characters and contain lower-case, upper-case and a digit',
  })
  password!: string;
}

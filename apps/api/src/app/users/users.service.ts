import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '../../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { AuthService } from '../auth/auth.service';
import { UserCreateDto } from './dto/user-create.dto';
import { UserUpdateDto } from './dto/user-update.dto';
import { UserOut } from '@fit/types';

function toOut(user: Prisma.UserModel): UserOut {
  return { id: user.id, email: user.email, user_role: user.userRole };
}

@Injectable()
export class UsersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly authService: AuthService,
  ) {}

  async findAll(): Promise<UserOut[]> {
    const users = await this.prisma.user.findMany({ orderBy: { id: 'asc' } });
    return users.map(toOut);
  }

  async create(dto: UserCreateDto): Promise<UserOut> {
    try {
      const user = await this.prisma.user.create({
        data: {
          email: dto.email,
          passwordHash: this.authService.hashPassword(dto.password),
          userRole: 'user',
        },
      });
      return toOut(user);
    } catch (error) {
      // Postgres unique-violation on users.email (Prisma P2002): the DB
      // constraint is the source of truth (race-safe), surfaced as a 409.
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException('Email already exists');
      }
      throw error;
    }
  }

  async update(id: number, dto: UserUpdateDto): Promise<UserOut> {
    const existing = await this.prisma.user.findUnique({ where: { id } });
    // 404 (not the reference server's 400): the resource simply doesn't exist
    if (!existing) {
      throw new NotFoundException('User does not exist');
    }

    const user = await this.prisma.user.update({
      where: { id },
      data: dto.user_role ? { userRole: dto.user_role } : {},
    });

    return toOut(user);
  }
}

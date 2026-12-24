import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export class TokenPayload {
  userId!: number;
  role!: string;
}

/** Injects the authenticated user's payload from the request */
export const CurrentUser = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext): TokenPayload => {
    return ctx.switchToHttp().getRequest().user;
  },
);

import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { JwtPayload } from '@app/contracts';
import { AuthenticatedRequest } from '../auth.types';

export const currentUserFactory = (
  _data: unknown,
  ctx: ExecutionContext,
): JwtPayload | undefined => {
  const request = ctx.switchToHttp().getRequest<AuthenticatedRequest>();
  return request.user;
};

export const CurrentUser = createParamDecorator(currentUserFactory);

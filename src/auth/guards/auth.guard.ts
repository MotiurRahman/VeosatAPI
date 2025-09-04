import { ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { AuthGuard } from '@nestjs/passport';
import { Request } from 'express';
import { IS_PUBLIC_KEY } from 'src/helpers/public_metadata.decorator';

/**
 * @file jwt-auth.guard.ts
 * @author Fahim Siam
 * @createdAt May 29th, 2024
 * @description if public request then returns true else calls the super class(jwt.strategy.ts)
 * @story 5634
 * @reviewedBy Siddiqui Noor
 * @since v1.0
 * @updatedAt
 * @updatedBy
 * @param request: {@link Request } the whole request
 * @returns true or false depending of if valid user requested or public req
 * @throws unauthorized exception if returned false
 */
@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  constructor(private reflector: Reflector) {
    super();
  }
  private extractTokenFromHeader(request: Request): string | undefined {
    const [type, token] = request?.headers?.authorization?.split(' ') ?? [];
    return type === 'Bearer' ? token : undefined;
  }

  canActivate(context: ExecutionContext) {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    const request = context.switchToHttp().getRequest();
    const token = this.extractTokenFromHeader(request);
    if (isPublic) {
      return true;
    }
    return super.canActivate(context);
  }
}

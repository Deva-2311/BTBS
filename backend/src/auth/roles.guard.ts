import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(ctx: ExecutionContext): boolean {
    const requiredRole = this.reflector.get<string>('role', ctx.getHandler());
    if (!requiredRole) return true;
    const req = ctx.switchToHttp().getRequest();
    if (!req.user || req.user.role !== requiredRole) {
      throw new ForbiddenException('Access denied');
    }
    return true;
  }
}

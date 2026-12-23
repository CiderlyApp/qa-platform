import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import type { FastifyRequest } from 'fastify';

/**
 * Полезная нагрузка аутентифицированного пользователя.
 */
export interface AuthUser {
  userId: string;
  email: string;
  role: string;
  organizationId: string;
}

/**
 * Guard, проверяющий Bearer JWT и кладущий пользователя в request.user.
 */
@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private readonly jwt: JwtService) {}

  public async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<FastifyRequest & { user?: AuthUser }>();
    const header = request.headers.authorization ?? '';
    const [scheme, token] = header.split(' ');

    if (scheme !== 'Bearer' || !token) {
      throw new UnauthorizedException('Missing bearer token');
    }

    try {
      const payload = await this.jwt.verifyAsync<AuthUser>(token);
      request.user = payload;
    } catch {
      throw new UnauthorizedException('Invalid or expired token');
    }

    return true;
  }
}

/**
 * Возвращает текущего аутентифицированного пользователя из запроса.
 */
export function getAuthUser(request: { user?: AuthUser }): AuthUser {
  if (!request.user) {
    throw new UnauthorizedException('No authenticated user');
  }
  return request.user;
}

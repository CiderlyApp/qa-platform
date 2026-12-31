import { CanActivate, ExecutionContext } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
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
export declare class JwtAuthGuard implements CanActivate {
    private readonly jwt;
    constructor(jwt: JwtService);
    canActivate(context: ExecutionContext): Promise<boolean>;
}
/**
 * Возвращает текущего аутентифицированного пользователя из запроса.
 */
export declare function getAuthUser(request: {
    user?: AuthUser;
}): AuthUser;
//# sourceMappingURL=jwt-auth.guard.d.ts.map
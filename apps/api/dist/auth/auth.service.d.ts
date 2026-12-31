import { JwtService } from '@nestjs/jwt';
import { PrismaClient } from '@tcac/db';
import type { AuthUser } from '../common/auth/jwt-auth.guard.js';
export interface RegisterInput {
    email: string;
    password: string;
    name: string;
    orgSlug?: string;
}
export interface LoginInput {
    email: string;
    password: string;
}
export interface AuthResult {
    accessToken: string;
    user: AuthUser;
}
/**
 * Сервис аутентификации: регистрация, вход, выпуск JWT.
 */
export declare class AuthService {
    private readonly prisma;
    private readonly jwt;
    constructor(prisma: PrismaClient, jwt: JwtService);
    register(input: RegisterInput): Promise<AuthResult>;
    login(input: LoginInput): Promise<AuthResult>;
    private issueToken;
}
//# sourceMappingURL=auth.service.d.ts.map
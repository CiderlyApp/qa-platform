import { AuthService } from './auth.service.js';
import { type AuthUser } from '../common/auth/jwt-auth.guard.js';
/**
 * Контроллер аутентификации.
 */
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    register(body: unknown): Promise<import("./auth.service.js").AuthResult>;
    login(body: unknown): Promise<import("./auth.service.js").AuthResult>;
    me(req: {
        user?: AuthUser;
    }): AuthUser;
}
//# sourceMappingURL=auth.controller.d.ts.map
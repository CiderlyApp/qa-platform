import { Body, Controller, Get, HttpCode, Post, Request, UseGuards } from '@nestjs/common';
import { z } from 'zod';
import { AuthService } from './auth.service.js';
import { JwtAuthGuard, getAuthUser, type AuthUser } from '../common/auth/jwt-auth.guard.js';

const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  name: z.string().min(1),
  orgSlug: z.string().min(1).optional(),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

/**
 * Контроллер аутентификации.
 */
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  async register(@Body() body: unknown) {
    const dto = registerSchema.parse(body);
    return this.authService.register(dto);
  }

  @HttpCode(200)
  @Post('login')
  async login(@Body() body: unknown) {
    const dto = loginSchema.parse(body);
    return this.authService.login(dto);
  }

  @UseGuards(JwtAuthGuard)
  @Get('me')
  me(@Request() req: { user?: AuthUser }) {
    return getAuthUser(req);
  }
}

// Локальный импорт-хелпер для типов Nest не требуется: @Request типизирован через req.user

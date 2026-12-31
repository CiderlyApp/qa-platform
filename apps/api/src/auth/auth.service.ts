import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { compare, hash } from 'bcryptjs';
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
@Injectable()
export class AuthService {
  constructor(
    @Inject(PrismaClient) private readonly prisma: PrismaClient,
    private readonly jwt: JwtService,
  ) {}

  public async register(input: RegisterInput): Promise<AuthResult> {
    const email = input.email.toLowerCase().trim();
    const existing = await this.prisma.user.findUnique({ where: { email } });
    if (existing) {
      throw new UnauthorizedException('User with this email already exists');
    }

    const passwordHash = await hash(input.password, 10);

    // Первая организация или дефолтная; если slug не найден — создаём
    const slug = input.orgSlug ?? 'default-org';
    let organization = await this.prisma.organization.findUnique({ where: { slug } });
    if (!organization) {
      organization = await this.prisma.organization.create({ data: { name: slug, slug } });
    }

    const user = await this.prisma.user.create({
      data: {
        email,
        name: input.name,
        passwordHash,
        memberships: {
          create: { organizationId: organization.id, role: 'ADMIN' },
        },
      },
      include: { memberships: { take: 1 } },
    });

    return this.issueToken(user.email, user.name, user.id, user.memberships[0]?.role ?? 'VIEWER', organization.id);
  }

  public async login(input: LoginInput): Promise<AuthResult> {
    const email = input.email.toLowerCase().trim();
    const user = await this.prisma.user.findUnique({
      where: { email },
      include: { memberships: { take: 1 } },
    });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const ok = await compare(input.password, user.passwordHash);
    if (!ok) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const membership = user.memberships[0];
    if (!membership) {
      throw new UnauthorizedException('User has no organization membership');
    }

    return this.issueToken(user.email, user.name, user.id, membership.role, membership.organizationId);
  }

  private async issueToken(
    email: string,
    name: string,
    userId: string,
    role: string,
    organizationId: string,
  ): Promise<AuthResult> {
    const payload: AuthUser = { userId, email, role, organizationId };
    const accessToken = await this.jwt.signAsync(payload);
    return { accessToken, user: payload };
  }
}

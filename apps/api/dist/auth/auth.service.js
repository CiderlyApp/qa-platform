var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { compare, hash } from 'bcryptjs';
import { PrismaClient } from '@tcac/db';
/**
 * Сервис аутентификации: регистрация, вход, выпуск JWT.
 */
let AuthService = class AuthService {
    prisma;
    jwt;
    constructor(prisma, jwt) {
        this.prisma = prisma;
        this.jwt = jwt;
    }
    async register(input) {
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
    async login(input) {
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
    async issueToken(email, name, userId, role, organizationId) {
        const payload = { userId, email, role, organizationId };
        const accessToken = await this.jwt.signAsync(payload);
        return { accessToken, user: payload };
    }
};
AuthService = __decorate([
    Injectable(),
    __param(0, Inject(PrismaClient)),
    __metadata("design:paramtypes", [PrismaClient,
        JwtService])
], AuthService);
export { AuthService };
//# sourceMappingURL=auth.service.js.map
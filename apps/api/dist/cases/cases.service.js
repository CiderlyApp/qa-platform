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
import { HttpException, Inject, HttpStatus, Injectable, NotFoundException } from '@nestjs/common';
import { z } from 'zod';
import { CaseService } from '@tcac/domain';
import { PrismaClient } from '@tcac/db';
import { computeContentHash } from '../common/util.js';
const stepsSchema = z.array(z.object({
    action: z.string().min(1),
    expected: z.string().optional(),
    data: z.string().optional(),
}));
export const createCaseSchema = z.object({
    externalCaseId: z.string().min(1).optional(),
    title: z.string().min(1),
    description: z.string().optional(),
    type: z.enum(['MANUAL', 'AUTOMATED', 'HYBRID']).default('MANUAL'),
    status: z.enum(['DRAFT', 'ACTIVE', 'DEPRECATED', 'ARCHIVED']).default('ACTIVE'),
    priority: z.enum(['LOW', 'MEDIUM', 'HIGH', 'CRITICAL']).default('MEDIUM'),
    severity: z.enum(['TRIVIAL', 'MINOR', 'NORMAL', 'MAJOR', 'BLOCKER']).default('NORMAL'),
    tags: z.array(z.string()).default([]),
    preconditions: z.array(z.unknown()).default([]),
    steps: stepsSchema.default([]),
    expectedResult: z.string().optional(),
    links: z.array(z.unknown()).default([]),
});
export const updateCaseSchema = createCaseSchema
    .omit({ externalCaseId: true, status: true })
    .partial();
/**
 * Сервис кейсов поверх доменного @tcac/domain (с версионированием).
 */
let CasesService = class CasesService {
    prisma;
    domain;
    constructor(prisma) {
        this.prisma = prisma;
        this.domain = new CaseService(prisma);
    }
    async assertProject(organizationId, projectId) {
        const project = await this.prisma.project.findFirst({
            where: { id: projectId, organizationId },
        });
        if (!project)
            throw new NotFoundException('Project not found');
        return project;
    }
    async list(organizationId, projectId, query) {
        await this.assertProject(organizationId, projectId);
        const where = {
            projectId,
            ...(query.status ? { status: query.status } : {}),
            ...(query.priority ? { priority: query.priority } : {}),
            ...(query.search
                ? {
                    OR: [
                        { title: { contains: query.search, mode: 'insensitive' } },
                        { externalCaseId: { contains: query.search, mode: 'insensitive' } },
                    ],
                }
                : {}),
        };
        const [items, total] = await this.prisma.$transaction([
            this.prisma.manualCase.findMany({
                where,
                orderBy: { updatedAt: 'desc' },
                take: Math.min(query.take ?? 50, 200),
                skip: query.skip ?? 0,
                include: { owner: { select: { id: true, name: true, email: true } } },
            }),
            this.prisma.manualCase.count({ where }),
        ]);
        return { items, total };
    }
    async get(organizationId, caseId) {
        const item = await this.prisma.manualCase.findFirst({
            where: { id: caseId, project: { organizationId } },
            include: {
                owner: { select: { id: true, name: true, email: true } },
                versions: { orderBy: { versionNumber: 'desc' }, take: 20 },
            },
        });
        if (!item)
            throw new NotFoundException('Case not found');
        return item;
    }
    async create(organizationId, projectId, body) {
        await this.assertProject(organizationId, projectId);
        const dto = createCaseSchema.parse(body);
        const contentHash = computeContentHash(dto);
        try {
            return await this.domain.createCase({
                ...dto,
                projectId,
                externalCaseId: dto.externalCaseId ?? `CASE-${contentHash.slice(0, 8).toUpperCase()}`,
                contentHash,
            });
        }
        catch (err) {
            throw mapDomainError(err);
        }
    }
    async update(organizationId, caseId, body) {
        await this.get(organizationId, caseId); // проверка принадлежности организации
        const dto = updateCaseSchema.parse(body);
        const contentHash = computeContentHash(dto);
        try {
            return await this.domain.updateCase(caseId, { ...dto, contentHash });
        }
        catch (err) {
            throw mapDomainError(err);
        }
    }
    async archive(organizationId, caseId) {
        await this.get(organizationId, caseId);
        try {
            return await this.domain.archiveCase(caseId);
        }
        catch (err) {
            throw mapDomainError(err);
        }
    }
};
CasesService = __decorate([
    Injectable(),
    __param(0, Inject(PrismaClient)),
    __metadata("design:paramtypes", [PrismaClient])
], CasesService);
export { CasesService };
/**
 * Маппинг доменных ошибок в HTTP-исключения.
 */
function mapDomainError(err) {
    const name = err?.name ?? '';
    const message = err?.message ?? 'Domain error';
    if (name.includes('NotFound'))
        return new NotFoundException(message);
    if (name.includes('Conflict'))
        return new HttpException(message, HttpStatus.CONFLICT);
    if (name.includes('Invariant') || name.includes('Transition')) {
        return new HttpException(message, HttpStatus.UNPROCESSABLE_ENTITY);
    }
    return new HttpException(message, HttpStatus.BAD_REQUEST);
}
//# sourceMappingURL=cases.service.js.map
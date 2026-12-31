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
import { RunService } from '@tcac/domain';
import { PrismaClient } from '@tcac/db';
export const createRunSchema = z.object({
    name: z.string().min(1),
    testPlanId: z.string().uuid().optional(),
    caseIds: z.array(z.string().uuid()).default([]),
    environmentId: z.string().uuid().optional(),
    commitSha: z.string().optional(),
    branch: z.string().optional(),
});
const itemStatusSchema = z.enum([
    'PENDING',
    'RUNNING',
    'PASSED',
    'FAILED',
    'SKIPPED',
    'BLOCKED',
    'ERROR',
    'CANCELLED',
]);
export const updateItemSchema = z.object({
    status: itemStatusSchema,
    errorMessage: z.string().optional(),
    durationMs: z.number().int().nonnegative().optional(),
});
/**
 * Сервис прогонов поверх доменного RunService (state machine + snapshot).
 */
let RunsService = class RunsService {
    prisma;
    domain;
    constructor(prisma) {
        this.prisma = prisma;
        this.domain = new RunService(prisma);
    }
    async list(organizationId, projectId) {
        return this.prisma.testRun.findMany({
            where: { project: { organizationId }, ...(projectId ? { projectId } : {}) },
            orderBy: { createdAt: 'desc' },
            take: 100,
            include: { _count: { select: { items: true } } },
        });
    }
    async get(organizationId, runId) {
        const run = await this.prisma.testRun.findFirst({
            where: { id: runId, project: { organizationId } },
            include: {
                items: {
                    orderBy: { createdAt: 'asc' },
                    include: {
                        manualCase: { select: { id: true, externalCaseId: true, title: true } },
                        attempts: { orderBy: { attemptNumber: 'desc' } },
                    },
                },
                triggeredBy: { select: { id: true, name: true } },
            },
        });
        if (!run)
            throw new NotFoundException('Test run not found');
        return run;
    }
    /**
     * Создаёт прогон: QUEUED + snapshot (если план) + RunItems.
     */
    async create(organizationId, projectId, userId, body) {
        const project = await this.prisma.project.findFirst({
            where: { id: projectId, organizationId },
        });
        if (!project)
            throw new NotFoundException('Project not found');
        const dto = createRunSchema.parse(body);
        try {
            const run = await this.domain.createRun({
                projectId,
                name: dto.name,
                testPlanId: dto.testPlanId,
                environmentId: dto.environmentId,
                triggeredById: userId,
                commitSha: dto.commitSha,
                branch: dto.branch,
            });
            // Формируем элементы прогона: из плана либо из явного списка кейсов
            let caseIds = dto.caseIds;
            if (dto.testPlanId && caseIds.length === 0) {
                const items = await this.prisma.testPlanItem.findMany({
                    where: { testPlanId: dto.testPlanId, manualCaseId: { not: null } },
                    orderBy: { orderIndex: 'asc' },
                    select: { manualCaseId: true },
                });
                caseIds = items.map((i) => i.manualCaseId).filter(Boolean);
            }
            if (caseIds.length > 0) {
                const cases = await this.prisma.manualCase.findMany({
                    where: { id: { in: caseIds }, projectId },
                    select: { id: true },
                });
                await this.prisma.runItem.createMany({
                    data: cases.map((c) => ({ testRunId: run.id, manualCaseId: c.id })),
                });
            }
            return run;
        }
        catch (err) {
            throw mapDomainError(err);
        }
    }
    /**
     * Перевод прогона по state machine (queued -> starting -> running -> ...).
     */
    async changeStatus(organizationId, runId, next) {
        await this.get(organizationId, runId);
        try {
            return await this.domain.changeStatus(runId, next.toUpperCase());
        }
        catch (err) {
            throw mapDomainError(err);
        }
    }
    /**
     * Обновление статуса элемента прогона + фиксация попытки (для worker/manual QA).
     */
    async updateItem(organizationId, itemId, body) {
        const item = await this.prisma.runItem.findFirst({
            where: { id: itemId, testRun: { project: { organizationId } } },
        });
        if (!item)
            throw new NotFoundException('Run item not found');
        const dto = updateItemSchema.parse(body);
        const lastAttempt = await this.prisma.runAttempt.findFirst({
            where: { runItemId: itemId },
            orderBy: { attemptNumber: 'desc' },
        });
        const attemptNumber = (lastAttempt?.attemptNumber ?? 0) + 1;
        await this.prisma.runAttempt.create({
            data: {
                runItemId: itemId,
                attemptNumber,
                status: dto.status,
                durationMs: dto.durationMs,
                errorMessage: dto.errorMessage,
            },
        });
        return this.prisma.runItem.update({
            where: { id: itemId },
            data: { status: dto.status },
            include: { attempts: { orderBy: { attemptNumber: 'desc' }, take: 1 } },
        });
    }
    /**
     * Отмена прогона (если ещё не терминальный).
     */
    async cancel(organizationId, runId) {
        await this.get(organizationId, runId);
        try {
            return await this.domain.changeStatus(runId, 'CANCELLED');
        }
        catch (err) {
            throw mapDomainError(err);
        }
    }
};
RunsService = __decorate([
    Injectable(),
    __param(0, Inject(PrismaClient)),
    __metadata("design:paramtypes", [PrismaClient])
], RunsService);
export { RunsService };
function mapDomainError(err) {
    const name = err?.name ?? '';
    const message = err?.message ?? 'Domain error';
    if (name.includes('NotFound'))
        return new NotFoundException(message);
    if (name.includes('Invariant') || name.includes('Transition')) {
        return new HttpException(message, HttpStatus.UNPROCESSABLE_ENTITY);
    }
    return new HttpException(message, HttpStatus.BAD_REQUEST);
}
//# sourceMappingURL=runs.service.js.map
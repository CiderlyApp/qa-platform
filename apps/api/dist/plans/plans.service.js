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
import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { z } from 'zod';
import { PrismaClient } from '@tcac/db';
export const createPlanSchema = z.object({
    name: z.string().min(1),
    description: z.string().optional(),
    caseIds: z.array(z.string().uuid()).default([]),
});
/**
 * Сервис тест-планов.
 */
let PlansService = class PlansService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async assertProject(organizationId, projectId) {
        const project = await this.prisma.project.findFirst({
            where: { id: projectId, organizationId },
        });
        if (!project)
            throw new NotFoundException('Project not found');
        return project;
    }
    async list(organizationId, projectId) {
        await this.assertProject(organizationId, projectId);
        return this.prisma.testPlan.findMany({
            where: { projectId },
            orderBy: { createdAt: 'desc' },
            include: { _count: { select: { items: true, runs: true } } },
        });
    }
    async get(organizationId, planId) {
        const plan = await this.prisma.testPlan.findFirst({
            where: { id: planId, project: { organizationId } },
            include: {
                items: {
                    orderBy: { orderIndex: 'asc' },
                    include: {
                        manualCase: {
                            select: { id: true, externalCaseId: true, title: true, status: true, priority: true },
                        },
                    },
                },
            },
        });
        if (!plan)
            throw new NotFoundException('Test plan not found');
        return plan;
    }
    async create(organizationId, projectId, body) {
        await this.assertProject(organizationId, projectId);
        const dto = createPlanSchema.parse(body);
        // Валидируем принадлежность кейсов проекту
        const cases = await this.prisma.manualCase.findMany({
            where: { id: { in: dto.caseIds }, projectId },
            select: { id: true },
        });
        if (cases.length !== dto.caseIds.length) {
            throw new NotFoundException('Some cases not found in this project');
        }
        return this.prisma.testPlan.create({
            data: {
                projectId,
                name: dto.name,
                description: dto.description,
                items: {
                    create: dto.caseIds.map((caseId, index) => ({
                        manualCaseId: caseId,
                        orderIndex: index,
                    })),
                },
            },
            include: { items: true },
        });
    }
    async remove(organizationId, planId) {
        await this.get(organizationId, planId);
        await this.prisma.testPlan.delete({ where: { id: planId } });
        return { deleted: true };
    }
};
PlansService = __decorate([
    Injectable(),
    __param(0, Inject(PrismaClient)),
    __metadata("design:paramtypes", [PrismaClient])
], PlansService);
export { PlansService };
//# sourceMappingURL=plans.service.js.map
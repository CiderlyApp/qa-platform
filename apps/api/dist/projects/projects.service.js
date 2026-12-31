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
import { ConflictException, Inject, Injectable, NotFoundException, } from '@nestjs/common';
import { z } from 'zod';
import { PrismaClient } from '@tcac/db';
export const createProjectSchema = z.object({
    key: z.string().min(1).max(20),
    name: z.string().min(1),
    description: z.string().optional(),
});
export const updateProjectSchema = createProjectSchema.partial();
/**
 * CRUD проектов организации.
 */
let ProjectsService = class ProjectsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    list(organizationId) {
        return this.prisma.project.findMany({
            where: { organizationId },
            orderBy: { createdAt: 'desc' },
            include: { _count: { select: { manualCases: true, testRuns: true } } },
        });
    }
    async get(organizationId, id) {
        const project = await this.prisma.project.findFirst({
            where: { id, organizationId },
            include: { repositories: true },
        });
        if (!project)
            throw new NotFoundException('Project not found');
        return project;
    }
    async create(organizationId, dto) {
        const exists = await this.prisma.project.findFirst({
            where: { organizationId, key: dto.key },
        });
        if (exists)
            throw new ConflictException(`Project key "${dto.key}" already used`);
        return this.prisma.project.create({ data: { ...dto, organizationId } });
    }
    async update(organizationId, id, dto) {
        await this.get(organizationId, id);
        return this.prisma.project.update({ where: { id }, data: dto });
    }
    async remove(organizationId, id) {
        await this.get(organizationId, id);
        await this.prisma.project.delete({ where: { id } });
        return { deleted: true };
    }
};
ProjectsService = __decorate([
    Injectable(),
    __param(0, Inject(PrismaClient)),
    __metadata("design:paramtypes", [PrismaClient])
], ProjectsService);
export { ProjectsService };
//# sourceMappingURL=projects.service.js.map
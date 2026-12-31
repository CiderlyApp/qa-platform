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
@Injectable()
export class PlansService {
  constructor(@Inject(PrismaClient) private readonly prisma: PrismaClient) {}

  private async assertProject(organizationId: string, projectId: string) {
    const project = await this.prisma.project.findFirst({
      where: { id: projectId, organizationId },
    });
    if (!project) throw new NotFoundException('Project not found');
    return project;
  }

  public async list(organizationId: string, projectId: string) {
    await this.assertProject(organizationId, projectId);
    return this.prisma.testPlan.findMany({
      where: { projectId },
      orderBy: { createdAt: 'desc' },
      include: { _count: { select: { items: true, runs: true } } },
    });
  }

  public async get(organizationId: string, planId: string) {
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
    if (!plan) throw new NotFoundException('Test plan not found');
    return plan;
  }

  public async create(organizationId: string, projectId: string, body: unknown) {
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

  public async remove(organizationId: string, planId: string) {
    await this.get(organizationId, planId);
    await this.prisma.testPlan.delete({ where: { id: planId } });
    return { deleted: true };
  }
}

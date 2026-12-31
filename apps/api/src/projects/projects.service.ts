import {
  ConflictException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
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
@Injectable()
export class ProjectsService {
  constructor(@Inject(PrismaClient) private readonly prisma: PrismaClient) {}

  public list(organizationId: string) {
    return this.prisma.project.findMany({
      where: { organizationId },
      orderBy: { createdAt: 'desc' },
      include: { _count: { select: { manualCases: true, testRuns: true } } },
    });
  }

  public async get(organizationId: string, id: string) {
    const project = await this.prisma.project.findFirst({
      where: { id, organizationId },
      include: { repositories: true },
    });
    if (!project) throw new NotFoundException('Project not found');
    return project;
  }

  public async create(organizationId: string, dto: z.infer<typeof createProjectSchema>) {
    const exists = await this.prisma.project.findFirst({
      where: { organizationId, key: dto.key },
    });
    if (exists) throw new ConflictException(`Project key "${dto.key}" already used`);

    return this.prisma.project.create({ data: { ...dto, organizationId } });
  }

  public async update(organizationId: string, id: string, dto: z.infer<typeof updateProjectSchema>) {
    await this.get(organizationId, id);
    return this.prisma.project.update({ where: { id }, data: dto });
  }

  public async remove(organizationId: string, id: string) {
    await this.get(organizationId, id);
    await this.prisma.project.delete({ where: { id } });
    return { deleted: true };
  }
}

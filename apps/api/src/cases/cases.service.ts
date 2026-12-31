import { HttpException, Inject, HttpStatus, Injectable, NotFoundException } from '@nestjs/common';
import { z } from 'zod';
import { CaseService } from '@tcac/domain';
import { PrismaClient } from '@tcac/db';
import { computeContentHash } from '../common/util.js';

const stepsSchema = z.array(
  z.object({
    action: z.string().min(1),
    expected: z.string().optional(),
    data: z.string().optional(),
  }),
);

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
@Injectable()
export class CasesService {
  private readonly domain: CaseService;

  constructor(@Inject(PrismaClient) private readonly prisma: PrismaClient) {
    this.domain = new CaseService(prisma);
  }

  private async assertProject(organizationId: string, projectId: string) {
    const project = await this.prisma.project.findFirst({
      where: { id: projectId, organizationId },
    });
    if (!project) throw new NotFoundException('Project not found');
    return project;
  }

  public async list(
    organizationId: string,
    projectId: string,
    query: { search?: string; status?: string; priority?: string; take?: number; skip?: number },
  ) {
    await this.assertProject(organizationId, projectId);

    const where = {
      projectId,
      ...(query.status ? { status: query.status as never } : {}),
      ...(query.priority ? { priority: query.priority as never } : {}),
      ...(query.search
        ? {
            OR: [
              { title: { contains: query.search, mode: 'insensitive' as const } },
              { externalCaseId: { contains: query.search, mode: 'insensitive' as const } },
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

  public async get(organizationId: string, caseId: string) {
    const item = await this.prisma.manualCase.findFirst({
      where: { id: caseId, project: { organizationId } },
      include: {
        owner: { select: { id: true, name: true, email: true } },
        versions: { orderBy: { versionNumber: 'desc' }, take: 20 },
      },
    });
    if (!item) throw new NotFoundException('Case not found');
    return item;
  }

  public async create(organizationId: string, projectId: string, body: unknown) {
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
    } catch (err) {
      throw mapDomainError(err);
    }
  }

  public async update(organizationId: string, caseId: string, body: unknown) {
    await this.get(organizationId, caseId); // проверка принадлежности организации
    const dto = updateCaseSchema.parse(body);
    const contentHash = computeContentHash(dto);

    try {
      return await this.domain.updateCase(caseId, { ...dto, contentHash });
    } catch (err) {
      throw mapDomainError(err);
    }
  }

  public async archive(organizationId: string, caseId: string) {
    await this.get(organizationId, caseId);
    try {
      return await this.domain.archiveCase(caseId);
    } catch (err) {
      throw mapDomainError(err);
    }
  }
}

/**
 * Маппинг доменных ошибок в HTTP-исключения.
 */
function mapDomainError(err: unknown): HttpException {
  const name = (err as Error)?.name ?? '';
  const message = (err as Error)?.message ?? 'Domain error';

  if (name.includes('NotFound')) return new NotFoundException(message);
  if (name.includes('Conflict')) return new HttpException(message, HttpStatus.CONFLICT);
  if (name.includes('Invariant') || name.includes('Transition')) {
    return new HttpException(message, HttpStatus.UNPROCESSABLE_ENTITY);
  }
  return new HttpException(message, HttpStatus.BAD_REQUEST);
}

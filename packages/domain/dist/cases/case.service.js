import { Prisma } from '@tcac/db';
import { EntityConflictError, EntityNotFoundError, InvariantViolationError } from '../errors/domain-error.js';
import { CaseVersionService } from './case-version.service.js';
export class CaseService {
    prisma;
    versionService;
    constructor(prisma) {
        this.prisma = prisma;
        this.versionService = new CaseVersionService(prisma);
    }
    /**
     * Создает новый тест-кейс.
     *
     * Инвариант:
     * externalCaseId обязан быть уникальным внутри проекта.
     */
    async createCase(cmd) {
        const existing = await this.prisma.manualCase.findUnique({
            where: {
                projectId_externalCaseId: {
                    projectId: cmd.projectId,
                    externalCaseId: cmd.externalCaseId,
                },
            },
            select: { id: true },
        });
        if (existing) {
            throw new EntityConflictError(`Case with externalCaseId '${cmd.externalCaseId}' already exists in project '${cmd.projectId}'.`, { projectId: cmd.projectId, externalCaseId: cmd.externalCaseId });
        }
        const createdCase = await this.prisma.manualCase.create({
            data: {
                projectId: cmd.projectId,
                externalCaseId: cmd.externalCaseId,
                title: cmd.title,
                description: cmd.description,
                type: cmd.type ?? 'MANUAL',
                status: cmd.status ?? 'ACTIVE',
                priority: cmd.priority ?? 'MEDIUM',
                severity: cmd.severity ?? 'NORMAL',
                tags: cmd.tags ?? [],
                preconditions: cmd.preconditions ?? [],
                steps: cmd.steps ?? [],
                expectedResult: cmd.expectedResult,
                links: cmd.links ?? [],
                ownerId: cmd.ownerId,
                sourceFileId: cmd.sourceFileId,
                lineStart: cmd.lineStart,
                lineEnd: cmd.lineEnd,
                startOffset: cmd.startOffset,
                endOffset: cmd.endOffset,
                contentHash: cmd.contentHash,
            },
        });
        // Создаем начальную версию v1
        const v1 = await this.versionService.createVersion({
            caseId: createdCase.id,
            title: createdCase.title,
            description: createdCase.description,
            type: createdCase.type,
            status: createdCase.status,
            priority: createdCase.priority,
            severity: createdCase.severity,
            tags: cmd.tags ?? [],
            preconditions: cmd.preconditions ?? [],
            steps: cmd.steps ?? [],
            expectedResult: createdCase.expectedResult,
            links: cmd.links ?? [],
            contentHash: cmd.contentHash,
            changeType: 'created',
            authorId: cmd.ownerId,
        });
        return this.prisma.manualCase.update({
            where: { id: createdCase.id },
            data: { currentVersionId: v1.id },
        });
    }
    /**
     * Обновляет существующий кейс.
     *
     * Инвариант:
     * Нельзя напрямую редактировать архивный кейс без явного восстановления статуса.
     */
    async updateCase(caseId, cmd) {
        const existing = await this.prisma.manualCase.findUnique({
            where: { id: caseId },
        });
        if (!existing) {
            throw new EntityNotFoundError('ManualCase', caseId);
        }
        if (existing.status === 'ARCHIVED') {
            throw new InvariantViolationError(`Cannot update archived case '${existing.externalCaseId}'. Unarchive it first.`, { caseId });
        }
        const updated = await this.prisma.manualCase.update({
            where: { id: caseId },
            data: {
                title: cmd.title ?? existing.title,
                description: cmd.description !== undefined ? cmd.description : existing.description,
                priority: cmd.priority ?? existing.priority,
                severity: cmd.severity ?? existing.severity,
                tags: cmd.tags
                    ? cmd.tags
                    : (existing.tags ?? Prisma.JsonNull),
                preconditions: cmd.preconditions
                    ? cmd.preconditions
                    : (existing.preconditions ?? Prisma.JsonNull),
                steps: cmd.steps
                    ? cmd.steps
                    : (existing.steps ?? Prisma.JsonNull),
                expectedResult: cmd.expectedResult !== undefined ? cmd.expectedResult : existing.expectedResult,
                links: cmd.links
                    ? cmd.links
                    : (existing.links ?? Prisma.JsonNull),
                contentHash: cmd.contentHash,
            },
        });
        // Фиксируем новую версию кейса
        const newVersion = await this.versionService.createVersion({
            caseId: updated.id,
            title: updated.title,
            description: updated.description,
            type: updated.type,
            status: updated.status,
            priority: updated.priority,
            severity: updated.severity,
            tags: updated.tags,
            preconditions: updated.preconditions,
            steps: updated.steps,
            expectedResult: updated.expectedResult,
            links: updated.links,
            contentHash: cmd.contentHash,
            changeType: 'updated',
            authorId: cmd.authorId,
        });
        return this.prisma.manualCase.update({
            where: { id: updated.id },
            data: { currentVersionId: newVersion.id },
        });
    }
    /**
     * Переводит кейс в архив.
     */
    async archiveCase(caseId) {
        const existing = await this.prisma.manualCase.findUnique({ where: { id: caseId } });
        if (!existing) {
            throw new EntityNotFoundError('ManualCase', caseId);
        }
        return this.prisma.manualCase.update({
            where: { id: caseId },
            data: { status: 'ARCHIVED' },
        });
    }
}
//# sourceMappingURL=case.service.js.map
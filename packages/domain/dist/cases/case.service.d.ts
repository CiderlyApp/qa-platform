import type { PrismaClient, ManualCase, CaseType, CaseStatus, Priority, Severity } from '@tcac/db';
export interface CreateCaseCommand {
    projectId: string;
    externalCaseId: string;
    title: string;
    description?: string;
    type?: CaseType;
    status?: CaseStatus;
    priority?: Priority;
    severity?: Severity;
    tags?: unknown[];
    preconditions?: unknown[];
    steps?: unknown[];
    expectedResult?: string;
    links?: unknown[];
    ownerId?: string;
    sourceFileId?: string;
    lineStart?: number;
    lineEnd?: number;
    startOffset?: number;
    endOffset?: number;
    contentHash: string;
}
export interface UpdateCaseCommand {
    title?: string;
    description?: string;
    priority?: Priority;
    severity?: Severity;
    tags?: unknown[];
    preconditions?: unknown[];
    steps?: unknown[];
    expectedResult?: string;
    links?: unknown[];
    contentHash: string;
    authorId?: string;
}
export declare class CaseService {
    private readonly prisma;
    private readonly versionService;
    constructor(prisma: PrismaClient);
    /**
     * Создает новый тест-кейс.
     *
     * Инвариант:
     * externalCaseId обязан быть уникальным внутри проекта.
     */
    createCase(cmd: CreateCaseCommand): Promise<ManualCase>;
    /**
     * Обновляет существующий кейс.
     *
     * Инвариант:
     * Нельзя напрямую редактировать архивный кейс без явного восстановления статуса.
     */
    updateCase(caseId: string, cmd: UpdateCaseCommand): Promise<ManualCase>;
    /**
     * Переводит кейс в архив.
     */
    archiveCase(caseId: string): Promise<ManualCase>;
}
//# sourceMappingURL=case.service.d.ts.map
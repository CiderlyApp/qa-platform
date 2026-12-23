import type { PrismaClient, CaseVersion, CaseType, CaseStatus, Priority, Severity } from '@tcac/db';
export interface CreateCaseVersionInput {
    caseId: string;
    title: string;
    description?: string | null;
    type: CaseType;
    status: CaseStatus;
    priority: Priority;
    severity: Severity;
    tags: unknown[];
    preconditions: unknown[];
    steps: unknown[];
    expectedResult?: string | null;
    links: unknown[];
    contentHash: string;
    changeType?: 'created' | 'updated' | 'restored';
    authorId?: string | null;
}
export declare class CaseVersionService {
    private readonly prisma;
    constructor(prisma: PrismaClient);
    /**
     * Создает новую иммутабельную версию кейса с инкрементом versionNumber.
     */
    createVersion(input: CreateCaseVersionInput): Promise<CaseVersion>;
    /**
     * Восстанавливает историческую версию кейса.
     *
     * Инвариант: Восстановление старой версии НЕ удаляет историю,
     * а создает НОВУЮ версию с changeType = "restored".
     */
    restoreVersion(caseId: string, targetVersionNumber: number, authorId?: string): Promise<CaseVersion>;
}
//# sourceMappingURL=case-version.service.d.ts.map
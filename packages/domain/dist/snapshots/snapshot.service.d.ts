import type { PrismaClient } from '@tcac/db';
export interface PlanSnapshotData {
    testPlanId: string;
    testPlanName: string;
    versionNumber: number;
    commitSha: string | null;
    branch: string | null;
    createdAt: string;
    cases: Array<{
        caseId: string;
        externalCaseId: string;
        versionNumber: number;
        title: string;
        steps: unknown;
        expectedResult: string | null;
        contentHash: string;
    }>;
    automatedTests: Array<{
        id: string;
        name: string;
        fullName: string;
        framework: string;
    }>;
}
export declare class SnapshotService {
    private readonly prisma;
    constructor(prisma: PrismaClient);
    /**
     * Формирует неизменяемый снапшот перед запуском TestRun.
     *
     * Инвариант:
     * Снапшот замораживает точные версии кейсов и коммит на момент создания прогона.
     */
    createPlanSnapshot(testPlanId: string, commitSha?: string | null, branch?: string | null): Promise<PlanSnapshotData>;
}
//# sourceMappingURL=snapshot.service.d.ts.map
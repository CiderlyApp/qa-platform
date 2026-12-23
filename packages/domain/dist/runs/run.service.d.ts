import type { PrismaClient, TestRun, RunStatus } from '@tcac/db';
export interface CreateRunCommand {
    projectId: string;
    name: string;
    testPlanId?: string;
    environmentId?: string;
    triggeredById?: string;
    commitSha?: string;
    branch?: string;
}
export declare class RunService {
    private readonly prisma;
    private readonly snapshotService;
    constructor(prisma: PrismaClient);
    /**
     * Создает новый TestRun в статусе QUEUED и замораживает Snapshot.
     */
    createRun(cmd: CreateRunCommand): Promise<TestRun>;
    /**
     * Изменяет состояние TestRun с проверкой через RunStateMachine.
     */
    changeStatus(runId: string, nextStatus: RunStatus): Promise<TestRun>;
}
//# sourceMappingURL=run.service.d.ts.map
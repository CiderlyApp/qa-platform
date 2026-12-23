import { EntityNotFoundError } from '../errors/domain-error.js';
import { RunStateMachine } from './run-state-machine.js';
import { SnapshotService } from '../snapshots/snapshot.service.js';
export class RunService {
    prisma;
    snapshotService;
    constructor(prisma) {
        this.prisma = prisma;
        this.snapshotService = new SnapshotService(prisma);
    }
    /**
     * Создает новый TestRun в статусе QUEUED и замораживает Snapshot.
     */
    async createRun(cmd) {
        let snapshotJson = {};
        if (cmd.testPlanId) {
            snapshotJson = await this.snapshotService.createPlanSnapshot(cmd.testPlanId, cmd.commitSha ?? null, cmd.branch ?? null);
        }
        return this.prisma.testRun.create({
            data: {
                projectId: cmd.projectId,
                name: cmd.name,
                testPlanId: cmd.testPlanId,
                status: 'QUEUED',
                environmentId: cmd.environmentId,
                triggeredById: cmd.triggeredById,
                commitSha: cmd.commitSha,
                branch: cmd.branch,
                snapshot: snapshotJson,
            },
        });
    }
    /**
     * Изменяет состояние TestRun с проверкой через RunStateMachine.
     */
    async changeStatus(runId, nextStatus) {
        const run = await this.prisma.testRun.findUnique({
            where: { id: runId },
            select: { id: true, status: true },
        });
        if (!run) {
            throw new EntityNotFoundError('TestRun', runId);
        }
        // Приведение к RunStatus из contracts и валидация через StateMachine
        const validatedNext = RunStateMachine.transition(run.status.toLowerCase(), nextStatus.toLowerCase()).toUpperCase();
        const dataToUpdate = {
            status: validatedNext,
        };
        if (validatedNext === 'RUNNING') {
            dataToUpdate.startedAt = new Date();
        }
        else if (RunStateMachine.isTerminal(nextStatus.toLowerCase())) {
            dataToUpdate.completedAt = new Date();
        }
        return this.prisma.testRun.update({
            where: { id: runId },
            data: dataToUpdate,
        });
    }
}
//# sourceMappingURL=run.service.js.map
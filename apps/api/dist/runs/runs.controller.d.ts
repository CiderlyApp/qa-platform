import { RunsService, createRunSchema, updateItemSchema } from './runs.service.js';
import { type AuthUser } from '../common/auth/jwt-auth.guard.js';
/**
 * Контроллер прогонов тестов.
 */
export declare class RunsController {
    private readonly runs;
    constructor(runs: RunsService);
    list(req: {
        user?: AuthUser;
    }, projectId?: string): Promise<({
        _count: {
            items: number;
        };
    } & {
        name: string;
        testPlanId: string | null;
        status: import("@prisma/client").$Enums.RunStatus;
        environmentId: string | null;
        commitSha: string | null;
        branch: string | null;
        id: string;
        projectId: string;
        testPlanVersionId: string | null;
        triggeredById: string | null;
        snapshot: import("@prisma/client/runtime/library").JsonValue;
        startedAt: Date | null;
        completedAt: Date | null;
        createdAt: Date;
        updatedAt: Date;
    })[]>;
    create(req: {
        user?: AuthUser;
    }, projectId: string, body: unknown): Promise<{
        name: string;
        testPlanId: string | null;
        status: import("@prisma/client").$Enums.RunStatus;
        environmentId: string | null;
        commitSha: string | null;
        branch: string | null;
        id: string;
        projectId: string;
        testPlanVersionId: string | null;
        triggeredById: string | null;
        snapshot: import("@prisma/client/runtime/library").JsonValue;
        startedAt: Date | null;
        completedAt: Date | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    get(req: {
        user?: AuthUser;
    }, runId: string): Promise<{
        triggeredBy: {
            name: string;
            id: string;
        } | null;
        items: ({
            manualCase: {
                id: string;
                externalCaseId: string;
                title: string;
            } | null;
            attempts: {
                status: import("@prisma/client").$Enums.ExecutionItemStatus;
                errorMessage: string | null;
                durationMs: number | null;
                id: string;
                attemptNumber: number;
                runItemId: string;
                stackTrace: string | null;
                agentId: string | null;
                executedAt: Date;
            }[];
        } & {
            status: import("@prisma/client").$Enums.ExecutionItemStatus;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            testRunId: string;
            manualCaseId: string | null;
            automatedTestId: string | null;
        })[];
    } & {
        name: string;
        testPlanId: string | null;
        status: import("@prisma/client").$Enums.RunStatus;
        environmentId: string | null;
        commitSha: string | null;
        branch: string | null;
        id: string;
        projectId: string;
        testPlanVersionId: string | null;
        triggeredById: string | null;
        snapshot: import("@prisma/client/runtime/library").JsonValue;
        startedAt: Date | null;
        completedAt: Date | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    status(req: {
        user?: AuthUser;
    }, runId: string, body: {
        status?: string;
    }): Promise<{
        name: string;
        testPlanId: string | null;
        status: import("@prisma/client").$Enums.RunStatus;
        environmentId: string | null;
        commitSha: string | null;
        branch: string | null;
        id: string;
        projectId: string;
        testPlanVersionId: string | null;
        triggeredById: string | null;
        snapshot: import("@prisma/client/runtime/library").JsonValue;
        startedAt: Date | null;
        completedAt: Date | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    cancel(req: {
        user?: AuthUser;
    }, runId: string): Promise<{
        name: string;
        testPlanId: string | null;
        status: import("@prisma/client").$Enums.RunStatus;
        environmentId: string | null;
        commitSha: string | null;
        branch: string | null;
        id: string;
        projectId: string;
        testPlanVersionId: string | null;
        triggeredById: string | null;
        snapshot: import("@prisma/client/runtime/library").JsonValue;
        startedAt: Date | null;
        completedAt: Date | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    updateItem(req: {
        user?: AuthUser;
    }, itemId: string, body: unknown): Promise<{
        attempts: {
            status: import("@prisma/client").$Enums.ExecutionItemStatus;
            errorMessage: string | null;
            durationMs: number | null;
            id: string;
            attemptNumber: number;
            runItemId: string;
            stackTrace: string | null;
            agentId: string | null;
            executedAt: Date;
        }[];
    } & {
        status: import("@prisma/client").$Enums.ExecutionItemStatus;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        testRunId: string;
        manualCaseId: string | null;
        automatedTestId: string | null;
    }>;
}
export { createRunSchema, updateItemSchema };
//# sourceMappingURL=runs.controller.d.ts.map
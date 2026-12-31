import { z } from 'zod';
import { PrismaClient } from '@tcac/db';
export declare const createRunSchema: z.ZodObject<{
    name: z.ZodString;
    testPlanId: z.ZodOptional<z.ZodString>;
    caseIds: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
    environmentId: z.ZodOptional<z.ZodString>;
    commitSha: z.ZodOptional<z.ZodString>;
    branch: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    name: string;
    caseIds: string[];
    testPlanId?: string | undefined;
    environmentId?: string | undefined;
    commitSha?: string | undefined;
    branch?: string | undefined;
}, {
    name: string;
    testPlanId?: string | undefined;
    caseIds?: string[] | undefined;
    environmentId?: string | undefined;
    commitSha?: string | undefined;
    branch?: string | undefined;
}>;
export declare const updateItemSchema: z.ZodObject<{
    status: z.ZodEnum<["PENDING", "RUNNING", "PASSED", "FAILED", "SKIPPED", "BLOCKED", "ERROR", "CANCELLED"]>;
    errorMessage: z.ZodOptional<z.ZodString>;
    durationMs: z.ZodOptional<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    status: "PENDING" | "RUNNING" | "PASSED" | "FAILED" | "SKIPPED" | "BLOCKED" | "ERROR" | "CANCELLED";
    errorMessage?: string | undefined;
    durationMs?: number | undefined;
}, {
    status: "PENDING" | "RUNNING" | "PASSED" | "FAILED" | "SKIPPED" | "BLOCKED" | "ERROR" | "CANCELLED";
    errorMessage?: string | undefined;
    durationMs?: number | undefined;
}>;
/**
 * Статусы TestRun в нижнем регистре (контракт @tcac/contracts).
 */
type ContractRunStatus = 'queued' | 'starting' | 'running' | 'completed' | 'failed' | 'cancelled' | 'timeout';
/**
 * Сервис прогонов поверх доменного RunService (state machine + snapshot).
 */
export declare class RunsService {
    private readonly prisma;
    private readonly domain;
    constructor(prisma: PrismaClient);
    list(organizationId: string, projectId?: string): Promise<({
        _count: {
            items: number;
        };
    } & {
        name: string;
        testPlanId: string | null;
        status: import("@tcac/db").$Enums.RunStatus;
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
    get(organizationId: string, runId: string): Promise<{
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
                status: import("@tcac/db").$Enums.ExecutionItemStatus;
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
            status: import("@tcac/db").$Enums.ExecutionItemStatus;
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
        status: import("@tcac/db").$Enums.RunStatus;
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
    /**
     * Создаёт прогон: QUEUED + snapshot (если план) + RunItems.
     */
    create(organizationId: string, projectId: string, userId: string, body: unknown): Promise<{
        name: string;
        testPlanId: string | null;
        status: import("@tcac/db").$Enums.RunStatus;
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
    /**
     * Перевод прогона по state machine (queued -> starting -> running -> ...).
     */
    changeStatus(organizationId: string, runId: string, next: ContractRunStatus): Promise<{
        name: string;
        testPlanId: string | null;
        status: import("@tcac/db").$Enums.RunStatus;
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
    /**
     * Обновление статуса элемента прогона + фиксация попытки (для worker/manual QA).
     */
    updateItem(organizationId: string, itemId: string, body: unknown): Promise<{
        attempts: {
            status: import("@tcac/db").$Enums.ExecutionItemStatus;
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
        status: import("@tcac/db").$Enums.ExecutionItemStatus;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        testRunId: string;
        manualCaseId: string | null;
        automatedTestId: string | null;
    }>;
    /**
     * Отмена прогона (если ещё не терминальный).
     */
    cancel(organizationId: string, runId: string): Promise<{
        name: string;
        testPlanId: string | null;
        status: import("@tcac/db").$Enums.RunStatus;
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
}
export {};
//# sourceMappingURL=runs.service.d.ts.map
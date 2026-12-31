import { z } from 'zod';
import { PrismaClient } from '@tcac/db';
export declare const createPlanSchema: z.ZodObject<{
    name: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    caseIds: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
}, "strip", z.ZodTypeAny, {
    name: string;
    caseIds: string[];
    description?: string | undefined;
}, {
    name: string;
    description?: string | undefined;
    caseIds?: string[] | undefined;
}>;
/**
 * Сервис тест-планов.
 */
export declare class PlansService {
    private readonly prisma;
    constructor(prisma: PrismaClient);
    private assertProject;
    list(organizationId: string, projectId: string): Promise<({
        _count: {
            items: number;
            runs: number;
        };
    } & {
        name: string;
        description: string | null;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        projectId: string;
        currentVersionId: string | null;
    })[]>;
    get(organizationId: string, planId: string): Promise<{
        items: ({
            manualCase: {
                status: import("@tcac/db").$Enums.CaseStatus;
                id: string;
                externalCaseId: string;
                title: string;
                priority: import("@tcac/db").$Enums.Priority;
            } | null;
        } & {
            id: string;
            createdAt: Date;
            orderIndex: number;
            testPlanId: string;
            manualCaseId: string | null;
            automatedTestId: string | null;
        })[];
    } & {
        name: string;
        description: string | null;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        projectId: string;
        currentVersionId: string | null;
    }>;
    create(organizationId: string, projectId: string, body: unknown): Promise<{
        items: {
            id: string;
            createdAt: Date;
            orderIndex: number;
            testPlanId: string;
            manualCaseId: string | null;
            automatedTestId: string | null;
        }[];
    } & {
        name: string;
        description: string | null;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        projectId: string;
        currentVersionId: string | null;
    }>;
    remove(organizationId: string, planId: string): Promise<{
        deleted: boolean;
    }>;
}
//# sourceMappingURL=plans.service.d.ts.map
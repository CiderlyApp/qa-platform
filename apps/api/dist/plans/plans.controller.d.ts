import { PlansService } from './plans.service.js';
import { type AuthUser } from '../common/auth/jwt-auth.guard.js';
/**
 * Контроллер тест-планов.
 */
export declare class PlansController {
    private readonly plans;
    constructor(plans: PlansService);
    list(req: {
        user?: AuthUser;
    }, projectId: string): Promise<({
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
    create(req: {
        user?: AuthUser;
    }, projectId: string, body: unknown): Promise<{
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
    get(req: {
        user?: AuthUser;
    }, planId: string): Promise<{
        items: ({
            manualCase: {
                status: import("@prisma/client").$Enums.CaseStatus;
                id: string;
                externalCaseId: string;
                title: string;
                priority: import("@prisma/client").$Enums.Priority;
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
    remove(req: {
        user?: AuthUser;
    }, planId: string): Promise<{
        deleted: boolean;
    }>;
}
//# sourceMappingURL=plans.controller.d.ts.map
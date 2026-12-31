import { CasesService, createCaseSchema, updateCaseSchema } from './cases.service.js';
import { type AuthUser } from '../common/auth/jwt-auth.guard.js';
/**
 * Контроллер тест-кейсов.
 */
export declare class CasesController {
    private readonly cases;
    constructor(cases: CasesService);
    list(req: {
        user?: AuthUser;
    }, projectId: string, search?: string, status?: string, priority?: string, take?: string, skip?: string): Promise<{
        items: ({
            owner: {
                name: string;
                id: string;
                email: string;
            } | null;
        } & {
            description: string | null;
            type: import("@prisma/client").$Enums.CaseType;
            status: import("@prisma/client").$Enums.CaseStatus;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            projectId: string;
            externalCaseId: string;
            title: string;
            priority: import("@prisma/client").$Enums.Priority;
            severity: import("@prisma/client").$Enums.Severity;
            tags: import("@prisma/client/runtime/library").JsonValue;
            preconditions: import("@prisma/client/runtime/library").JsonValue;
            steps: import("@prisma/client/runtime/library").JsonValue;
            expectedResult: string | null;
            links: import("@prisma/client/runtime/library").JsonValue;
            ownerId: string | null;
            sourceFileId: string | null;
            lineStart: number | null;
            lineEnd: number | null;
            startOffset: number | null;
            endOffset: number | null;
            contentHash: string;
            currentVersionId: string | null;
        })[];
        total: number;
    }>;
    create(req: {
        user?: AuthUser;
    }, projectId: string, body: unknown): Promise<{
        description: string | null;
        type: import("@prisma/client").$Enums.CaseType;
        status: import("@prisma/client").$Enums.CaseStatus;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        projectId: string;
        externalCaseId: string;
        title: string;
        priority: import("@prisma/client").$Enums.Priority;
        severity: import("@prisma/client").$Enums.Severity;
        tags: import("@prisma/client/runtime/library").JsonValue;
        preconditions: import("@prisma/client/runtime/library").JsonValue;
        steps: import("@prisma/client/runtime/library").JsonValue;
        expectedResult: string | null;
        links: import("@prisma/client/runtime/library").JsonValue;
        ownerId: string | null;
        sourceFileId: string | null;
        lineStart: number | null;
        lineEnd: number | null;
        startOffset: number | null;
        endOffset: number | null;
        contentHash: string;
        currentVersionId: string | null;
    }>;
    get(req: {
        user?: AuthUser;
    }, caseId: string): Promise<{
        owner: {
            name: string;
            id: string;
            email: string;
        } | null;
        versions: {
            description: string | null;
            type: import("@prisma/client").$Enums.CaseType;
            status: import("@prisma/client").$Enums.CaseStatus;
            id: string;
            createdAt: Date;
            title: string;
            priority: import("@prisma/client").$Enums.Priority;
            severity: import("@prisma/client").$Enums.Severity;
            tags: import("@prisma/client/runtime/library").JsonValue;
            preconditions: import("@prisma/client/runtime/library").JsonValue;
            steps: import("@prisma/client/runtime/library").JsonValue;
            expectedResult: string | null;
            links: import("@prisma/client/runtime/library").JsonValue;
            contentHash: string;
            versionNumber: number;
            caseId: string;
            changeType: string;
            authorId: string | null;
            snapshot: import("@prisma/client/runtime/library").JsonValue;
        }[];
    } & {
        description: string | null;
        type: import("@prisma/client").$Enums.CaseType;
        status: import("@prisma/client").$Enums.CaseStatus;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        projectId: string;
        externalCaseId: string;
        title: string;
        priority: import("@prisma/client").$Enums.Priority;
        severity: import("@prisma/client").$Enums.Severity;
        tags: import("@prisma/client/runtime/library").JsonValue;
        preconditions: import("@prisma/client/runtime/library").JsonValue;
        steps: import("@prisma/client/runtime/library").JsonValue;
        expectedResult: string | null;
        links: import("@prisma/client/runtime/library").JsonValue;
        ownerId: string | null;
        sourceFileId: string | null;
        lineStart: number | null;
        lineEnd: number | null;
        startOffset: number | null;
        endOffset: number | null;
        contentHash: string;
        currentVersionId: string | null;
    }>;
    update(req: {
        user?: AuthUser;
    }, caseId: string, body: unknown): Promise<{
        description: string | null;
        type: import("@prisma/client").$Enums.CaseType;
        status: import("@prisma/client").$Enums.CaseStatus;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        projectId: string;
        externalCaseId: string;
        title: string;
        priority: import("@prisma/client").$Enums.Priority;
        severity: import("@prisma/client").$Enums.Severity;
        tags: import("@prisma/client/runtime/library").JsonValue;
        preconditions: import("@prisma/client/runtime/library").JsonValue;
        steps: import("@prisma/client/runtime/library").JsonValue;
        expectedResult: string | null;
        links: import("@prisma/client/runtime/library").JsonValue;
        ownerId: string | null;
        sourceFileId: string | null;
        lineStart: number | null;
        lineEnd: number | null;
        startOffset: number | null;
        endOffset: number | null;
        contentHash: string;
        currentVersionId: string | null;
    }>;
    archive(req: {
        user?: AuthUser;
    }, caseId: string): Promise<{
        description: string | null;
        type: import("@prisma/client").$Enums.CaseType;
        status: import("@prisma/client").$Enums.CaseStatus;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        projectId: string;
        externalCaseId: string;
        title: string;
        priority: import("@prisma/client").$Enums.Priority;
        severity: import("@prisma/client").$Enums.Severity;
        tags: import("@prisma/client/runtime/library").JsonValue;
        preconditions: import("@prisma/client/runtime/library").JsonValue;
        steps: import("@prisma/client/runtime/library").JsonValue;
        expectedResult: string | null;
        links: import("@prisma/client/runtime/library").JsonValue;
        ownerId: string | null;
        sourceFileId: string | null;
        lineStart: number | null;
        lineEnd: number | null;
        startOffset: number | null;
        endOffset: number | null;
        contentHash: string;
        currentVersionId: string | null;
    }>;
}
export { createCaseSchema, updateCaseSchema };
//# sourceMappingURL=cases.controller.d.ts.map
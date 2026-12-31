import { z } from 'zod';
import { PrismaClient } from '@tcac/db';
export declare const createCaseSchema: z.ZodObject<{
    externalCaseId: z.ZodOptional<z.ZodString>;
    title: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    type: z.ZodDefault<z.ZodEnum<["MANUAL", "AUTOMATED", "HYBRID"]>>;
    status: z.ZodDefault<z.ZodEnum<["DRAFT", "ACTIVE", "DEPRECATED", "ARCHIVED"]>>;
    priority: z.ZodDefault<z.ZodEnum<["LOW", "MEDIUM", "HIGH", "CRITICAL"]>>;
    severity: z.ZodDefault<z.ZodEnum<["TRIVIAL", "MINOR", "NORMAL", "MAJOR", "BLOCKER"]>>;
    tags: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
    preconditions: z.ZodDefault<z.ZodArray<z.ZodUnknown, "many">>;
    steps: z.ZodDefault<z.ZodArray<z.ZodObject<{
        action: z.ZodString;
        expected: z.ZodOptional<z.ZodString>;
        data: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        action: string;
        expected?: string | undefined;
        data?: string | undefined;
    }, {
        action: string;
        expected?: string | undefined;
        data?: string | undefined;
    }>, "many">>;
    expectedResult: z.ZodOptional<z.ZodString>;
    links: z.ZodDefault<z.ZodArray<z.ZodUnknown, "many">>;
}, "strip", z.ZodTypeAny, {
    type: "MANUAL" | "AUTOMATED" | "HYBRID";
    status: "DRAFT" | "ACTIVE" | "DEPRECATED" | "ARCHIVED";
    title: string;
    priority: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
    severity: "TRIVIAL" | "MINOR" | "NORMAL" | "MAJOR" | "BLOCKER";
    tags: string[];
    preconditions: unknown[];
    steps: {
        action: string;
        expected?: string | undefined;
        data?: string | undefined;
    }[];
    links: unknown[];
    description?: string | undefined;
    externalCaseId?: string | undefined;
    expectedResult?: string | undefined;
}, {
    title: string;
    description?: string | undefined;
    type?: "MANUAL" | "AUTOMATED" | "HYBRID" | undefined;
    status?: "DRAFT" | "ACTIVE" | "DEPRECATED" | "ARCHIVED" | undefined;
    externalCaseId?: string | undefined;
    priority?: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL" | undefined;
    severity?: "TRIVIAL" | "MINOR" | "NORMAL" | "MAJOR" | "BLOCKER" | undefined;
    tags?: string[] | undefined;
    preconditions?: unknown[] | undefined;
    steps?: {
        action: string;
        expected?: string | undefined;
        data?: string | undefined;
    }[] | undefined;
    expectedResult?: string | undefined;
    links?: unknown[] | undefined;
}>;
export declare const updateCaseSchema: z.ZodObject<{
    description: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    type: z.ZodOptional<z.ZodDefault<z.ZodEnum<["MANUAL", "AUTOMATED", "HYBRID"]>>>;
    title: z.ZodOptional<z.ZodString>;
    priority: z.ZodOptional<z.ZodDefault<z.ZodEnum<["LOW", "MEDIUM", "HIGH", "CRITICAL"]>>>;
    severity: z.ZodOptional<z.ZodDefault<z.ZodEnum<["TRIVIAL", "MINOR", "NORMAL", "MAJOR", "BLOCKER"]>>>;
    tags: z.ZodOptional<z.ZodDefault<z.ZodArray<z.ZodString, "many">>>;
    preconditions: z.ZodOptional<z.ZodDefault<z.ZodArray<z.ZodUnknown, "many">>>;
    steps: z.ZodOptional<z.ZodDefault<z.ZodArray<z.ZodObject<{
        action: z.ZodString;
        expected: z.ZodOptional<z.ZodString>;
        data: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        action: string;
        expected?: string | undefined;
        data?: string | undefined;
    }, {
        action: string;
        expected?: string | undefined;
        data?: string | undefined;
    }>, "many">>>;
    expectedResult: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    links: z.ZodOptional<z.ZodDefault<z.ZodArray<z.ZodUnknown, "many">>>;
}, "strip", z.ZodTypeAny, {
    description?: string | undefined;
    type?: "MANUAL" | "AUTOMATED" | "HYBRID" | undefined;
    title?: string | undefined;
    priority?: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL" | undefined;
    severity?: "TRIVIAL" | "MINOR" | "NORMAL" | "MAJOR" | "BLOCKER" | undefined;
    tags?: string[] | undefined;
    preconditions?: unknown[] | undefined;
    steps?: {
        action: string;
        expected?: string | undefined;
        data?: string | undefined;
    }[] | undefined;
    expectedResult?: string | undefined;
    links?: unknown[] | undefined;
}, {
    description?: string | undefined;
    type?: "MANUAL" | "AUTOMATED" | "HYBRID" | undefined;
    title?: string | undefined;
    priority?: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL" | undefined;
    severity?: "TRIVIAL" | "MINOR" | "NORMAL" | "MAJOR" | "BLOCKER" | undefined;
    tags?: string[] | undefined;
    preconditions?: unknown[] | undefined;
    steps?: {
        action: string;
        expected?: string | undefined;
        data?: string | undefined;
    }[] | undefined;
    expectedResult?: string | undefined;
    links?: unknown[] | undefined;
}>;
/**
 * Сервис кейсов поверх доменного @tcac/domain (с версионированием).
 */
export declare class CasesService {
    private readonly prisma;
    private readonly domain;
    constructor(prisma: PrismaClient);
    private assertProject;
    list(organizationId: string, projectId: string, query: {
        search?: string;
        status?: string;
        priority?: string;
        take?: number;
        skip?: number;
    }): Promise<{
        items: ({
            owner: {
                name: string;
                id: string;
                email: string;
            } | null;
        } & {
            description: string | null;
            type: import("@tcac/db").$Enums.CaseType;
            status: import("@tcac/db").$Enums.CaseStatus;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            projectId: string;
            externalCaseId: string;
            title: string;
            priority: import("@tcac/db").$Enums.Priority;
            severity: import("@tcac/db").$Enums.Severity;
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
    get(organizationId: string, caseId: string): Promise<{
        owner: {
            name: string;
            id: string;
            email: string;
        } | null;
        versions: {
            description: string | null;
            type: import("@tcac/db").$Enums.CaseType;
            status: import("@tcac/db").$Enums.CaseStatus;
            id: string;
            createdAt: Date;
            title: string;
            priority: import("@tcac/db").$Enums.Priority;
            severity: import("@tcac/db").$Enums.Severity;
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
        type: import("@tcac/db").$Enums.CaseType;
        status: import("@tcac/db").$Enums.CaseStatus;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        projectId: string;
        externalCaseId: string;
        title: string;
        priority: import("@tcac/db").$Enums.Priority;
        severity: import("@tcac/db").$Enums.Severity;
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
    create(organizationId: string, projectId: string, body: unknown): Promise<{
        description: string | null;
        type: import("@tcac/db").$Enums.CaseType;
        status: import("@tcac/db").$Enums.CaseStatus;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        projectId: string;
        externalCaseId: string;
        title: string;
        priority: import("@tcac/db").$Enums.Priority;
        severity: import("@tcac/db").$Enums.Severity;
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
    update(organizationId: string, caseId: string, body: unknown): Promise<{
        description: string | null;
        type: import("@tcac/db").$Enums.CaseType;
        status: import("@tcac/db").$Enums.CaseStatus;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        projectId: string;
        externalCaseId: string;
        title: string;
        priority: import("@tcac/db").$Enums.Priority;
        severity: import("@tcac/db").$Enums.Severity;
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
    archive(organizationId: string, caseId: string): Promise<{
        description: string | null;
        type: import("@tcac/db").$Enums.CaseType;
        status: import("@tcac/db").$Enums.CaseStatus;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        projectId: string;
        externalCaseId: string;
        title: string;
        priority: import("@tcac/db").$Enums.Priority;
        severity: import("@tcac/db").$Enums.Severity;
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
//# sourceMappingURL=cases.service.d.ts.map
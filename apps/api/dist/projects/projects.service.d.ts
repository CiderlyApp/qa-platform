import { z } from 'zod';
import { PrismaClient } from '@tcac/db';
export declare const createProjectSchema: z.ZodObject<{
    key: z.ZodString;
    name: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    key: string;
    name: string;
    description?: string | undefined;
}, {
    key: string;
    name: string;
    description?: string | undefined;
}>;
export declare const updateProjectSchema: z.ZodObject<{
    key: z.ZodOptional<z.ZodString>;
    name: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodOptional<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    key?: string | undefined;
    name?: string | undefined;
    description?: string | undefined;
}, {
    key?: string | undefined;
    name?: string | undefined;
    description?: string | undefined;
}>;
/**
 * CRUD проектов организации.
 */
export declare class ProjectsService {
    private readonly prisma;
    constructor(prisma: PrismaClient);
    list(organizationId: string): import("@tcac/db").Prisma.PrismaPromise<({
        _count: {
            manualCases: number;
            testRuns: number;
        };
    } & {
        key: string;
        name: string;
        description: string | null;
        id: string;
        organizationId: string;
        createdAt: Date;
        updatedAt: Date;
    })[]>;
    get(organizationId: string, id: string): Promise<{
        repositories: {
            name: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            projectId: string;
            url: string;
            defaultBranch: string;
        }[];
    } & {
        key: string;
        name: string;
        description: string | null;
        id: string;
        organizationId: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
    create(organizationId: string, dto: z.infer<typeof createProjectSchema>): Promise<{
        key: string;
        name: string;
        description: string | null;
        id: string;
        organizationId: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
    update(organizationId: string, id: string, dto: z.infer<typeof updateProjectSchema>): Promise<{
        key: string;
        name: string;
        description: string | null;
        id: string;
        organizationId: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
    remove(organizationId: string, id: string): Promise<{
        deleted: boolean;
    }>;
}
//# sourceMappingURL=projects.service.d.ts.map
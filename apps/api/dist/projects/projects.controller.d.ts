import { ProjectsService } from './projects.service.js';
import { type AuthUser } from '../common/auth/jwt-auth.guard.js';
/**
 * Контроллер проектов.
 */
export declare class ProjectsController {
    private readonly projects;
    constructor(projects: ProjectsService);
    list(req: {
        user?: AuthUser;
    }): import("@prisma/client").Prisma.PrismaPromise<({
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
    create(req: {
        user?: AuthUser;
    }, body: unknown): Promise<{
        key: string;
        name: string;
        description: string | null;
        id: string;
        organizationId: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
    get(req: {
        user?: AuthUser;
    }, id: string): Promise<{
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
    update(req: {
        user?: AuthUser;
    }, id: string, body: unknown): Promise<{
        key: string;
        name: string;
        description: string | null;
        id: string;
        organizationId: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
    remove(req: {
        user?: AuthUser;
    }, id: string): Promise<{
        deleted: boolean;
    }>;
}
//# sourceMappingURL=projects.controller.d.ts.map
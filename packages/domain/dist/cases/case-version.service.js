import { EntityNotFoundError } from '../errors/domain-error.js';
export class CaseVersionService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    /**
     * Создает новую иммутабельную версию кейса с инкрементом versionNumber.
     */
    async createVersion(input) {
        const lastVersion = await this.prisma.caseVersion.findFirst({
            where: { caseId: input.caseId },
            orderBy: { versionNumber: 'desc' },
            select: { versionNumber: true },
        });
        const nextVersionNumber = (lastVersion?.versionNumber ?? 0) + 1;
        const snapshot = {
            title: input.title,
            description: input.description,
            type: input.type,
            status: input.status,
            priority: input.priority,
            severity: input.severity,
            tags: input.tags,
            preconditions: input.preconditions,
            steps: input.steps,
            expectedResult: input.expectedResult,
            links: input.links,
            contentHash: input.contentHash,
        };
        return this.prisma.caseVersion.create({
            data: {
                caseId: input.caseId,
                versionNumber: nextVersionNumber,
                title: input.title,
                description: input.description,
                type: input.type,
                status: input.status,
                priority: input.priority,
                severity: input.severity,
                tags: input.tags ?? [],
                preconditions: input.preconditions ?? [],
                steps: input.steps ?? [],
                expectedResult: input.expectedResult,
                links: input.links ?? [],
                changeType: input.changeType ?? 'updated',
                authorId: input.authorId,
                contentHash: input.contentHash,
                snapshot,
            },
        });
    }
    /**
     * Восстанавливает историческую версию кейса.
     *
     * Инвариант: Восстановление старой версии НЕ удаляет историю,
     * а создает НОВУЮ версию с changeType = "restored".
     */
    async restoreVersion(caseId, targetVersionNumber, authorId) {
        const historical = await this.prisma.caseVersion.findUnique({
            where: {
                caseId_versionNumber: {
                    caseId,
                    versionNumber: targetVersionNumber,
                },
            },
        });
        if (!historical) {
            throw new EntityNotFoundError('CaseVersion', `${caseId}#v${targetVersionNumber}`);
        }
        return this.createVersion({
            caseId,
            title: historical.title,
            description: historical.description,
            type: historical.type,
            status: historical.status,
            priority: historical.priority,
            severity: historical.severity,
            tags: historical.tags,
            preconditions: historical.preconditions,
            steps: historical.steps,
            expectedResult: historical.expectedResult,
            links: historical.links,
            contentHash: historical.contentHash,
            changeType: 'restored',
            authorId,
        });
    }
}
//# sourceMappingURL=case-version.service.js.map
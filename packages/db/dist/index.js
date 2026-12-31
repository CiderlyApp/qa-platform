import { PrismaClient } from '@prisma/client';
export * from '@prisma/client';
let globalPrisma;
/**
 * Создаёт или возвращает существующий синглтон PrismaClient.
 *
 * @returns Инстанс PrismaClient
 */
export function getPrismaClient() {
    if (!globalPrisma) {
        globalPrisma = new PrismaClient({
            log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
        });
    }
    return globalPrisma;
}
//# sourceMappingURL=index.js.map
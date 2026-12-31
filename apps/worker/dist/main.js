import { getPrismaClient } from '@tcac/db';
import { executeRunItem, finalizeRunIfDone } from './runner.js';
const POLL_INTERVAL_MS = Number(process.env.WORKER_POLL_INTERVAL_MS ?? 3000);
const BATCH_SIZE = Number(process.env.WORKER_BATCH_SIZE ?? 5);
/**
 * Один тик polling-цикла:
 * 1. Подхватывает QUEUED прогоны -> RUNNING (startedAt).
 * 2. Исполняет PENDING элементы активных прогонов (spawn команды, артефакты).
 * 3. Завершает прогоны, у которых все элементы готовы.
 */
export async function tick() {
    const prisma = getPrismaClient();
    let processed = 0;
    // 1. Подхватываем прогоны в очереди
    const queued = await prisma.testRun.findMany({
        where: { status: 'QUEUED' },
        orderBy: { createdAt: 'asc' },
        take: BATCH_SIZE,
        select: { id: true },
    });
    for (const run of queued) {
        await prisma.testRun.update({
            where: { id: run.id },
            data: { status: 'RUNNING', startedAt: new Date() },
        });
        console.log(`[Worker] picked up run ${run.id}`);
    }
    // 2. Исполняем элементы активных прогонов
    const running = await prisma.testRun.findMany({
        where: { status: 'RUNNING' },
        select: { id: true },
    });
    const runningIds = running.map((r) => r.id);
    if (runningIds.length > 0) {
        const items = await prisma.runItem.findMany({
            where: { testRunId: { in: runningIds }, status: 'PENDING' },
            orderBy: { createdAt: 'asc' },
            take: BATCH_SIZE,
            select: { id: true, testRunId: true },
        });
        for (const item of items) {
            try {
                const status = await executeRunItem(prisma, item.id);
                console.log(`[Worker] item ${item.id} -> ${status}`);
                processed += 1;
            }
            catch (err) {
                console.error(`[Worker] item ${item.id} execution crashed:`, err);
            }
        }
        // 3. Завершение прогонов
        for (const runId of new Set(items.map((i) => i.testRunId))) {
            await finalizeRunIfDone(prisma, runId);
        }
    }
    return processed;
}
/**
 * Главный цикл worker с graceful shutdown.
 */
async function main() {
    console.log(`[CaseFlow Worker] started, poll interval ${POLL_INTERVAL_MS}ms`);
    let stopping = false;
    process.on('SIGINT', () => {
        console.log('[CaseFlow Worker] SIGINT received, stopping...');
        stopping = true;
    });
    process.on('SIGTERM', () => {
        stopping = true;
    });
    while (!stopping) {
        try {
            await tick();
        }
        catch (err) {
            console.error('[CaseFlow Worker] tick error:', err);
        }
        await new Promise((res) => setTimeout(res, POLL_INTERVAL_MS));
    }
    const prisma = getPrismaClient();
    await prisma.$disconnect();
    console.log('[CaseFlow Worker] stopped');
}
await main();
//# sourceMappingURL=main.js.map
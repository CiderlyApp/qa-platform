import type { PrismaClient } from '@tcac/db';
export interface ExecResult {
    exitCode: number;
    stdout: string;
    stderr: string;
    durationMs: number;
    timedOut: boolean;
}
/**
 * Запускает shell-команду с таймаутом, собирает stdout/stderr.
 */
export declare function execCommand(command: string, cwd: string, timeoutMs?: number): Promise<ExecResult>;
/**
 * Исполняет один RunItem: RUNNING -> команда -> PASSED/FAILED/ERROR + артефакты.
 * Команда берётся из snapshot прогона ({ command }) либо из ENV WORKER_DEFAULT_COMMAND.
 */
export declare function executeRunItem(prisma: PrismaClient, itemId: string): Promise<'PASSED' | 'FAILED' | 'ERROR'>;
/**
 * Пересчитывает итоговый статус прогона по его элементам.
 */
export declare function finalizeRunIfDone(prisma: PrismaClient, runId: string): Promise<void>;
//# sourceMappingURL=runner.d.ts.map
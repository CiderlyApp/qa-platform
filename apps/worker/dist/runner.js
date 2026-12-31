import { spawn } from 'node:child_process';
import { createHash, randomUUID } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
/**
 * Запускает shell-команду с таймаутом, собирает stdout/stderr.
 */
export function execCommand(command, cwd, timeoutMs = 120_000) {
    return new Promise((resolve) => {
        const startedAt = Date.now();
        const child = spawn(command, { shell: true, cwd, env: process.env });
        let stdout = '';
        let stderr = '';
        let timedOut = false;
        const timer = setTimeout(() => {
            timedOut = true;
            child.kill('SIGKILL');
        }, timeoutMs);
        child.stdout.on('data', (chunk) => {
            stdout += chunk.toString('utf8');
        });
        child.stderr.on('data', (chunk) => {
            stderr += chunk.toString('utf8');
        });
        child.on('close', (code) => {
            clearTimeout(timer);
            resolve({
                exitCode: code ?? 1,
                stdout: stdout.slice(0, 100_000),
                stderr: stderr.slice(0, 100_000),
                durationMs: Date.now() - startedAt,
                timedOut,
            });
        });
        child.on('error', (err) => {
            clearTimeout(timer);
            resolve({
                exitCode: 1,
                stdout,
                stderr: `${stderr}\nspawn error: ${err.message}`,
                durationMs: Date.now() - startedAt,
                timedOut: false,
            });
        });
    });
}
const ARTIFACTS_DIR = process.env.ARTIFACTS_DIR ?? path.resolve(process.cwd(), '.artifacts');
/**
 * Сохраняет вывод команды как артефакты на диск + записи в таблицу artifacts.
 */
async function saveArtifact(prisma, params) {
    const storageKey = `${params.testRunId}/${randomUUID()}-${params.name}`;
    const filePath = path.join(ARTIFACTS_DIR, storageKey);
    await mkdir(path.dirname(filePath), { recursive: true });
    await writeFile(filePath, params.content, 'utf8');
    await prisma.artifact.create({
        data: {
            projectId: params.projectId,
            testRunId: params.testRunId,
            runAttemptId: params.runAttemptId,
            name: params.name,
            type: params.type,
            storageKey,
            mimeType: 'text/plain',
            sizeBytes: BigInt(Buffer.byteLength(params.content, 'utf8')),
            checksumSha256: createHash('sha256').update(params.content).digest('hex'),
        },
    });
}
/**
 * Исполняет один RunItem: RUNNING -> команда -> PASSED/FAILED/ERROR + артефакты.
 * Команда берётся из snapshot прогона ({ command }) либо из ENV WORKER_DEFAULT_COMMAND.
 */
export async function executeRunItem(prisma, itemId) {
    const item = await prisma.runItem.findUniqueOrThrow({
        where: { id: itemId },
        include: {
            testRun: { select: { id: true, projectId: true, snapshot: true } },
            manualCase: { select: { title: true, externalCaseId: true } },
        },
    });
    const snapshot = (item.testRun.snapshot ?? {});
    const command = snapshot.command ?? process.env.WORKER_DEFAULT_COMMAND ?? 'echo "no command configured" && exit 1';
    const cwd = process.env.WORKER_CWD ?? process.cwd();
    await prisma.runItem.update({ where: { id: itemId }, data: { status: 'RUNNING' } });
    const lastAttempt = await prisma.runAttempt.findFirst({
        where: { runItemId: itemId },
        orderBy: { attemptNumber: 'desc' },
    });
    const attempt = await prisma.runAttempt.create({
        data: {
            runItemId: itemId,
            attemptNumber: (lastAttempt?.attemptNumber ?? 0) + 1,
            status: 'RUNNING',
        },
    });
    try {
        const result = await execCommand(command, cwd);
        const status = result.timedOut ? 'ERROR' : result.exitCode === 0 ? 'PASSED' : 'FAILED';
        await prisma.runAttempt.update({
            where: { id: attempt.id },
            data: {
                status,
                durationMs: result.durationMs,
                errorMessage: status === 'PASSED'
                    ? null
                    : result.timedOut
                        ? 'Execution timed out'
                        : `Exit code ${result.exitCode}`,
            },
        });
        await prisma.runItem.update({ where: { id: itemId }, data: { status } });
        const label = item.manualCase?.externalCaseId ?? itemId;
        await saveArtifact(prisma, {
            projectId: item.testRun.projectId,
            testRunId: item.testRun.id,
            runAttemptId: attempt.id,
            name: `${label}.stdout.log`,
            type: 'STDOUT',
            content: `$ ${command}\n${result.stdout}`,
        });
        if (result.stderr.trim().length > 0) {
            await saveArtifact(prisma, {
                projectId: item.testRun.projectId,
                testRunId: item.testRun.id,
                runAttemptId: attempt.id,
                name: `${label}.stderr.log`,
                type: 'STDERR',
                content: result.stderr,
            });
        }
        return status;
    }
    catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        await prisma.runAttempt.update({
            where: { id: attempt.id },
            data: { status: 'ERROR', errorMessage: message },
        });
        await prisma.runItem.update({ where: { id: itemId }, data: { status: 'ERROR' } });
        return 'ERROR';
    }
}
/**
 * Пересчитывает итоговый статус прогона по его элементам.
 */
export async function finalizeRunIfDone(prisma, runId) {
    const run = await prisma.testRun.findUnique({ where: { id: runId } });
    if (!run || run.status !== 'RUNNING')
        return;
    const items = await prisma.runItem.findMany({ where: { testRunId: runId } });
    if (items.length === 0)
        return;
    const unfinished = items.filter((i) => i.status === 'PENDING' || i.status === 'RUNNING');
    if (unfinished.length > 0)
        return;
    const failed = items.some((i) => ['FAILED', 'ERROR', 'TIMEOUT'].includes(i.status));
    await prisma.testRun.update({
        where: { id: runId },
        data: {
            status: failed ? 'FAILED' : 'COMPLETED',
            completedAt: new Date(),
        },
    });
    console.log(`[Worker] run ${runId} finalized as ${failed ? 'FAILED' : 'COMPLETED'}`);
}
//# sourceMappingURL=runner.js.map
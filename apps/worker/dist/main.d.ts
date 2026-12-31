/**
 * Один тик polling-цикла:
 * 1. Подхватывает QUEUED прогоны -> RUNNING (startedAt).
 * 2. Исполняет PENDING элементы активных прогонов (spawn команды, артефакты).
 * 3. Завершает прогоны, у которых все элементы готовы.
 */
export declare function tick(): Promise<number>;
//# sourceMappingURL=main.d.ts.map
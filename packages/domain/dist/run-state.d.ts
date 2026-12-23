import type { RunStatus } from '@tcac/contracts';
/**
 * Валидирует допустимость перехода жизненного цикла TestRun.
 *
 * @param current Текущий статус
 * @param next Целевой статус
 * @returns true, если переход валиден
 */
export declare function isValidRunTransition(current: RunStatus, next: RunStatus): boolean;
//# sourceMappingURL=run-state.d.ts.map
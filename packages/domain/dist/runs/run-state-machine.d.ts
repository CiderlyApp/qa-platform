import type { RunStatus } from '@tcac/contracts';
export declare class RunStateMachine {
    /**
     * Проверяет, допустим ли переход из текущего состояния в целевое.
     *
     * @param current Текущий статус
     * @param next Желаемый статус
     * @returns true, если переход разрешён
     */
    static canTransition(current: RunStatus, next: RunStatus): boolean;
    /**
     * Выполняет переход в следующее состояние.
     * Если переход недопустим — выбрасывает InvalidStateTransitionError.
     *
     * @param current Текущий статус
     * @param next Целевой статус
     * @throws InvalidStateTransitionError
     * @returns Целевой статус при успехе
     */
    static transition(current: RunStatus, next: RunStatus): RunStatus;
    /**
     * Проверяет, является ли статус терминальным (завершённым).
     */
    static isTerminal(status: RunStatus): boolean;
}
//# sourceMappingURL=run-state-machine.d.ts.map
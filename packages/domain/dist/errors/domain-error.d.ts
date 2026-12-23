/**
 * Базовый класс для всех ошибок доменного слоя TCAC.
 */
export declare abstract class DomainError extends Error {
    readonly details: Record<string, unknown>;
    abstract readonly code: string;
    constructor(message: string, details?: Record<string, unknown>);
}
/**
 * Ошибка недопустимого перехода в конечном автомате.
 */
export declare class InvalidStateTransitionError extends DomainError {
    readonly code = "INVALID_STATE_TRANSITION";
    constructor(from: string, to: string, entity?: string);
}
/**
 * Ошибка нарушения уникальности сущности (например, дубликат externalCaseId).
 */
export declare class EntityConflictError extends DomainError {
    readonly code = "ENTITY_CONFLICT";
    constructor(message: string, details?: Record<string, unknown>);
}
/**
 * Ошибка обращения к несуществующей сущности.
 */
export declare class EntityNotFoundError extends DomainError {
    readonly code = "ENTITY_NOT_FOUND";
    constructor(entity: string, id: string);
}
/**
 * Ошибка попытки невалидной модификации (например, редактирование архивного кейса).
 */
export declare class InvariantViolationError extends DomainError {
    readonly code = "INVARIANT_VIOLATION";
    constructor(message: string, details?: Record<string, unknown>);
}
//# sourceMappingURL=domain-error.d.ts.map
/**
 * Базовый класс для всех ошибок доменного слоя TCAC.
 */
export class DomainError extends Error {
    details;
    constructor(message, details = {}) {
        super(message);
        this.details = details;
        this.name = this.constructor.name;
        Object.setPrototypeOf(this, new.target.prototype);
    }
}
/**
 * Ошибка недопустимого перехода в конечном автомате.
 */
export class InvalidStateTransitionError extends DomainError {
    code = 'INVALID_STATE_TRANSITION';
    constructor(from, to, entity = 'TestRun') {
        super(`Cannot transition ${entity} from state '${from}' to '${to}'. Transition is not permitted by domain rules.`, { from, to, entity });
    }
}
/**
 * Ошибка нарушения уникальности сущности (например, дубликат externalCaseId).
 */
export class EntityConflictError extends DomainError {
    code = 'ENTITY_CONFLICT';
    constructor(message, details = {}) {
        super(message, details);
    }
}
/**
 * Ошибка обращения к несуществующей сущности.
 */
export class EntityNotFoundError extends DomainError {
    code = 'ENTITY_NOT_FOUND';
    constructor(entity, id) {
        super(`${entity} with identifier '${id}' was not found.`, { entity, id });
    }
}
/**
 * Ошибка попытки невалидной модификации (например, редактирование архивного кейса).
 */
export class InvariantViolationError extends DomainError {
    code = 'INVARIANT_VIOLATION';
    constructor(message, details = {}) {
        super(message, details);
    }
}
//# sourceMappingURL=domain-error.js.map
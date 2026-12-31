/**
 * Ошибка валидации структуры Case-as-Code.
 */
export class CaseValidationError extends Error {
    errors;
    rawInput;
    constructor(message, errors, rawInput) {
        super(message);
        this.errors = errors;
        this.rawInput = rawInput;
        this.name = 'CaseValidationError';
        Object.setPrototypeOf(this, new.target.prototype);
    }
}
//# sourceMappingURL=validation-error.js.map
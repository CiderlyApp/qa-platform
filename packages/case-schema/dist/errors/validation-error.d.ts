export interface FieldValidationError {
    path: string;
    message: string;
    code: string;
}
/**
 * Ошибка валидации структуры Case-as-Code.
 */
export declare class CaseValidationError extends Error {
    readonly errors: FieldValidationError[];
    readonly rawInput?: unknown | undefined;
    constructor(message: string, errors: FieldValidationError[], rawInput?: unknown | undefined);
}
//# sourceMappingURL=validation-error.d.ts.map
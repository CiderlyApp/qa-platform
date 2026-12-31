/**
 * Проверяет принадлежность UUID-строки (для разделения реальных id и внешних ключей вроде AUTH-001).
 */
export declare function isUuid(value: string): boolean;
/**
 * Детерминированный sha256-хэш содержимого кейса (используется для версионирования).
 */
export declare function computeContentHash(payload: unknown): string;
/**
 * Генерирует uuid для внешних идентификаторов, если клиент их не прислал.
 */
export declare function newId(): string;
//# sourceMappingURL=util.d.ts.map
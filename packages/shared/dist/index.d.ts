/**
 * Вычисляет SHA-256 хеш строки для проверки целостности и оптимистичной блокировки.
 *
 * @param content Исходный текст или блок комментария
 * @returns Хеш в формате hex
 */
export declare function calculateContentHash(content: string): string;
/**
 * Маркеры комментариев Case-as-Code.
 */
export declare const CASE_MARKERS: {
    readonly BEGIN: "// QA:CASE:BEGIN";
    readonly END: "// QA:CASE:END";
};
//# sourceMappingURL=index.d.ts.map
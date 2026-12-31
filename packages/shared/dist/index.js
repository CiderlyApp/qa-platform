import { createHash } from 'node:crypto';
/**
 * Вычисляет SHA-256 хеш строки для проверки целостности и оптимистичной блокировки.
 *
 * @param content Исходный текст или блок комментария
 * @returns Хеш в формате hex
 */
export function calculateContentHash(content) {
    return createHash('sha256').update(content, 'utf8').digest('hex');
}
/**
 * Маркеры комментариев Case-as-Code.
 */
export const CASE_MARKERS = {
    BEGIN: '// QA:CASE:BEGIN',
    END: '// QA:CASE:END',
};
//# sourceMappingURL=index.js.map
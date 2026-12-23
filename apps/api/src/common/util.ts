import { createHash, randomUUID } from 'node:crypto';

/**
 * Проверяет принадлежность UUID-строки (для разделения реальных id и внешних ключей вроде AUTH-001).
 */
export function isUuid(value: string): boolean {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value);
}

/**
 * Детерминированный sha256-хэш содержимого кейса (используется для версионирования).
 */
export function computeContentHash(payload: unknown): string {
  return createHash('sha256').update(JSON.stringify(payload)).digest('hex');
}

/**
 * Генерирует uuid для внешних идентификаторов, если клиент их не прислал.
 */
export function newId(): string {
  return randomUUID();
}

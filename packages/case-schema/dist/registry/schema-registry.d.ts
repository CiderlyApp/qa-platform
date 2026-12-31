import { type CaseDefinitionV1 } from '../v1/case-definition.schema.js';
export type SupportedSchemaVersion = 'qa-case/v1';
export declare class SchemaRegistry {
    private static readonly SUPPORTED_SCHEMAS;
    /**
     * Проверяет, поддерживается ли указанная версия схемы.
     */
    static isSupported(version: string): version is SupportedSchemaVersion;
    /**
     * Парсит и валидирует неизвестный JSON-объект в типизированный CaseDefinition.
     *
     * @param raw Данные после разбора JSON
     * @throws CaseValidationError с подробным списком нарушенных полей
     */
    static validate(raw: unknown): CaseDefinitionV1;
}
//# sourceMappingURL=schema-registry.d.ts.map
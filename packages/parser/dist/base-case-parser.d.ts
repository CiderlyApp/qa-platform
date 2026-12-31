import type { CaseParser, ParsedCase, SourceFileContent } from './types.js';
/**
 * Базовый парсер маркеров QA:CASE:BEGIN ... QA:CASE:END.
 * Поддерживает синтаксис однострочных комментариев (//).
 */
export declare class BaseCaseParser implements CaseParser {
    protected readonly supportedExtensions: Set<string>;
    canParse(filePath: string): boolean;
    parse(source: SourceFileContent): ParsedCase[];
    private validateJsonBlock;
}
//# sourceMappingURL=base-case-parser.d.ts.map
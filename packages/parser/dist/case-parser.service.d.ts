import type { CaseParser, ParsedCase, SourceFileContent } from './types.js';
/**
 * Единый сервис парсинга файлов для всех поддерживаемых языков платформы TCAC.
 */
export declare class CaseParserService implements CaseParser {
    private readonly defaultParser;
    canParse(filePath: string): boolean;
    parse(source: SourceFileContent): ParsedCase[];
}
//# sourceMappingURL=case-parser.service.d.ts.map
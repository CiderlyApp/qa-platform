import { BaseCaseParser } from './base-case-parser.js';
/**
 * Единый сервис парсинга файлов для всех поддерживаемых языков платформы TCAC.
 */
export class CaseParserService {
    defaultParser = new BaseCaseParser();
    canParse(filePath) {
        return this.defaultParser.canParse(filePath);
    }
    parse(source) {
        if (!this.canParse(source.filePath)) {
            return [];
        }
        return this.defaultParser.parse(source);
    }
}
//# sourceMappingURL=case-parser.service.js.map
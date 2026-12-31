import { SchemaRegistry, CaseValidationError } from '@tcac/case-schema';
import { LineCounter } from './line-counter.js';
/**
 * Базовый парсер маркеров QA:CASE:BEGIN ... QA:CASE:END.
 * Поддерживает синтаксис однострочных комментариев (//).
 */
export class BaseCaseParser {
    supportedExtensions = new Set(['.ts', '.tsx', '.js', '.jsx', '.dart']);
    canParse(filePath) {
        const ext = filePath.slice(filePath.lastIndexOf('.')).toLowerCase();
        return this.supportedExtensions.has(ext);
    }
    parse(source) {
        const rawContent = source.content;
        const lineCounter = new LineCounter(rawContent);
        const results = [];
        // Регулярное выражение для поиска всего блока комментария от QA:CASE:BEGIN до QA:CASE:END
        // Флаги: g (global), s (dotAll: точка захватывает переносы строк)
        const blockRegex = /\/\/\s*QA:CASE:BEGIN[\r\n]+([\s\S]*?)[\r\n]+\/\/\s*QA:CASE:END/g;
        let match;
        while ((match = blockRegex.exec(rawContent)) !== null) {
            const startOffset = match.index;
            const endOffset = startOffset + match[0].length;
            const rawBlock = match[0];
            const innerCommentLines = match[1] ?? '';
            const lineStart = lineCounter.getLineNumber(startOffset);
            const lineEnd = lineCounter.getLineNumber(endOffset);
            // 1. Очищаем префиксы комментариев '//' из каждой строки
            const cleanedJsonLines = [];
            const lines = innerCommentLines.split(/\r?\n/);
            for (const line of lines) {
                // Убираем leading пробелы, затем '//' и опциональный один пробел после него
                const cleaned = line.replace(/^\s*\/\/\s?/, '');
                cleanedJsonLines.push(cleaned);
            }
            const rawJson = cleanedJsonLines.join('\n').trim();
            // 2. Парсим JSON и валидируем по схеме
            const parseResult = this.validateJsonBlock(rawJson);
            results.push({
                status: parseResult.status,
                caseDefinition: parseResult.caseDefinition,
                externalCaseId: parseResult.externalCaseId,
                rawBlock,
                rawJson,
                startOffset,
                endOffset,
                lineStart,
                lineEnd,
                errors: parseResult.errors,
            });
        }
        return results;
    }
    validateJsonBlock(rawJson) {
        let parsedObject;
        try {
            parsedObject = JSON.parse(rawJson);
        }
        catch (err) {
            const syntaxError = err instanceof Error ? err.message : 'Unknown JSON syntax error';
            return {
                status: 'invalid',
                errors: [`JSON syntax error: ${syntaxError}`],
            };
        }
        let candidateId;
        if (typeof parsedObject === 'object' && parsedObject !== null && 'id' in parsedObject) {
            candidateId = String(parsedObject.id);
        }
        try {
            const validCase = SchemaRegistry.validate(parsedObject);
            return {
                status: 'valid',
                caseDefinition: validCase,
                externalCaseId: validCase.id,
                errors: [],
            };
        }
        catch (err) {
            if (err instanceof CaseValidationError) {
                return {
                    status: 'invalid',
                    externalCaseId: candidateId,
                    errors: err.errors.map((e) => `${e.path}: ${e.message}`),
                };
            }
            return {
                status: 'invalid',
                externalCaseId: candidateId,
                errors: [err.message],
            };
        }
    }
}
//# sourceMappingURL=base-case-parser.js.map
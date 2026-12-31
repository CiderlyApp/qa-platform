import type { DiscoveredTest, TestFramework } from '../types.js';
import type { ParsedCase } from '@tcac/parser';
interface AstDiscoveryOptions {
    framework: TestFramework;
    testFunctionNames: Set<string>;
    suiteFunctionNames: Set<string>;
}
/**
 * Универсальный TypeScript AST-анализатор для тестовых файлов (Jest, Vitest, Playwright).
 */
export declare class TsAstWalker {
    static walk(filePath: string, content: string, options: AstDiscoveryOptions, parsedCases?: ParsedCase[]): DiscoveredTest[];
    private static extractCallExpressionName;
    private static extractStringArgument;
    /**
     * Определяет связь теста с блоком QA:CASE.
     * Кейс считается привязанным, если:
     * 1. QA:CASE находится непосредственно перед тестом (на строках testLineStart - 1 или - 2).
     * 2. Либо в кейсе явно прописан linkedAutoTest.name, совпадающий с именем теста.
     */
    private static findLinkedCase;
}
export {};
//# sourceMappingURL=ts-ast-walker.d.ts.map
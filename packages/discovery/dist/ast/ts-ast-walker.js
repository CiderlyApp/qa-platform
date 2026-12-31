import ts from 'typescript';
/**
 * Универсальный TypeScript AST-анализатор для тестовых файлов (Jest, Vitest, Playwright).
 */
export class TsAstWalker {
    static walk(filePath, content, options, parsedCases = []) {
        const sourceFile = ts.createSourceFile(filePath, content, ts.ScriptTarget.Latest, true, // setParentNodes
        filePath.endsWith('.tsx') || filePath.endsWith('.jsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
        const discovered = [];
        const suiteStack = [];
        const extractTags = (text) => {
            const tagRegex = /@([a-zA-Z0-9_-]+)/g;
            const tags = [];
            let match;
            while ((match = tagRegex.exec(text)) !== null) {
                if (match[1])
                    tags.push(match[1]);
            }
            return tags;
        };
        const visit = (node) => {
            if (ts.isCallExpression(node)) {
                const callName = this.extractCallExpressionName(node.expression);
                // 1. Проверяем контейнерные блоки (describe / suite)
                if (callName && options.suiteFunctionNames.has(callName)) {
                    const suiteTitle = this.extractStringArgument(node.arguments[0]);
                    if (suiteTitle) {
                        suiteStack.push(suiteTitle);
                        ts.forEachChild(node, visit);
                        suiteStack.pop();
                        return;
                    }
                }
                // 2. Проверяем тестовые блоки (test / it)
                if (callName && options.testFunctionNames.has(callName)) {
                    const testName = this.extractStringArgument(node.arguments[0]);
                    if (testName) {
                        const startPos = node.getStart(sourceFile);
                        const endPos = node.getEnd();
                        const lineStart = sourceFile.getLineAndCharacterOfPosition(startPos).line + 1;
                        const lineEnd = sourceFile.getLineAndCharacterOfPosition(endPos).line + 1;
                        const fullName = suiteStack.length > 0 ? `${suiteStack.join(' > ')} > ${testName}` : testName;
                        // Извлекаем теги из имени и полного имени
                        const tags = Array.from(new Set([...extractTags(testName), ...extractTags(fullName)]));
                        // Проверяем, есть ли Playwright options { tag: [...] }
                        if (node.arguments.length >= 2 && ts.isObjectLiteralExpression(node.arguments[1])) {
                            for (const prop of node.arguments[1].properties) {
                                if (ts.isPropertyAssignment(prop) && prop.name.getText(sourceFile) === 'tag') {
                                    if (ts.isArrayLiteralExpression(prop.initializer)) {
                                        for (const elem of prop.initializer.elements) {
                                            if (ts.isStringLiteral(elem)) {
                                                tags.push(elem.text.replace(/^@/, ''));
                                            }
                                        }
                                    }
                                    else if (ts.isStringLiteral(prop.initializer)) {
                                        tags.push(prop.initializer.text.replace(/^@/, ''));
                                    }
                                }
                            }
                        }
                        // Связывание с QA:CASE
                        const linkedCaseId = this.findLinkedCase(lineStart, testName, parsedCases);
                        discovered.push({
                            framework: options.framework,
                            filePath,
                            name: testName,
                            fullName,
                            lineStart,
                            lineEnd,
                            tags: Array.from(new Set(tags)),
                            linkedCaseId,
                        });
                    }
                }
            }
            ts.forEachChild(node, visit);
        };
        visit(sourceFile);
        return discovered;
    }
    static extractCallExpressionName(expr) {
        if (ts.isIdentifier(expr)) {
            return expr.text;
        }
        // test.skip, test.only, it.each
        if (ts.isPropertyAccessExpression(expr)) {
            const base = this.extractCallExpressionName(expr.expression);
            if (base)
                return base;
        }
        return null;
    }
    static extractStringArgument(arg) {
        if (!arg)
            return null;
        if (ts.isStringLiteral(arg) || ts.isNoSubstitutionTemplateLiteral(arg)) {
            return arg.text;
        }
        return null;
    }
    /**
     * Определяет связь теста с блоком QA:CASE.
     * Кейс считается привязанным, если:
     * 1. QA:CASE находится непосредственно перед тестом (на строках testLineStart - 1 или - 2).
     * 2. Либо в кейсе явно прописан linkedAutoTest.name, совпадающий с именем теста.
     */
    static findLinkedCase(testLineStart, testName, parsedCases) {
        // Приоритет 1: прямое предшествие в строках
        const directlyAbove = parsedCases.find((c) => testLineStart - c.lineEnd >= 1 && testLineStart - c.lineEnd <= 3);
        if (directlyAbove?.externalCaseId) {
            return directlyAbove.externalCaseId;
        }
        // Приоритет 2: совпадение по имени в метаданных кейса
        const explicitLink = parsedCases.find((c) => c.caseDefinition?.linkedAutoTest?.name === testName);
        return explicitLink?.externalCaseId;
    }
}
//# sourceMappingURL=ts-ast-walker.js.map
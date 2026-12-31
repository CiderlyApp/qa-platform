import { TsAstWalker } from '../ast/ts-ast-walker.js';
export class VitestDiscoveryAdapter {
    framework = 'vitest';
    canHandle(filePath) {
        return ((filePath.includes('.spec.') || filePath.includes('.test.')) &&
            (filePath.endsWith('.ts') || filePath.endsWith('.js') || filePath.endsWith('.tsx') || filePath.endsWith('.jsx')) &&
            !filePath.includes('playwright'));
    }
    discover(source, parsedCases) {
        return TsAstWalker.walk(source.filePath, source.content, {
            framework: 'vitest',
            testFunctionNames: new Set(['test', 'it']),
            suiteFunctionNames: new Set(['describe', 'suite']),
        }, parsedCases);
    }
}
//# sourceMappingURL=vitest-discovery.adapter.js.map
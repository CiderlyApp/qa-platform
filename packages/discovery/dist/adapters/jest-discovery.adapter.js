import { TsAstWalker } from '../ast/ts-ast-walker.js';
export class JestDiscoveryAdapter {
    framework = 'jest';
    canHandle(filePath) {
        return ((filePath.includes('.spec.') || filePath.includes('.test.')) &&
            (filePath.endsWith('.ts') || filePath.endsWith('.js')));
    }
    discover(source, parsedCases) {
        return TsAstWalker.walk(source.filePath, source.content, {
            framework: 'jest',
            testFunctionNames: new Set(['test', 'it']),
            suiteFunctionNames: new Set(['describe']),
        }, parsedCases);
    }
}
//# sourceMappingURL=jest-discovery.adapter.js.map
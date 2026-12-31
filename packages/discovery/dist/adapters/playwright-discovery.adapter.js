import { TsAstWalker } from '../ast/ts-ast-walker.js';
export class PlaywrightDiscoveryAdapter {
    framework = 'playwright';
    canHandle(filePath) {
        return ((filePath.includes('.spec.') || filePath.includes('.test.')) &&
            (filePath.endsWith('.ts') || filePath.endsWith('.js')));
    }
    discover(source, parsedCases) {
        return TsAstWalker.walk(source.filePath, source.content, {
            framework: 'playwright',
            testFunctionNames: new Set(['test']),
            suiteFunctionNames: new Set(['describe']),
        }, parsedCases);
    }
}
//# sourceMappingURL=playwright-discovery.adapter.js.map
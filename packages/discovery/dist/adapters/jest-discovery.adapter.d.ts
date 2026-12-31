import type { DiscoveredTest, SourceFileContent, TestDiscoveryAdapter } from '../types.js';
import type { ParsedCase } from '@tcac/parser';
export declare class JestDiscoveryAdapter implements TestDiscoveryAdapter {
    readonly framework = "jest";
    canHandle(filePath: string): boolean;
    discover(source: SourceFileContent, parsedCases?: ParsedCase[]): DiscoveredTest[];
}
//# sourceMappingURL=jest-discovery.adapter.d.ts.map
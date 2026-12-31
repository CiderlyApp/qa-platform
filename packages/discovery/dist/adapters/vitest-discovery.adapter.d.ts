import type { DiscoveredTest, SourceFileContent, TestDiscoveryAdapter } from '../types.js';
import type { ParsedCase } from '@tcac/parser';
export declare class VitestDiscoveryAdapter implements TestDiscoveryAdapter {
    readonly framework = "vitest";
    canHandle(filePath: string): boolean;
    discover(source: SourceFileContent, parsedCases?: ParsedCase[]): DiscoveredTest[];
}
//# sourceMappingURL=vitest-discovery.adapter.d.ts.map
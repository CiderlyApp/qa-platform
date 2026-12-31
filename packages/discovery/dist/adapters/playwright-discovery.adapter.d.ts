import type { DiscoveredTest, SourceFileContent, TestDiscoveryAdapter } from '../types.js';
import type { ParsedCase } from '@tcac/parser';
export declare class PlaywrightDiscoveryAdapter implements TestDiscoveryAdapter {
    readonly framework = "playwright";
    canHandle(filePath: string): boolean;
    discover(source: SourceFileContent, parsedCases?: ParsedCase[]): DiscoveredTest[];
}
//# sourceMappingURL=playwright-discovery.adapter.d.ts.map
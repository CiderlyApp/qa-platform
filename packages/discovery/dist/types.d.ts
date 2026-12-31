import type { ParsedCase } from '@tcac/parser';
export type TestFramework = 'vitest' | 'jest' | 'playwright' | 'dart_test';
export interface DiscoveredTest {
    framework: TestFramework;
    filePath: string;
    name: string;
    fullName: string;
    lineStart: number;
    lineEnd: number;
    tags: string[];
    linkedCaseId?: string;
}
export interface SourceFileContent {
    filePath: string;
    content: string;
}
export interface TestDiscoveryAdapter {
    readonly framework: TestFramework;
    canHandle(filePath: string): boolean;
    discover(source: SourceFileContent, parsedCases?: ParsedCase[]): DiscoveredTest[];
}
//# sourceMappingURL=types.d.ts.map
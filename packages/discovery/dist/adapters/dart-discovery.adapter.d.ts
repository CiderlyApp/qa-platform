import type { DiscoveredTest, SourceFileContent, TestDiscoveryAdapter } from '../types.js';
import type { ParsedCase } from '@tcac/parser';
/**
 * Адаптер для обнаружения автотестов в Dart / Flutter (test, testWidgets, group).
 */
export declare class DartDiscoveryAdapter implements TestDiscoveryAdapter {
    readonly framework = "dart_test";
    canHandle(filePath: string): boolean;
    discover(source: SourceFileContent, parsedCases?: ParsedCase[]): DiscoveredTest[];
}
//# sourceMappingURL=dart-discovery.adapter.d.ts.map
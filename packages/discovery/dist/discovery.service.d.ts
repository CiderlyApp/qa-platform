import type { DiscoveredTest, SourceFileContent, TestDiscoveryAdapter } from './types.js';
import type { ParsedCase } from '@tcac/parser';
export declare class TestDiscoveryService {
    private readonly adapters;
    constructor(customAdapters?: TestDiscoveryAdapter[]);
    /**
     * Обнаруживает все автотесты в файле и связывает их с переданными ручными кейсами.
     */
    discoverTests(source: SourceFileContent, parsedCases?: ParsedCase[]): DiscoveredTest[];
}
//# sourceMappingURL=discovery.service.d.ts.map
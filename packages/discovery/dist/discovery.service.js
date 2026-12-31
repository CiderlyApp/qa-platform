import { VitestDiscoveryAdapter } from './adapters/vitest-discovery.adapter.js';
import { PlaywrightDiscoveryAdapter } from './adapters/playwright-discovery.adapter.js';
import { DartDiscoveryAdapter } from './adapters/dart-discovery.adapter.js';
export class TestDiscoveryService {
    adapters;
    constructor(customAdapters) {
        this.adapters = customAdapters ?? [
            new PlaywrightDiscoveryAdapter(),
            new VitestDiscoveryAdapter(),
            new DartDiscoveryAdapter(),
        ];
    }
    /**
     * Обнаруживает все автотесты в файле и связывает их с переданными ручными кейсами.
     */
    discoverTests(source, parsedCases = []) {
        for (const adapter of this.adapters) {
            if (adapter.canHandle(source.filePath)) {
                return adapter.discover(source, parsedCases);
            }
        }
        return [];
    }
}
//# sourceMappingURL=discovery.service.js.map
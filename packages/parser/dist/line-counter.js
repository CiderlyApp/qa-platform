/**
 * Вспомогательный класс для вычисления номеров строк (1-based)
 * по смещению символов с корректной поддержкой LF и CRLF.
 */
export class LineCounter {
    lineStarts = [0];
    constructor(content) {
        for (let i = 0; i < content.length; i++) {
            if (content[i] === '\n') {
                this.lineStarts.push(i + 1);
            }
        }
    }
    /**
     * Возвращает номер строки (1-based) для заданного строкового смещения.
     */
    getLineNumber(offset) {
        let low = 0;
        let high = this.lineStarts.length - 1;
        while (low <= high) {
            const mid = Math.floor((low + high) / 2);
            const start = this.lineStarts[mid];
            if (start <= offset) {
                if (mid === this.lineStarts.length - 1 || this.lineStarts[mid + 1] > offset) {
                    return mid + 1;
                }
                low = mid + 1;
            }
            else {
                high = mid - 1;
            }
        }
        return 1;
    }
}
//# sourceMappingURL=line-counter.js.map
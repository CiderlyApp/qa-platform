/**
 * Вспомогательный класс для вычисления номеров строк (1-based)
 * по смещению символов с корректной поддержкой LF и CRLF.
 */
export declare class LineCounter {
    private readonly lineStarts;
    constructor(content: string);
    /**
     * Возвращает номер строки (1-based) для заданного строкового смещения.
     */
    getLineNumber(offset: number): number;
}
//# sourceMappingURL=line-counter.d.ts.map
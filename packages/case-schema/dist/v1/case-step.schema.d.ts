import { z } from 'zod';
/**
 * Спецификация шага тест-кейса.
 */
export declare const CaseStepSchema: z.ZodObject<{
    action: z.ZodString;
    expected: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    action: string;
    expected?: string | undefined;
}, {
    action: string;
    expected?: string | undefined;
}>;
export type CaseStep = z.infer<typeof CaseStepSchema>;
//# sourceMappingURL=case-step.schema.d.ts.map
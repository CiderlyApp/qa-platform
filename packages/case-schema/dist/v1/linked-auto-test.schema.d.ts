import { z } from 'zod';
/**
 * Спецификация связи ручного кейса с автотестом.
 */
export declare const LinkedAutoTestSchema: z.ZodObject<{
    framework: z.ZodString;
    file: z.ZodString;
    name: z.ZodString;
    fullName: z.ZodOptional<z.ZodString>;
    id: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    framework: string;
    file: string;
    name: string;
    id?: string | undefined;
    fullName?: string | undefined;
}, {
    framework: string;
    file: string;
    name: string;
    id?: string | undefined;
    fullName?: string | undefined;
}>;
export type LinkedAutoTest = z.infer<typeof LinkedAutoTestSchema>;
//# sourceMappingURL=linked-auto-test.schema.d.ts.map
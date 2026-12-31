import { z } from 'zod';
/**
 * Спецификация связи ручного кейса с автотестом.
 */
export const LinkedAutoTestSchema = z.object({
    framework: z.string().min(1, 'Framework is required'),
    file: z.string().min(1, 'Test file path is required'),
    name: z.string().min(1, 'Test name is required'),
    fullName: z.string().optional(),
    id: z.string().optional(),
});
//# sourceMappingURL=linked-auto-test.schema.js.map
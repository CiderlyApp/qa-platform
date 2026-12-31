import { z } from 'zod';
import { CaseStepSchema } from './case-step.schema.js';
import { LinkedAutoTestSchema } from './linked-auto-test.schema.js';
export const CaseTypeEnum = z.enum(['manual', 'automated', 'hybrid']);
export const CaseStatusEnum = z.enum(['draft', 'active', 'deprecated', 'archived']);
export const CasePriorityEnum = z.enum(['low', 'medium', 'high', 'critical']);
export const CaseSeverityEnum = z.enum(['trivial', 'minor', 'normal', 'major', 'blocker']);
/**
 * Основная Zod-схема формата "qa-case/v1".
 */
export const CaseDefinitionV1Schema = z
    .object({
    schema: z.literal('qa-case/v1'),
    id: z
        .string()
        .min(1, 'Case ID cannot be empty')
        .regex(/^[A-Z0-9_-]+$/, 'Case ID must contain only uppercase letters, numbers, underscores, or dashes (e.g. AUTH-001)'),
    title: z.string().min(1, 'Title cannot be empty'),
    description: z.string().optional(),
    type: CaseTypeEnum.default('manual'),
    status: CaseStatusEnum.default('active'),
    priority: CasePriorityEnum.default('medium'),
    severity: CaseSeverityEnum.default('normal'),
    tags: z.array(z.string()).default([]),
    preconditions: z.array(z.string()).default([]),
    steps: z.array(CaseStepSchema).min(1, 'Test case must contain at least one step'),
    expectedResult: z.string().optional(),
    links: z.array(z.string().url('Link must be a valid URL')).default([]),
    owner: z.string().optional(),
    linkedAutoTest: LinkedAutoTestSchema.optional(),
})
    .strict(); // Запрещаем неизвестные поля для предотвращения опечаток
//# sourceMappingURL=case-definition.schema.js.map
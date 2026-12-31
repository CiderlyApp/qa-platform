import { z } from 'zod';
export declare const CaseTypeEnum: z.ZodEnum<["manual", "automated", "hybrid"]>;
export declare const CaseStatusEnum: z.ZodEnum<["draft", "active", "deprecated", "archived"]>;
export declare const CasePriorityEnum: z.ZodEnum<["low", "medium", "high", "critical"]>;
export declare const CaseSeverityEnum: z.ZodEnum<["trivial", "minor", "normal", "major", "blocker"]>;
/**
 * Основная Zod-схема формата "qa-case/v1".
 */
export declare const CaseDefinitionV1Schema: z.ZodObject<{
    schema: z.ZodLiteral<"qa-case/v1">;
    id: z.ZodString;
    title: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    type: z.ZodDefault<z.ZodEnum<["manual", "automated", "hybrid"]>>;
    status: z.ZodDefault<z.ZodEnum<["draft", "active", "deprecated", "archived"]>>;
    priority: z.ZodDefault<z.ZodEnum<["low", "medium", "high", "critical"]>>;
    severity: z.ZodDefault<z.ZodEnum<["trivial", "minor", "normal", "major", "blocker"]>>;
    tags: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
    preconditions: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
    steps: z.ZodArray<z.ZodObject<{
        action: z.ZodString;
        expected: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        action: string;
        expected?: string | undefined;
    }, {
        action: string;
        expected?: string | undefined;
    }>, "many">;
    expectedResult: z.ZodOptional<z.ZodString>;
    links: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
    owner: z.ZodOptional<z.ZodString>;
    linkedAutoTest: z.ZodOptional<z.ZodObject<{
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
    }>>;
}, "strict", z.ZodTypeAny, {
    type: "manual" | "automated" | "hybrid";
    status: "draft" | "active" | "deprecated" | "archived";
    schema: "qa-case/v1";
    id: string;
    title: string;
    priority: "low" | "medium" | "high" | "critical";
    severity: "trivial" | "minor" | "normal" | "major" | "blocker";
    tags: string[];
    preconditions: string[];
    steps: {
        action: string;
        expected?: string | undefined;
    }[];
    links: string[];
    description?: string | undefined;
    expectedResult?: string | undefined;
    owner?: string | undefined;
    linkedAutoTest?: {
        framework: string;
        file: string;
        name: string;
        id?: string | undefined;
        fullName?: string | undefined;
    } | undefined;
}, {
    schema: "qa-case/v1";
    id: string;
    title: string;
    steps: {
        action: string;
        expected?: string | undefined;
    }[];
    type?: "manual" | "automated" | "hybrid" | undefined;
    status?: "draft" | "active" | "deprecated" | "archived" | undefined;
    description?: string | undefined;
    priority?: "low" | "medium" | "high" | "critical" | undefined;
    severity?: "trivial" | "minor" | "normal" | "major" | "blocker" | undefined;
    tags?: string[] | undefined;
    preconditions?: string[] | undefined;
    expectedResult?: string | undefined;
    links?: string[] | undefined;
    owner?: string | undefined;
    linkedAutoTest?: {
        framework: string;
        file: string;
        name: string;
        id?: string | undefined;
        fullName?: string | undefined;
    } | undefined;
}>;
export type CaseDefinitionV1 = z.infer<typeof CaseDefinitionV1Schema>;
//# sourceMappingURL=case-definition.schema.d.ts.map
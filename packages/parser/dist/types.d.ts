import type { CaseDefinitionV1 } from '@tcac/case-schema';
export interface SourceFileContent {
    filePath: string;
    content: string;
}
export type ParseStatus = 'valid' | 'invalid';
export interface ParsedCase {
    status: ParseStatus;
    caseDefinition?: CaseDefinitionV1;
    externalCaseId?: string;
    rawBlock: string;
    rawJson: string;
    startOffset: number;
    endOffset: number;
    lineStart: number;
    lineEnd: number;
    errors: string[];
}
export interface CaseParser {
    canParse(filePath: string): boolean;
    parse(source: SourceFileContent): ParsedCase[];
}
//# sourceMappingURL=types.d.ts.map
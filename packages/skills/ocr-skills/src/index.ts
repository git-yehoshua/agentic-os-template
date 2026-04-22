export const OCR_SKILL_KEY = "ocr-skills" as const;

export interface OcrSkillContractPlaceholder {
  unresolvedDecisionId: "TODO_DECISION_001";
  input: unknown;
  output: unknown;
}

export function describeOcrSkillPlaceholder(): string {
  return "OCR skill contract is pending TODO_DECISION_001 and TODO_DECISION_003.";
}

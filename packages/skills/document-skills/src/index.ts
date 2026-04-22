export const DOCUMENT_SKILL_KEY = "document-skills" as const;

export interface DocumentSkillContractPlaceholder {
  unresolvedDecisionId: "TODO_DECISION_003";
  input: unknown;
  output: unknown;
}

export function describeDocumentSkillPlaceholder(): string {
  return "Document skill contract is pending TODO_DECISION_002 and TODO_DECISION_003.";
}

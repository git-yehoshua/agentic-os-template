export const SESSION_SKILL_KEY = "session-skills" as const;

export interface SessionSkillContractPlaceholder {
  unresolvedDecisionId: "TODO_DECISION_003" | "TODO_DECISION_004";
  input: unknown;
  output: unknown;
}

export function describeSessionSkillPlaceholder(): string {
  return "Session skill contract is pending TODO_DECISION_003 and TODO_DECISION_004.";
}

export const FRONTEND_SKILL_KEY = "frontend-skills" as const;

export interface FrontendSkillContractPlaceholder {
  unresolvedDecisionId: "TODO_DECISION_007";
  input: unknown;
  output: unknown;
}

export function describeFrontendSkillPlaceholder(): string {
  return "Frontend skill contract is pending TODO_DECISION_007.";
}

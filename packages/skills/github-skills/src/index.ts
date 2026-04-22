export const GITHUB_SKILL_KEY = "github-skills" as const;

export interface GithubSkillContractPlaceholder {
  unresolvedDecisionId: "TODO_DECISION_008";
  input: unknown;
  output: unknown;
}

export function describeGithubSkillPlaceholder(): string {
  return "GitHub skill contract is pending TODO_DECISION_008.";
}

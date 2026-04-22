export const FIREBASE_SKILL_KEY = "firebase-skills" as const;

export interface FirebaseSkillContractPlaceholder {
  unresolvedDecisionId: "TODO_DECISION_009";
  input: unknown;
  output: unknown;
}

export function describeFirebaseSkillPlaceholder(): string {
  return "Firebase skill contract is pending TODO_DECISION_009.";
}

export interface DbPlaceholderConfig {
  unresolvedDecisionId: "TODO_DECISION_004";
  connectionString?: string;
}

export function describeDbSetupStatus(): string {
  return "DB schema is intentionally unresolved until TODO_DECISION_004 is approved.";
}

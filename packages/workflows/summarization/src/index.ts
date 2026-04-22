export const SUMMARIZATION_WORKFLOW_KEY = "summarization" as const;

export interface SummarizationWorkflowContractPlaceholder {
  unresolvedDecisionId: "TODO_DECISION_006";
  input: unknown;
  output: unknown;
}

export function describeSummarizationWorkflowPlaceholder(): string {
  return "Summarization workflow contract is pending TODO_DECISION_006.";
}

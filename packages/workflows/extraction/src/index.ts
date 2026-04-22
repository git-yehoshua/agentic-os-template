export const EXTRACTION_WORKFLOW_KEY = "extraction" as const;

export interface ExtractionWorkflowContractPlaceholder {
  unresolvedDecisionId: "TODO_DECISION_006";
  input: unknown;
  output: unknown;
}

export function describeExtractionWorkflowPlaceholder(): string {
  return "Extraction workflow contract is pending TODO_DECISION_006.";
}

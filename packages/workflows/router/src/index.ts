export const ROUTER_WORKFLOW_KEY = "router" as const;

export interface RouterWorkflowContractPlaceholder {
  unresolvedDecisionId: "TODO_DECISION_006";
  input: unknown;
  output: unknown;
}

export function describeRouterWorkflowPlaceholder(): string {
  return "Router workflow contract is pending TODO_DECISION_006.";
}

export const DEPLOY_WORKFLOW_KEY = "deploy" as const;

export interface DeployWorkflowContractPlaceholder {
  unresolvedDecisionId: "TODO_DECISION_006" | "TODO_DECISION_008" | "TODO_DECISION_009";
  input: unknown;
  output: unknown;
}

export function describeDeployWorkflowPlaceholder(): string {
  return "Deploy workflow contract is pending TODO_DECISION_006, TODO_DECISION_008, and TODO_DECISION_009.";
}

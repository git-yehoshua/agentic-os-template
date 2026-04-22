export const TICKET_CREATION_WORKFLOW_KEY = "ticket-creation" as const;

export interface TicketCreationWorkflowContractPlaceholder {
  unresolvedDecisionId: "TODO_DECISION_006";
  input: unknown;
  output: unknown;
}

export function describeTicketCreationWorkflowPlaceholder(): string {
  return "Ticket-creation workflow contract is pending TODO_DECISION_006.";
}

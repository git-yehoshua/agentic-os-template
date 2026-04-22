export interface UiPlaceholderCard {
  title: string;
  body: string;
  unresolvedDecisionId: "TODO_DECISION_007";
}

export function createUiPlaceholderCard(title: string, body: string): UiPlaceholderCard {
  return {
    title,
    body,
    unresolvedDecisionId: "TODO_DECISION_007",
  };
}

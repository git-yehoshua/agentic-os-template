export const PROMPT_PLACEHOLDERS = {
  systemPrompt: "TODO_DECISION_002",
  chatPrompt: "TODO_DECISION_003",
  workflowPrompt: "TODO_DECISION_006",
} as const;

export type PromptPlaceholderKey = keyof typeof PROMPT_PLACEHOLDERS;

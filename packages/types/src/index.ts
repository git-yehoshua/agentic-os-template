export type DecisionStatus = "unresolved" | "resolved";

export type TodoDecisionId =
  | "TODO_DECISION_001"
  | "TODO_DECISION_002"
  | "TODO_DECISION_003"
  | "TODO_DECISION_004"
  | "TODO_DECISION_005"
  | "TODO_DECISION_006"
  | "TODO_DECISION_007"
  | "TODO_DECISION_008"
  | "TODO_DECISION_009"
  | "TODO_DECISION_010"
  | "TODO_DECISION_011"
  | "TODO_DECISION_012";

export type LayerTag = "template-core" | "domain-layer" | "project-layer";

export type TaskCategory =
  | "planning"
  | "architecture"
  | "ui-build"
  | "api-build"
  | "auth"
  | "database-design"
  | "testing"
  | "deployment"
  | "refactor"
  | "migration"
  | "debugging"
  | "content-generation"
  | "docs-maintenance"
  | "game-systems"
  | "automation"
  | "enterprise-workflow-logic"
  | "context-maintenance";

export interface PlaceholderMetadata {
  decisionId: TodoDecisionId;
  note: string;
}

export interface PlaceholderEnvelope<TPayload = unknown> {
  ok: boolean;
  payload: TPayload | null;
  metadata: PlaceholderMetadata;
}

export interface PlaceholderError {
  code: "TODO_DECISION_REQUIRED";
  message: string;
  decisionId: TodoDecisionId;
}

export interface SkillPort {
  skillKey: string;
  execute(input: unknown): Promise<PlaceholderEnvelope>;
}

export interface WorkflowPort {
  workflowKey: string;
  run(input: unknown): Promise<PlaceholderEnvelope>;
}

export interface ContractCheckpoint {
  checkpointKey: string;
  unresolvedDecisionIds: TodoDecisionId[];
}

export interface SkillDefinition {
  name: string;
  description: string;
  triggers: string[];
  required_sections: Array<
    | "Overview"
    | "When to Use"
    | "Process"
    | "Common Rationalizations"
    | "Red Flags"
    | "Verification"
  >;
  verification_requirements: string[];
}

export interface SkillRegistryEntry extends SkillDefinition {
  layer: LayerTag;
}

export interface TaskClassification {
  category: TaskCategory;
  required_skills: string[];
  allowed_layers: LayerTag[];
  decision_dependencies: TodoDecisionId[];
}

export type LifecycleCommandName = "spec" | "plan" | "build" | "test" | "review" | "ship";

export type LifecyclePhase = "DEFINE" | "PLAN" | "BUILD" | "VERIFY" | "REVIEW" | "SHIP";

export interface LifecycleCommandSpec {
  name: LifecycleCommandName;
  phase: LifecyclePhase;
  required_skills: string[];
  required_artifacts: string[];
  gate_phase: LifecycleCommandName;
  required_personas?: string[];
}

export type DecisionGateMode = "advisory" | "hard";

export interface DecisionGateRule {
  phase: LifecycleCommandName;
  mode: DecisionGateMode;
  required_resolved_decisions: TodoDecisionId[];
}

export interface OrchestrationPolicy {
  rule: "command-orchestrates";
  allowed: {
    fan_out_review_personas: Array<"code-reviewer" | "security-auditor" | "test-engineer">;
    lifecycle_sequence: LifecycleCommandName[];
  };
  forbidden: Array<
    "persona-orchestrates-persona" | "skip-decision-gates" | "assumption-based-implementation"
  >;
}

# SKILL_REGISTRY.md

Machine registry: `config/agent-os/skill-registry.json`.
Task-to-skill mapping: `config/agent-os/lifecycle-command-registry.json`.
Deterministic task routes: `config/agent-os/task-routing.json`.

Every major task must map to registered skills before execution.
Validation is enforced by `npm run validate:agent-os`.

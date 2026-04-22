# PHASE_GATE_MATRIX.md

Authoritative machine format: `config/agent-os/phase-gates.json`.
This table is a human-readable mirror.

| Phase  | Gate Mode | Required Resolved IDs                                                                                                                                                                                                              |
| ------ | --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| spec   | advisory  | none                                                                                                                                                                                                                               |
| plan   | advisory  | none                                                                                                                                                                                                                               |
| build  | hard      | TODO_DECISION_001, TODO_DECISION_002, TODO_DECISION_003, TODO_DECISION_004, TODO_DECISION_005, TODO_DECISION_006, TODO_DECISION_007, TODO_DECISION_008, TODO_DECISION_009, TODO_DECISION_010, TODO_DECISION_012                    |
| test   | hard      | TODO_DECISION_003, TODO_DECISION_004, TODO_DECISION_005, TODO_DECISION_006, TODO_DECISION_008, TODO_DECISION_009, TODO_DECISION_010, TODO_DECISION_011, TODO_DECISION_012                                                          |
| review | hard      | TODO_DECISION_003, TODO_DECISION_004, TODO_DECISION_005, TODO_DECISION_006, TODO_DECISION_007, TODO_DECISION_008, TODO_DECISION_009, TODO_DECISION_010, TODO_DECISION_011, TODO_DECISION_012                                       |
| ship   | hard      | TODO_DECISION_001, TODO_DECISION_002, TODO_DECISION_003, TODO_DECISION_004, TODO_DECISION_005, TODO_DECISION_006, TODO_DECISION_007, TODO_DECISION_008, TODO_DECISION_009, TODO_DECISION_010, TODO_DECISION_011, TODO_DECISION_012 |

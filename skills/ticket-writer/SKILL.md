---
name: ticket-writer
description: Draft implementation-ready Markdown tickets from rough ideas, bugs, feature requests, support issues, specs, plans, meeting notes, conversations, or messy existing tickets. Use when the user asks to write a ticket, create an issue, make a ticket, log a bug, write up a task, turn notes into tickets, draft a feature request, structure a support issue, or improve an existing ticket. Produces copyable Markdown only and does not post to external trackers.
triggers:
  - ticket
  - issue
  - bug-report
  - feature-request
  - support-ticket
required_sections:
  - Overview
  - When to Use
  - Process
  - Common Rationalizations
  - Red Flags
  - Verification
verification_requirements:
  - checklist_present
  - ticket_template_present
layer: template-core
---

# ticket-writer

## Overview

Create clear, implementation-ready Markdown tickets without assuming an
external ticket tracker.

The skill turns rough input into structured ticket drafts for engineering
tasks, bug reports, feature requests, and support issues. It preserves missing
information as explicit `TBD - ...` notes or decision IDs instead of inventing
requirements.

## When to Use

- writing a ticket, issue, bug report, feature request, support ticket, or task,
- turning a spec, plan, meeting note, conversation, or document into tickets,
- improving a vague or messy existing ticket,
- splitting notes into multiple distinct tickets.

## Process

1. Read the available source material before drafting.
2. Classify the input:
   - rough idea: extract intent and draft one ticket unless multiple scopes are clear,
   - notes or conversation: extract distinct tickets and keep scopes separate,
   - existing ticket: rewrite for clarity and testability,
   - already-structured request: preserve useful structure and fill gaps.
3. Classify each ticket type:
   - bug report: broken, error, crash, regression, unexpected behavior,
   - engineering task: implement, refactor, migrate, integrate, technical work,
   - feature request: new capability, user need, product behavior,
   - support ticket: customer-facing issue, escalation, account or billing report.
4. Load `references/templates.md` and use the matching Markdown template.
5. Keep the title specific and action-oriented.
6. Make acceptance criteria testable. Prefer concrete Given/When/Then language
   for behavior and checklist items for implementation tasks.
7. Mark unknowns as `TBD - [specific missing information]`.
8. For implementation handoff tickets, include required skills, decision
   dependencies, and verification expectations when relevant.
9. Attach unresolved decision IDs when the ticket depends on template-level
   unknowns, especially `TODO_DECISION_007` for product UX behavior.
10. Output copyable Markdown only. Do not post to Jira, Linear, GitHub Issues,
   or any external tracker.

## Common Rationalizations

- "The assignee can figure out the missing context."
- "A short title is enough because everyone knows what this means."
- "Priority, labels, assignee, or tracker fields can be guessed."
- "The ticket can include tracker integration details even though no integration
  decision exists."

## Red Flags

- Acceptance criteria that say only "it works" or "bug is fixed."
- Multiple unrelated scopes in one ticket.
- Missing reproduction steps for a bug when the input includes enough detail to
  derive them.
- Product, UX, API, data, or integration behavior invented without a resolved
  decision.
- Implementation handoff tickets that omit skills, decision blockers, or
  verification expectations when those are known.
- Any instruction to create or post an external tracker issue without explicit
  approved integration scope.

## Verification

- [ ] Ticket type is identified.
- [ ] The matching template from `references/templates.md` is used.
- [ ] Title is specific, action-oriented, and under 80 characters when practical.
- [ ] Acceptance criteria are testable.
- [ ] Implementation handoff tickets include skills, decision dependencies, and verification expectations when relevant.
- [ ] Unknowns are marked as `TBD - ...` or mapped to decision IDs.
- [ ] No external tracker posting behavior is included.
- [ ] Multi-ticket inputs are split into separate ticket drafts.

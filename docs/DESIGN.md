# DESIGN.md

## Purpose

This document defines product-agnostic UI/UX design principles for projects
created from this template.

It is not a visual theme, brand guide, component library, or product-specific
interaction contract. Concrete UX behavior remains governed by
`TODO_DECISION_007` until a downstream project records approved requirements.

## Design Principle

Design for clear user progress before visual novelty.

Every interface should make the user's current goal, available action, system
state, and recovery path obvious. Visual polish matters because it affects
trust, but decoration must not compete with comprehension, accessibility, or
task completion.

## Authority And Boundaries

- Use this document when creating, reviewing, simplifying, or selecting UI/UX
  patterns.
- Keep concrete product behavior, brand identity, color palettes, typography,
  layout density, and component tokens out of template-core unless explicitly
  approved for a downstream project.
- Do not infer product-specific UX from these principles. Mark missing product
  behavior with `TODO_DECISION_007`.
- Prefer established interaction patterns unless a deviation has a clear user
  benefit that can be tested.

## Design Process

1. Define the user's goal in plain language.
2. Identify the primary action, secondary actions, and destructive actions.
3. Choose the simplest established pattern that supports the goal.
4. Define empty, loading, success, error, disabled, and permission states.
5. Provide feedback for every user action and background process.
6. Make recovery paths visible before the user needs them.
7. Check accessibility, responsiveness, and keyboard/touch behavior before
   treating the design as complete.

## Usability Laws

Apply these lenses before inventing new UI:

- Hick's Law: Too many equal choices slow decisions. Remove, collapse, defer, or
  set a clear default.
- Jakob's Law: Users expect familiar patterns. Use conventions unless a custom
  interaction creates measurable value.
- Miller's Law: Dense lists, forms, and navigation need chunking. Group related
  items into labeled sets of roughly 3 to 5 where possible.
- Fitts's Law: Important targets should be large enough and close to the user's
  likely pointer or thumb path.
- Law of Common Region: Related elements need a visible relationship through
  spacing, grouping, borders, surfaces, or alignment.
- Aesthetic-Usability Effect: Consistent type, spacing, color, iconography, and
  alignment increase perceived trust and usability.

## Pattern Selection

Choose patterns by task shape, not by visual preference.

### Navigation

- Use bottom navigation for 3 to 5 primary mobile destinations.
- Use a top navigation bar for shallow desktop products with 3 to 7 primary
  destinations.
- Use a left sidebar for deep hierarchy, admin surfaces, dashboards, and
  repeated operational workflows.
- Add overflow or progressive disclosure when navigation grows beyond the
  primary set.

### Forms

- Use a single-page form for 1 to 3 fields.
- Use a single page with sections for 4 to 8 related fields.
- Use a multi-step flow for 9 or more fields, multi-topic capture, or high
  drop-off risk.
- Show total steps upfront. Do not add surprise steps mid-flow.

### Data Display

- Use tables for comparison and dense metadata.
- Use lists for scannable records with repeated structure.
- Use card grids for browsing visual or heterogeneous collections.
- Use line charts for change over time.
- Use stacked bars or donut charts for composition, only when exact comparison
  is not the primary task.
- Use timelines for chronological activity and feeds for ranked activity.

### Feedback And Confirmation

- Use non-blocking feedback for reversible actions.
- Use explicit confirmation for irreversible, financial, legal, medical,
  security-sensitive, or destructive actions.
- Show progress for background work and give the user a completion or failure
  signal.
- Provide undo when practical. Where undo is not possible, provide preview and
  confirmation.

## Interface Quality Bar

Every implemented UI should satisfy these standards:

- Hierarchy: the main task is visually dominant; secondary actions are visibly
  secondary.
- Consistency: the same action looks and behaves the same way across the
  product.
- Content: labels are short, specific, and action-oriented. Avoid filler text
  that explains the UI instead of improving it.
- Layout: spacing communicates relationship. Avoid cramped controls and avoid
  unrelated elements sharing the same visual region.
- Responsiveness: content remains readable and usable across supported viewport
  sizes without overlap, truncation surprises, or layout jumps.
- Accessibility: interactive elements have visible focus, adequate target size,
  semantic structure, keyboard paths, and sufficient contrast.
- States: default, hover, focus, active, disabled, loading, error, and success
  states are defined for interactive elements.
- Motion: animation clarifies change or continuity. It should be brief,
  interruptible where appropriate, and should not block task completion.
- Iconography: icons should support recognition, not replace unclear concepts.
  Use labels or tooltips when meaning may be ambiguous.

## Simplification Rule

When an interface feels cluttered, work in this order:

1. Remove anything that does not support the screen's primary goal.
2. Chunk related items into meaningful groups.
3. Defer low-frequency or advanced controls behind progressive disclosure.
4. Promote the most important remaining action with scale, contrast, or
   placement.

Use one strong emphasis method at a time. Avoid making every element compete for
attention.

## Critique Rule

When reviewing a design, do not give a generic critique if no layout, screen,
component, or screenshot has been described. Ask for the missing design context.

For described designs, review in this order:

1. Cognitive load and number of visible choices.
2. Primary action clarity.
3. Grouping and information hierarchy.
4. Pattern familiarity and justified deviations.
5. Visual consistency and perceived trust.
6. Accessibility, responsiveness, and state coverage.

## Agentic UX

For AI-powered or agentic products, add these safeguards:

- Goal-first onboarding: let the user state the goal before explaining features.
- Shared autonomy: expose whether the agent is watching, assisting with
  approval, or acting autonomously with logs and undo.
- Safe-to-try previews: show what will happen before irreversible or high-stakes
  actions.
- Explainability on demand: provide a clear "why" path for recommendations
  without forcing every explanation into the default view.
- Human correction: make outputs editable and provide a way to teach or correct
  the system.
- Confidence calibration: show uncertainty and manual fallbacks when the system
  may be wrong.
- Disclosure: make it clear when AI is acting, especially in messages,
  documents, or actions visible to other people.

## Product-Specific DESIGN.md Requirements

When a downstream project creates its own product-specific `DESIGN.md`, it
should define:

- product audience, job-to-be-done, and design intent,
- information architecture and key user flows,
- interaction model and state behavior,
- accessibility and responsive requirements,
- content and tone rules,
- component usage expectations,
- visual tokens only after brand or product direction is approved,
- open UX decisions mapped to `TODO_DECISION_007` or a project-specific
  successor decision ID.

## Verification Checklist

- [ ] The design supports a stated user goal.
- [ ] Primary, secondary, and destructive actions are clearly distinguished.
- [ ] Pattern choices are conventional or explicitly justified.
- [ ] Empty, loading, success, error, disabled, and permission states are covered.
- [ ] Accessibility and responsive behavior are defined.
- [ ] Agentic or AI behavior includes transparency, correction, and disclosure.
- [ ] Product-specific behavior is not inferred from template-core guidance.

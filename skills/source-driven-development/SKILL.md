---
name: source-driven-development
description: Require source evidence and traceable references for standards-aligned implementation decisions.
triggers:
  - research
  - standards-alignment
  - integration
required_sections:
  - Overview
  - When to Use
  - Process
  - Common Rationalizations
  - Red Flags
  - Verification
verification_requirements:
  - checklist_present
  - source_evidence_present
layer: template-core
---

# source-driven-development

## Overview

Use primary references to justify standards alignment and avoid invented implementation claims.

## When to Use

- comparing against external standards,
- adopting third-party operating models,
- defining reusable patterns from reference repositories.

## Process

1. Identify relevant source materials.
2. Capture concise evidence in research docs.
3. Distinguish source facts from repo-specific decisions.
4. Keep unresolved items decision-gated until approved.

## Common Rationalizations

- "I already know how this works; source lookup is unnecessary."
- "Close enough to the reference is fine without evidence."

## Red Flags

- Standard alignment claims without citations.
- Copying patterns without documenting fit/gap rationale.
- Converting unknowns into implied requirements.

## Verification

- [ ] Sources are documented.
- [ ] Source facts are separated from local decisions.
- [ ] Open gaps are mapped to decision IDs.
- [ ] No assumption-based claims remain.

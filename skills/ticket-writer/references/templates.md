# Ticket Templates

Use these templates as copyable Markdown. Remove only sections that are clearly
irrelevant to the ticket type. Never leave a required section blank; use
`TBD - ...` for missing details.

## Bug Report

```markdown
**Title:** Fix [what is broken] on [where] when [condition]

**Summary:**
[1-2 sentences describing what breaks, how it was discovered, and the impact.]

**Steps to Reproduce:**
1. [Exact step]
2. [Exact step]
3. [Exact step]

**Expected Behavior:**
[What should happen.]

**Actual Behavior:**
[What actually happens. Include error messages verbatim when available.]

**Environment:**
- Platform / OS: [value or TBD - platform needed]
- Browser / client version: [value or TBD - client version needed]
- App version / build: [value or TBD - app version needed]
- User/account type: [value or TBD - account context needed]

**Severity:**
[Critical / High / Medium / Low] - [one-line rationale]

**Priority:**
[P0 / P1 / P2 / P3 or TBD - priority decision needed]

**Attachments / Evidence:**
[Screenshots, logs, traces, links, or "None provided."]

**Acceptance Criteria:**
- Given [setup], when [action], then [expected result occurs].
- Given [regression scenario], when [action], then [bug does not recur].
- Tests are added or updated for the fixed behavior.
```

## Engineering Task

```markdown
**Title:** [Imperative verb] [object] [context / constraint]

**Summary:**
[What needs to be done and why.]

**Background / Motivation:**
[Why this work is needed now and what problem it solves.]

**Scope:**
[What is explicitly included.]

**Out of Scope:**
[What is explicitly excluded.]

**Technical Notes / Approach:**
[Known constraints, preferred repo patterns, dependencies, or TBD - technical approach needed.]

**Required Skills:**
[Applicable skills or TBD - skill mapping needed.]

**Dependencies / Decisions:**
[Linked tickets, systems, teams, or decision IDs. Use TBD - dependency unknown when needed.]

**Acceptance Criteria:**
- [ ] [Testable implementation condition]
- [ ] [Expected behavior or artifact]
- [ ] Tests are added or updated.
- [ ] Docs are updated if behavior or usage changes.

**Verification:**
[Commands, checks, review steps, or TBD - verification path needed.]

**Priority:**
[P0 / P1 / P2 / P3 or TBD - priority decision needed]
```

## Feature Request

```markdown
**Title:** [Add / Enable / Allow] [capability] for [user type / context]

**Problem Statement:**
[User pain, business need, or opportunity.]

**Proposed Solution:**
[Desired product behavior. Describe behavior, not implementation.]

**User Story:**
As a [type of user], I want to [action], so that [benefit / outcome].

**Success Criteria:**
[How the team will know the feature is successful.]

**Acceptance Criteria:**
- [ ] Given [context], when [action], then [outcome].
- [ ] Given [edge case], when [action], then [expected handling].

**Design / UX Notes:**
[Design links, screenshots, or TODO_DECISION_007 when product UX behavior is unresolved.]

**Out of Scope:**
[Related work not included in this ticket.]

**Dependencies / Decisions:**
[Linked docs, tickets, stakeholders, or decision IDs.]

**Priority:**
[P0 / P1 / P2 / P3 or TBD - priority decision needed]
```

## Support Ticket

```markdown
**Title:** [User/customer] [cannot / is experiencing / reports] [specific issue]

**Reported By:**
[Customer, account, segment, or anonymized reporter.]

**Channel:**
[Email / chat / phone / in-app / escalation / TBD - channel needed]

**Date Reported:**
[Date or TBD - report date needed]

**Issue Description:**
[What the customer reported, in their words or a close paraphrase.]

**Reproduction / Internal Check:**
[Whether the team can reproduce it and what was checked.]

**Impact:**
- Users affected: [number, segment, or TBD - impact unknown]
- Business impact: [revenue, SLA, churn, operational impact, or "Unknown"]

**Root Cause:**
[Known cause or "Under investigation."]

**Workaround / Current Response:**
[What has been communicated or what workaround exists.]

**Action Required:**
- [ ] [Owner or TBD - owner needed] [action] by [date or TBD - date needed]

**Status:**
[Open / In Progress / Waiting on Customer / Resolved]

**Related Tickets / Incidents:**
[Links or "None known."]

**Priority:**
[P0 / P1 / P2 / P3 or TBD - priority decision needed]
```

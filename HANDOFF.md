# Smart Rocketbook: Development Handoff

This file records the current state of development, so that any team member or Claude Code session can continue without repeating work or mistakes.

- `CLAUDE.md` holds the permanent rules: scope, stack, architecture, and confirmed decisions. Do not repeat them here.
- This file holds what changes: progress, active work, problems, and next steps.
- The code is the source of truth for what is implemented. Check it before trusting an older entry.

## 1. Current Status

- **Repository:** https://github.com/smart-rocketbook-team/smart-rocketbook.git
- **Last updated:** 2026-12-26
- **Updated by:** [Name]
- **Branch and latest commit:** [Branch, commit]
- **Current phase:** Design is almost finished. Development has not started.

| Feature or area | Status | Notes |
| :-- | :-- | :-- |
| Product direction, scope, and architecture | Agreed | See `CLAUDE.md` |
| Database schema | Not started | Designed on Sunday of Week 1 |
| Offline caching | In design | Behavior agreed. Storage limits and cleanup still open |
| Page marker | Needs validation | One bottom-right marker, ArUco 4x4 ID 49, 20 mm. Not final |
| Mobile application | Not started | |
| Backend | Not started | |

Use only these statuses for features: Not started, In design, Partially implemented, Implemented but untested, Verified, Blocked.

### Screens

Add a row when work on a screen starts. Record what the team changed from the reference, so that later screens stay consistent.

| Screen | Status | Reference folder | Agreed changes, animations, and interactions | Still missing |
| :-- | :-- | :-- | :-- | :-- |
| | | `project-docs/screens/[name]/` | | |

## 2. Active Work

Each team member edits only their own block. This avoids Git merge conflicts.

### [Team member 1]

- **Task:**
- **Done so far:**
- **Remaining:**
- **Files involved:**
- **Depends on or blocked by:**

### [Team member 2]

- **Task:**
- **Done so far:**
- **Remaining:**
- **Files involved:**
- **Depends on or blocked by:**

### [Team member 3]

- **Task:**
- **Done so far:**
- **Remaining:**
- **Files involved:**
- **Depends on or blocked by:**

## 3. Next Steps

1. Design the database schema from App Information and the decisions in `CLAUDE.md`, and review it as a team.
2. Define how offline caching works in practice, including storage limits and cleanup.
3. Test the single bottom-right marker on printed pages with real phones.

## 4. Open Questions

Remove a question once it is answered, and record the answer in section 5.

- Regenerating a task list replaces the old result. What happens to tasks the user already marked as complete?
- Is one bottom-right marker reliable enough? Early tests on simulated photos suggest it needs the page edges as well, and struggles on a near-white desk.
- What will the final marker look like?
- Which generative AI model will we use? App Information names Cloudflare AI as the provider, but the model is not final.

## 5. Decisions Made During Development

Record only decisions made after 2026-12-26. Earlier ones are in `CLAUDE.md`. Never record a recommendation as Confirmed without team approval. If a confirmed decision changes a permanent rule, ask the team to update `CLAUDE.md` too.

| Date | Decision | Status | Reason and impact |
| :-- | :-- | :-- | :-- |
| | | Confirmed, Proposed, or Superseded | |

## 6. Known Bugs

Remove a bug only after the fix is verified. If it taught something useful, add it to section 7.

| Bug | Steps to reproduce | Expected and actual behavior | Relevant files | Priority |
| :-- | :-- | :-- | :-- | :-- |
| | | | | |

## 7. Lessons Learned

Record failed approaches, version conflicts, and wrong assumptions that someone could repeat. Skip typos and temporary errors.

Copy this template for each lesson:

> **[Short title]** (Resolved, Workaround, or Unresolved)
> - **Problem and cause:**
> - **What was tried:**
> - **What worked:**
> - **Avoid:**

## 8. Session History

Add the newest session at the top, in a few lines. Keep the last 10 sessions here. Git history keeps the older ones.

### [Date], [Team member]

- **Completed:**
- **Tests and results:**
- **Problems or findings:**
- **Next step:**

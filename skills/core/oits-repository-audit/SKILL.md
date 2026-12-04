---
name: oits-repository-audit
description: Inspect repository structure, architecture, governance or adoption feasibility. Use for a scoped read-only repository audit, not implementation, agent-behavior improvement, standalone artifact acceptance review or actual migration.
---

# Repository Audit — Read-only

## Activation and inputs

Establish the requested audit question, repository/ref, expected coverage and authority. Pin each selected HEAD; never guess a working branch. Read actual applicable root, nested instructions, profile and project policy when present or required. Preserve local holds and confidentiality.

## Procedure

1. Inventory the relevant scope at the pinned revision. Use complete tree metadata when completeness or absence matters; otherwise inspect the smallest relevant inventory. Read only content that answers the audit question. Mark inaccessible or truncated coverage.
2. For an architecture audit, trace actual entrypoints, owning modules, contracts, dependencies and affected consumers. Distinguish implemented, proposed and unverified runtime behavior; do not substitute a governance inventory for architecture analysis.
3. For a governance/adoption audit, inspect actual Skill identities, triggers, instruction precedence, permissions, conflicts and evidence boundaries. Classify relevant rules as `CORE`, `PROFILE`, `DOMAIN`, `HISTORY` or `CONFLICT` when that classification informs the decision. Compare portable files to their verified baseline when relevant.
4. Compare observed findings to the requested scope and applicable contracts. Distinguish defects, plausible risks, unknowns and optional improvements. Cite exact paths/revisions and prioritize by consequence, not finding count.

## Acceptance and STOP

Report the audit question, selected refs/HEADs, actual coverage, material findings and evidence limits. Include adoption implications or a conflict matrix only when requested or useful. Confirm no target mutation. Recommendations do not authorize repair.

Use `.agent-standard/core/evidence-and-recovery.md` and the execution policy for proof. No commits, PRs, issues, migration, CI, held tests, user-PC test demands or cloud substitute. Stop when the question is answered or the precise remaining evidence is inaccessible.

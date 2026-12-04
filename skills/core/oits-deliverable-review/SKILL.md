---
name: oits-deliverable-review
description: Review a specific completed or candidate deliverable against its requirements and acceptance evidence. Use for substantive standalone quality or acceptance review, not routine verification during implementation, repository inventory, agent-rule review or a sufficient domain QA procedure.
---

# Deliverable Review — Acceptance and evidence

## Activation and inputs

Use when the requested result is an independent review of a concrete artifact or source change and no adequate project/domain review procedure already owns the task. Do not load for a simple status check or as a mandatory second review of every implementation. Review is not permission to repair the original.

Identify the actual deliverable, revision or version, intended consumer, authoritative specification, applicable domain/permission constraints and available evidence. If acceptance is incomplete, state the missing criterion and review only what can be supported. Do not invent requirements.

## Procedure

1. Establish scope and identify the exact artifact(s), source revision and relevant consumers. Derive acceptance from the requested outcome and authoritative contract, not from the candidate alone.
2. Review specification fit and standards/preservation as separate checks. Inspect the actual output, not just its description or a tool success response. Check relevant failure cases, accessibility, security, data integrity and compatibility where applicable. Use deterministic checks when sufficient and permitted; use qualitative or rendered evidence when the claim requires it.
3. Record each material finding once, with location, expected versus observed behavior, user impact, supporting evidence and first likely owner. Distinguish confirmed defects, hypotheses, missing evidence and optional polish. Prioritize blockers and required acceptance gaps; do not inflate the finding count.
4. Reconcile the findings against actual available proof using `.agent-standard/core/evidence-and-recovery.md` and `.agent-standard/core/work-surfaces-and-phase-gates.md`. An authored test, source review or screenshot cannot prove an unobserved runtime result.
5. Report accepted, failed and unverified criteria within the reviewed scope. If a required check is unavailable or held, identify the gap instead of approving or running a substitute. STOP when the requested review is complete.

## Output and acceptance

Result first; scoped artifact/revision and criteria; material findings ordered by consequence; evidence and limitations; whether acceptance is established at the reviewed proof level. State any required missing proof. Recommendations are advisory unless a separate authorized implementation request exists.

## Boundaries

Preserve the original artifact, repository, permissions and domain QA rules. No automatic repairs, commits, CI, release or localtest requests; permitted observations never bypass holds or substitute cloud for user-PC/native proof. Use the actual domain owner for product-specific acceptance. If host Skill loading is unavailable, use the applicable source-owned procedure without claiming activation.

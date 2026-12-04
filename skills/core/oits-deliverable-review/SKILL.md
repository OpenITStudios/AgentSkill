---
name: oits-deliverable-review
description: Review a concrete artifact or source change against requirements and acceptance evidence. Use for substantive standalone acceptance review, not routine implementation checks, repository inventory, agent-quality review or sufficient domain QA procedures.
---

# Deliverable Review — Acceptance and evidence

## Activation and inputs

Identify the actual artifact/version, intended consumer, authoritative requirements, applicable domain/permission constraints and available evidence. Use this shared Skill only if no sufficient domain QA procedure owns the review. A standalone review is not automatically independent empirical proof. Review alone grants no permission to repair the original.

## Procedure

1. Inspect the actual output and relevant consumers. Derive acceptance from the user's requirements and authoritative contract, not the candidate's description or a tool success response. Mark missing criteria rather than inventing them.
2. Check specification fit and standards/preservation separately. Examine relevant failure behavior, accessibility, safety, data integrity and compatibility at the affected boundaries. Use the smallest permitted discriminating checks; match qualitative, rendered, runtime or native evidence to the claim.
3. Record each material finding once: location, expected/observed behavior, user consequence, evidence, and likely responsible owner. Distinguish confirmed defect, hypothesis, evidence gap and optional polish; rank by consequence and required acceptance.
4. Reconcile acceptance using `.agent-standard/core/evidence-and-recovery.md`. For each material criterion distinguish satisfied, failed and unverified. A failed or unverified required criterion precludes full acceptance at the required proof level, even if available source checks are satisfactory. State the exact remaining proof; do not substitute cloud or a screenshot for unobserved runtime/native evidence.

## Acceptance and STOP

Return the reviewed scope and result, prioritized findings, supporting evidence and limits. Do not manufacture defects or require an additional reviewer where sufficient evidence exists. If the review itself is complete, stop even if the reviewed artifact is not accepted. Preserve originals, domain QA and permission holds; no automatic repair, commit, CI, release or localtest demand. If the Skill cannot load, use the applicable source-owned procedure and disclose the limit.

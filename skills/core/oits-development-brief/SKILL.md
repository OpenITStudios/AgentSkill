---
name: oits-development-brief
description: Plan a substantive technical design or complex repository implementation with unresolved architecture, ownership or acceptance. Use for a design brief or complex authorized development, not bounded fixes, repository inventory, agent-quality work or sufficient domain procedures.
---

# Development Brief — Smallest Complete Plan

## Activation and inputs

Use when a technical design or complex change requires resolving material contracts or cross-owner acceptance. A design-only request authorizes a brief, not implementation. Skip when a bounded owner or adequate domain procedure already supplies the plan.

Retain the goal, observable acceptance, non-goals, relevant repo/ref/HEAD, permissions and holds, responsible owner, affected consumers, available proof and STOP. This is a working contract, not a mandatory new file.

## Readiness and source-grounded clarification

Follow `.agent-standard/core/decision-routing-and-ownership.md`: recover accepted decisions and current source before asking. Inspect meaningful alternatives and counterevidence when a choice is material or broad research is requested; use the existing SOP and evidence policy. Do not manufacture requirements or repeat settled questions.

If a design choice still changes architecture, safety, data or acceptance, remain read-only and resolve it through deciding evidence or one consequential question. Show the smallest useful design and trade-offs. **Do not implement a material unresolved design solely because the brief was written.** Design approval and write authorization remain separate.

## Procedure

1. Read actual current rules, local policy and relevant contracts/callers. Confirm the intended behavior and material uncertainty.
2. Choose the smallest admissible design. Define responsibility, interface and compatibility boundaries, failure behavior and affected consumers where material.
3. Order coherent integration units by dependency; keep coupled changes together. State the smallest falsifiable acceptance and preservation check for each.
4. If the requested deliverable is the design, return the brief and unresolved decisions. Do not start implementation or write to the repository unless that effect is authorized.
5. For authorized development, preflight the exact target, current HEAD, permissions, holds and effects; execute feasible units and verify against the original acceptance. Use Minimal Complete Change (Karpathy + Ponytail) as one pass; select additional methods only through `.agent-standard/core/engineering-and-review-methods.md`.

## Acceptance and STOP

A useful brief resolves the material design decisions or identifies exact blockers, with coherent scope, interfaces, consumers and observable acceptance. For implementation, require actual in-scope changes and matched proof, not just a completed plan. Use `.agent-standard/core/work-surfaces-and-phase-gates.md`: no held checks, incremental user localtest or CI/cloud substitution. Correct the first wrong owner, reconcile unknown effects before retrying, and report only actual evidence. Stop at the requested design or authorized implementation proof ceiling.

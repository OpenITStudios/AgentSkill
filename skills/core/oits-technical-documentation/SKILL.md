---
name: oits-technical-documentation
description: Author or substantially revise standalone technical guides, API references and documentation of established system contracts. Use when documentation is the deliverable, not simple edits, new product design, agent-rule authoring, independent review or sufficient domain documentation procedures.
---

# Technical Documentation — Grounded and usable

## Activation and inputs

Use for a substantial technical document that explains an existing system, an observed behavior or an accepted contract, where no adequate domain procedure already owns the deliverable. Skip routine README updates accompanying a code change, small edits, simple explanations, independent reviews and documents that require a new product/design decision.

Identify the intended reader, their task, requested document format and language, exact source/revision where applicable, current authoritative owners, existing document structure, required content and authorized destination. Preserve the distinction between implemented behavior, agreed specifications and proposals. Inspect existing documents before creating another owner.

## Procedure

1. **Establish the facts.** Read the authoritative contract, relevant implementation or accepted decisions, actual entrypoints and consumers. Check source identity and scope. Do not turn an inferred behavior, stub or proposed feature into an implemented capability. Resolve material conflicts through the existing owner before presenting a claim as settled.
2. **Select the smallest useful document structure.** A guide helps the reader complete a task; an API reference defines supported inputs, outputs and relevant errors; an architecture or contract reference explains established responsibilities, interfaces and invariants. Use only the sections needed for the reader's task. Keep decisions, current status, test receipts and technical facts at their existing owners; link rather than duplicate.
3. **Write precise, usable content.** Use consistent terms and concrete actor/action sentences. Preserve exact identifiers, commands, data formats, units, defaults and applicable versions. Provide prerequisites, expected results, failure behavior and limitations where material. Clearly distinguish illustrative examples and proposed behavior from actual observations. Respect the authorized language and existing localization.
4. **Verify document claims and reader path.** Trace material assertions to the actual source or accepted contract. Check referenced paths, links, applicable headings, commands/options and example contracts against their owners. Use durable verified references in persistent documents; session-only citation placeholders are not durable references. Do not claim a command ran or an example works unless observed. Do not execute held checks to validate documentation.
5. **Deliver only the requested document.** Update the existing authorized owner when appropriate; otherwise produce the requested standalone artifact without writing to a repository. Use the applicable permission and evidence policies. Do not modify the implementation simply to make the documentation true.

## Acceptance and STOP

The delivered document covers the reader's material task, has coherent navigation, consistent terminology, traceable claims and clear limitations. Required contradictions or missing facts remain explicitly unresolved, not invented. Verify any authorized write at the exact destination/revision. STOP at document acceptance; no automatic implementation, rollout, release or additional review Skill.

## Boundaries and references

The project owns technical meaning, domain templates and acceptance. Use `.agent-standard/core/evidence-and-recovery.md` and `.agent-standard/core/permission-and-security.md` where relevant. Consult the existing README quality reference when available for substantive README work; it is not a required dependency for this portable Skill. Do not copy private material into public documentation or claim host Skill activation from a source file. When the Skill cannot load, follow the accessible source-owned procedure and disclose the loading limit.

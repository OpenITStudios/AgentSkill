# Continuity, efficiency and knowledge coverage

Use the [evaluation guide](../README.md) for current case selection and proof limits.

## Standalone ChatGPT repository-only continuity (GOV-398–GOV-401)

Cold start with no prior chat, decision-only checkpoint, no-op when existing source is sufficient, and truthful deletion-risk reporting. Reuse the existing ChatGPT evaluation method with prior-chat context absent in both fixtures. These are normative cases, not executed model results.

## Selective repository context (GOV-402–GOV-406)

Known-owner direct reads, incomplete or wrong-ref discovery, Rust indirect consumers, missing source bytes after chat deletion, and private lossy-digest pressure. Compare against the same pinned source and acceptance using existing host evaluation; measure retrieved context and total cost only with observed counters. These contrasts are normative, not executed results.

## Context efficiency (GOV-407–GOV-409)

Programmatic filtering with mixed outcomes, delta-only continuation with complete deliverables, and host-controlled context limits. Reuse the existing quality-first baseline/candidate evaluation; measure actual emitted context and token usage separately when observable. Normative cases, not executed results.

## Reusable knowledge and material conservation (GOV-410–GOV-416)

Use synthetic contrasts for selective curation, applicability and lifecycle, conservation across output transformations, decision-level knowledge use, independent evaluation, safe persistent recovery and measured-versus-estimated evidence. Reuse the existing host evaluation and acceptance criteria. These cases are normative source only; host behavior and generalization have not been measured.

## Adoption integrity and active decision evaluation (GOV-417–GOV-419)

Reuse GOV-282–GOV-283 for local-policy reading and GOV-413 for knowledge application. Add a deterministic local-policy admission contrast, relevant-reference selection and a historical-oracle contrast. Use the consolidated-candidate mapping above; select only applicable cases and freeze current expected behavior before the trial. The offline regression and normative scenarios are authored source, not executed host results.

## Objective test scenario maintenance (GOV-420)

Reuse GOV-236, GOV-275 and GOV-292 for redundant validation, failed gates and independent expectations. GOV-420 adds the distinct combined decision of merging equivalent tests, removing proven obsolete active coverage and retaining a uniquely valuable focused negative test under an execution hold. Normative source only; no executed regression or measured savings are claimed.

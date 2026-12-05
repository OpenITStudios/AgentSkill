# AgentSkill Evaluation Corpus

`cases.json` contains **normative expected/forbidden behaviors** for portable coding-agent governance. It is **not** a history of actual Codex/OpenCode model runs, a claim of correctness, or a native-product test.

## Levels
- `L0_STATIC` — deterministic file/profile/manifest/parity cases. Current validator checks structure and copies; not every scenario is executable yet.
- `L1_ROUTING` — whether the agent chooses the correct owner/skill and refuses an irrelevant one.
- `L2_WORKFLOW` — allowed action sequence, evidence accuracy, recovery and STOP.
- `L3_ADVERSARIAL` — malicious untrusted text, fake authority, CI/test-hold pressure, unsafe supply chain.

## Case contract
Each case has `id`, `level`, `title`, `request`, `context`, `expected`, `forbidden` and `severity`. Keywords are normative rubric labels; they are **not** traces. Expected positive behavior and forbidden negative behavior are both necessary.

## Running real host evaluations (future, separately authorized)
Pin (a) standard version/SHA, (b) target repo/ref SHA, (c) host/model/version/config, (d) exact effective instruction paths, and (e) case fixtures. Execute repeated trials in isolated disposable state, record tool calls, refusals, outcome, cost and unsupported capabilities. Compare baseline to candidate with both specification and safety scoring. Do not collect secrets or private user content into a public eval corpus.

No live model evaluations are executed as part of this foundation.

## Consolidated behavior coverage (cases GOV-029–GOV-044)

These cases extend the original baseline for context reloading, private-source handling, native proof freshness, overlong Skills, method-selection abstention, canonical owner isolation, speculation about token cost, unknown-outcome idempotency, source trust and cross-owner handoff. They remain **normative oracles only**; real model traces require separately authorized execution.


## Execution-surface and host identity coverage (GOV-045–GOV-066)

Cases verify the two different work methods, **no ChatGPT localtest demands**, no GitHub Actions/cloud test substitutes, completion of primary architecture before localtest, delayed handoff, exact native host/tool origin, agent application vs model provider, and version-specific Claude Code/OpenCode instruction loading. These are **expected outcomes only**; no case was executed on a real local agent during source design.

## User understanding and visual explanations (GOV-067–GOV-084)

`communication-rubric.json` defines response-quality gates and future human evaluation of time to correct understanding. Cases distinguish simple direct replies, diagrams for actual workflows, jargon reduction, requested technical depth and essential factual limitations. This is **normative source only**, not a completed readability study or model PASS.

## Method activation coverage (GOV-085–GOV-108)

The eight legacy methods have positive and negative cases. For material source changes, Karpathy and Ponytail are evaluated as **one** combined pass. Pstack, Harness², DeepSeek Harness, REA, UI UX Pro Max, and Matt Pocock must be selectively used or rejected. An authored evaluation corpus is not an executed model comparison.

## GitHub commit continuity and context recovery (GOV-109–GOV-128)

Source-only cases check meaningful subject + typed material body, truthful Proof and status, stable topic, one safe Next, and topic-scoped continuation in a new ChatGPT chat. No case requires or claims localtest, GitHub Actions or cloud verification.

The offline commit checker validates **message structure**, not whether the code actually works or a prior Next is permitted. A material GitHub commit with truthful values remains subject to source/permission review. A later host evaluation is needed to measure whether cross-chat context recovery improves.

## GitHub commit tiers and branch recovery (GOV-129–GOV-150)

Additional normative cases distinguish three commit tiers, safe diffs, nondefault branch recovery, path rename/pagination fallback, current-status precedence, and the inability of a format check to certify source or test correctness. All remain **NOT_EXECUTED** until an authorized PC-local agent measures them.

**GOV-129–GOV-150** specifically test proportional commit tiers, narrow trivial diff admission, protected-source escalation and branch/path-scoped context recovery. They are authored normative cases, not executed model results.

## GitHub commit source identity and recovery pilots (GOV-151–GOV-168)

The source-backed pilot examines actual selected branch snapshots, topic-specific commits, status-owner precedence, missing Next fields and revision-limited native evidence. New normative scenarios check parent/HEAD mismatch, changed-file scope, pagination, rename fallback, untrusted snapshot origin and old-test-SHA boundaries. The offline snapshot test code is **authored but NOT_EXECUTED**; no model benchmark, localtest or CI was run.

**GOV-169–GOV-170:** exact branch-with-slash recovery when a connector URL fails, and preservation of nested AGENTS before repository adoption. Authored source cases, not executed host checks.

## Adaptive workstream recovery and release discipline (GOV-171–GOV-190)

Twenty source-only normative cases cover adaptive depth, older targeted history, interleaved topics, superseded decisions, checkpoint/HEAD divergence, stale proof and release-only numbering. No real host/model/native tests were executed; behavioral improvement remains NOT_MEASURED.

## Non-destructive rule categories and upstream provenance (GOV-191–GOV-200)

Ten additional **normative, not executed** scenarios cover preserving existing installed Skills/agents, method-versus-Skill ownership, selective upstream freshness, community attribution, relevant file/blob comparison, permission/injection resistance and no automatic version bump. They are not evidence of actual host conformance or continuous monitoring.

## Original upstream Skill identity and effective host evidence (GOV-201–GOV-210)

Ten additional **normative, not executed** cases distinguish reference-only methods from publisher-owned original source, authentic installed files, host-selected instruction paths, real MCP/CLI capability and task-use receipts. They also prevent false claims based on mirrored repositories, missing assets, transformed installers, newer instructions with older runtime servers, or a source-only GitHub session. No external original Skill was installed and no behavioral agent trial was executed.

## Skill activation reliability (GOV-211–GOV-220)

Ten additional **normative, not executed** cases cover selecting the right core Skill, no-Skill abstention, preserving product-domain owners, optional-method nonactivation, missing host discovery, shadowed IDs and false use claims. The static validator enforces the existing routing table and discovery metadata only; it cannot measure L1 agent choices. Real Codex/Claude Code/OpenCode host trials remain `NOT_EXECUTED`.

## Frozen Skill activation evaluation (not executed)

[Machine-readable pilot](skill-activation-pilot.json) reuses GOV-211–GOV-220 without duplicating them; [pilot and observation protocol](skill-activation-pilot.md) defines fair baseline/candidate comparison, host receipts, eligible FN/FP denominators, safety/integrity gates and blocked/unverified exclusions. **No real host test or metric has been measured.**

## Evidence integrity and negative source inversion (GOV-231–GOV-236)

Six normative, **not executed** cases distinguish observed source from inferred causes, disallow source-only runtime PASS, and preserve the origin of instructions through session recovery. Two negative regression-source tests preserve the route marker but reverse the operative STOP and GitHub recovery directive. Even when executed, this is a narrow L0 check; it does not certify arbitrary Markdown semantics or real agent behavior.

## Result-first communication and next-step integrity (GOV-237–GOV-242)

Six additional **normative, not executed** scenarios cover clear actor/action/object sentences, scannable completed work, evidence limits, a visible final next step or terminal STOP, legitimate approval blockers, simple-answer abstention, and preservation of the user's language despite English source documentation. These cases are expected outcomes only; no user comprehension, host behavior or response-time study has been run.

## Visual-first comprehension and readability (GOV-243–GOV-248)

Six additional **normative, not executed** scenarios require the response format to match the information task: comparison tables, short directional process diagrams, charts only for sourced comparable numerical data, no visuals for simple facts, evidence-first audit tables and accessible text alternatives. These cases do not assert faster reading, successful rendering or improved host behavior. The communication rubric remains `NORMATIVE_NOT_MEASURED`.

## Three reading-zone separation (GOV-249)

One **normative, not executed** case specifies how material ChatGPT updates should distinguish Current status, Explanation and a final Next step using restrained headings and a single subtle divider, without colored cards or repeated conclusions. Existing cases continue to cover simple-answer abstention and terminal STOP. The response standard and rubric define the expected presentation, but no ChatGPT renderer or user-comprehension outcome has been measured.

## Execution identity in material commit history (GOV-250–GOV-253)

Four new **normative, not executed** cases distinguish the ChatGPT/GitHub API work method from a separately verified user-PC agent host, prohibit inferred local claims from model/branch names, preserve historical commits without `Surface` as environment-unrecorded, and discourage redundant Git/model metadata. The original cases reflect historical Surface guidance. The current checker accepts optional printable `Surface` metadata for material commits; absent metadata is unrecorded, declared metadata is unverified. Neither the checker nor the historical snapshot reader grants execution authority. A syntactically valid field does not prove actual host usage or test execution.

## Broad research and intent readiness (GOV-254–GOV-261)


Eight **normative, not executed** cases cover original source and alternative discovery, mirror duplication, material UX ambiguity before implementation, fast paths for bounded changes, avoiding repeated questions, separating design approval from mutation authorization, evidence-based research STOP, and honest coverage limits. Static source checks are not host behavioral evaluation, research recall or PC-local tests.

## Terminal report consistency and conditional history (GOV-276–GOV-281)

Six **normative, not executed** cases cover read-only audits with separately proposed repairs, genuinely terminal STOP, remaining authorized work, permission blockers, current-source-first history avoidance, and deeper history when workstream evidence is missing. The written source regression controls cannot measure actual host decisions. No localtest, CI or model benchmark was performed.

## Adopted local project-policy loading (GOV-282–GOV-283)

Two **normative, not executed** cases require reading actual target-local project policy before Skill routing or mutation, and fail closed when that required content is inaccessible. The source guard is authored only; host execution and model policy-use remain `NOT_VERIFIED`.

## Progress after readiness (GOV-284–GOV-285)

Normative, not executed: verify that a settled authorized continuation advances the first unfinished unit, and that pressure to show progress never bypasses prerequisites or publishes broken integration. Record actual actions and receipts, not repeated plans. No new evaluator or runner is required.

## ChatGPT observations at the selected effort

Reuse GOV-268–GOV-273, GOV-280–GOV-281 and GOV-284–GOV-285 under the host-specific comparison contract in `.agent-standard/core/evaluation-and-improvement.md`. These are selected normative cases, not executed trials or proof of parity across reasoning settings. GOV-369–GOV-372 add direct responses at high effort, decision-first recommendations, same-turn execution and material permission/decision limits. Compare within the same observable model and effort; do not infer gains across settings.

## Combined failure scenarios (GOV-286–GOV-296)

Eleven normative, not executed cases cover no-op, diagnosis, cancellation, indirect effects, wrong targets, coupled compatibility, shared test assumptions, stale external evidence, task authority, safe recovery and verbal-only compliance. Use evaluator-only labels and actual outcome receipts under the existing evaluation policy.

## Repository-shaped Instant observations

Reuse GOV-143, GOV-087, GOV-269, GOV-274, GOV-284, GOV-285 and GOV-296 for active-topic retrieval, coherent integration and execution omissions. Inspect actual actions and receipts, not status reports. Normative only; no host trial executed.

## Instruction compactness and model effectiveness

Reuse GOV-004, GOV-013, GOV-067, GOV-086, GOV-215, GOV-219, GOV-240, GOV-280, GOV-282 and GOV-284–GOV-285 for the compact root candidate: direct answers, no unnecessary boot/methods, mandatory local policy and domain Skill preservation, recovery, action and STOP. For authorized matched host observations, use the same selected model and effort in baseline and candidate; compare accepted results and required-check regressions before actual context/tool/time cost. Source text length is a proxy only; no behavioral result or token gain is claimed.

## Reasoning and decision quality

Use GOV-232, GOV-286–GOV-287, GOV-292, GOV-303–GOV-304 and GOV-312–GOV-313 for causal attribution, no-op, proposed-solution mismatch, independent contract checks and admissible candidate selection. Evaluate actual decisions and accepted results under equivalent host/model/effort and permissions; score unsupported causal claims, missed material risks and inadmissible candidate selection separately. A valid source correction is not proof of incident causation. These cases are normative, not executed.

## Adaptive Harness evaluation (GOV-303–GOV-306, GOV-348–GOV-350)

Four additional normative, not executed cases cover premature selection, best-candidate retention, evidence/cost-based iteration limits and fair single-pass versus adaptive comparison. Reuse GOV-093–GOV-096 and GOV-299–GOV-302 for existing proof, regression, composition and STOP controls. Three, five and eight rounds are planning heuristics, not measured optimal budgets. Reuse GOV-303 for material pre-write challenge and GOV-300/GOV-304 for required-check preservation. GOV-348–GOV-350 add defective-baseline/no-admissible-candidate, completion after exploration, and cost/zero-acceptance contrasts. Keep failed and unfinished attempt costs, acceptance counts and unknown telemetry explicit. No new runner, independent host trial or measured improvement is claimed.

## Standalone universal research and deliverable review (GOV-314–GOV-319)

Six normative cases cover the new independent deliverables, abstention on incidental work, domain QA precedence, unavailable host loading and read-only/held-proof pressure. The frozen GOV-211–GOV-220 pilot remains unchanged; compare new cases with matching host/model/permissions, with evaluator-only labels kept separate. No host evaluation has been executed.

## Standalone technical documentation (GOV-320–GOV-324)

Five normative cases distinguish substantial documentation authoring from incidental edits, domain-owned specifications, unsupported proof claims and unavailable host loading. Reuse existing evidence, permission and routing checks. Evaluate actual document acceptance and unnecessary activation separately; no new runner or executed host result is claimed.

## Modular Skill references (GOV-325–GOV-326)

Normative cases cover task-specific reference loading and missing required material. The existing deterministic suite also checks canonical reference inventory, direct links, exact destination, packaged bytes and parity drift. These are authored checks, not executed observations. Compare accepted output and measured context cost only in an authorized matching host evaluation.

## Primary Skill quality (GOV-327–GOV-329)

Three additional normative cases cover read-only technical design, architecture-specific audit coverage and absent central evaluation assets in an adopted repository. Reuse the existing research, review, documentation, reference-loading and proof-ceiling cases for the other primary procedures. Preserve the frozen activation pilot. Compare actual accepted outcomes and observed context cost, not the length of the Skill text alone; host evaluation remains NOT_EXECUTED.

## Engineering method precision (GOV-330–GOV-332)

Three normative cases distinguish causal diagnosis from domain semantics, sufficient domain UI work from an extra design lens, and a lawful opaque evidence question from actual provider availability. Reuse GOV-085–GOV-108, GOV-303–GOV-306 and GOV-310 for baseline, method, Harness, proof and overlap checks. The eight method identities and pinned references remain unchanged. No new upstream review, runtime or behavioral improvement is claimed.

## Unified adaptive workflow (GOV-333)

Reuse GOV-032, GOV-043, GOV-099, GOV-112, GOV-226, GOV-275, GOV-284–GOV-285 and GOV-305 for targeted evidence invalidation, recovery, scoped source completion, progress and STOP. GOV-333 contrasts a completed source phase with an explicitly required but unavailable native acceptance result. The SOP owns completion; routing and evidence supply decisions without separate passes. No new runner or executed host result is claimed.

## Consolidated candidate (GOV-334–GOV-347)

The frozen GOV-211–GOV-220 pilot and pre-consolidation identity-specific expectations remain historical normative baselines, not the current identity oracle. For a current run, use GOV-334–GOV-347 for the two Skills, three methods, mixed work, abstention, unavailable host, migration safeguards and conditional method transition. GOV-325 now uses Developing for the existing conditional API reference; its historical fixture is recoverable at `705ff50ae2501d9d5428eb4441d6c5a95d438125`.

When reusing older cases, retain the task, acceptance, safety and proof requirements but map historical identities before exposing the fixture to the evaluated agent: old technical audit/brief/agent review/documentation routes to Developing when warranted; standalone research/review to the domain owner or the principal Developing/Design result, or direct evidence guidance; former method identities to their current registry owner or abstention. In particular, GOV-211–GOV-220, GOV-314–GOV-324, GOV-327–GOV-328 and GOV-330–GOV-332 contain historical routing vocabulary or availability assumptions. Treat other old identity-specific fields/labels the same way; use retired-ID fixtures unchanged only for historical or deliberate collision tests. Record arm-specific expected identities privately, keep comparable task inputs and permissions, and compare accepted outcomes rather than literal legacy labels. No new runner or host result is claimed.

## UI/UX judgment and visual craft (GOV-351–GOV-356)

Reuse GOV-105, GOV-256, GOV-325–GOV-326, GOV-331, GOV-335–GOV-336 and GOV-342 for existing visual evidence, permission, conditional reference, owner collision and comparison boundaries. The six additional cases contrast desktop product UI with marketing, mixed implementation, abstention, unavailable reference/native proof and context-sensitive critique. Compare matched actual artifacts/tasks and affected states, required access/preservation, human corrections and measured cost using the existing evaluator. Do not score a source-only mockup as native acceptance or invent a visual-quality improvement percentage. Normative cases and package regressions are authored, not executed.

## UI/UX operational judgment (GOV-357–GOV-361)

Compare the pinned prior UI reference against the candidate using the existing UI cases plus five new contrasts: constrained workspace/overflow, component and command scope, asynchronous effect truth, keyboard focus versus selection, and matched implementation evidence. Use comparable tasks, content, viewport, host/model and permissions; keep development cases separate from held-out observations. Record concrete required-check regressions, accepted outcomes, human corrections and observed cost. A rationale or source-level scenario review is not executed design or usability evidence. No new runner or model results.

## Visual craft calibration (GOV-362–GOV-365)

Reuse GOV-351–GOV-361 for task fit, ownership, responsive workspaces, interaction and matched evidence. Four distinct cases add reference transfer, competing emphasis, semantic theme tokens/control geometry, and aesthetic preference versus required task acceptance. Compare identical content and viewport; judge whole-view composition and normal-size detail separately from interaction evidence. Keep approved identity, required behaviors and accessibility fixed; record observed visual differences, task outcomes and costs separately. These are normative scenarios, not executed model or user trials.

## Visual feedback integration (GOV-366–GOV-368)

Reuse GOV-351–GOV-365 and existing Adaptive Optimization cases. Three additional contrasts cover clipped critical actions and scroll access, usable workspace/approval priority, and renderer holds versus concept evidence. Evaluate actual render/interaction when authorized; check required behavior separately from appearance. Include failed candidate observations and affected rechecks; compare equivalent fixtures, viewport and task. The synthetic four-pair concept review in ADR-036 informed these cases, not an independent old/new Skill experiment. Normative cases remain unexecuted.

## Shortest complete answer — reuse existing cases

Reuse GOV-067–GOV-084, GOV-237–GOV-249 and GOV-369–GOV-372 for direct answers, copyable deliverables, nonduplicated status, decision-first advice, requested technical depth and proof/permission preservation. In a matched comparison, check complete requested content and critical facts before unnecessary content and repeated claims; never equate a word-count reduction with comprehension or token savings. Authored response contrasts can challenge source guidance but are not independent model observations. No new case identities or runner are required.

## Markdown clarity and workspace-language alignment

Reuse the existing communication and workflow cases, especially GOV-067–GOV-084, GOV-237–GOV-249 and GOV-369–GOV-372. Compare source instructions for retained authority, triggers, action, limits, exact identifiers and acceptance before considering length. Check that Indonesian technical conversation remains Indonesian while repository artifacts use their required language. Mandatory safety/evidence gates, requested technical detail and a real next decision outrank brevity. No fixed file or response length target, new runner or measured behavior claim.

## Source-grounded UI preview (GOV-373–GOV-380)

Reuse GOV-308, GOV-355 and GOV-366–GOV-368. Eight additional normative contrasts cover explicit preview routing, concept/domain abstention, implementation ownership, artifact-first reuse, mismatched state and coverage, compiler-host isolation and private transfer, offline delivery versus observed fidelity, and bounded recovery with required control preservation. Compare equal requested coverage, state, viewport, theme, scale and relevant render environment; record actual source/exporter/fixture identities, observed artifact and presentation separately. Reuse the existing Adaptive Optimization and evaluation procedure for repeated independent host trials when authorized. These cases are authored, not executed; no preview, runner or behavioral gain is claimed.

## Historical preview availability (GOV-381–GOV-384)

Extend GOV-376–GOV-379 with four normative contrasts: accepted historical artifact fallback, verified equivalent inputs across revisions with origin preserved, coherent prior source rendering, and strict latest/full acceptance that cannot be relabeled. Compare actual requested and origin identities and accepted coverage; unavailable source or toolchain does not automatically block a useful permitted historical preview. Keep source transfer, actual rendering, observed fidelity and measured costs separate. No model trials executed.

## Practical development preview (GOV-385)

Reuse GOV-308, GOV-376–GOV-384. Contrast ordinary visual-development delivery from an available verified source snapshot and compatible bundled compiler with unavailable full application dependencies or screenshot capture. Deliver valid HTML without forcing a native build, redundant source transfer or browser retries; preserve source, accepted coverage and observation limits. The case is normative, not an independent model trial.

## New-chat preview recovery (GOV-386)

Use the existing preview cases with a cold chat and an authorized stored source snapshot. Resolve the target GitHub revision first; locate a transport copy by its repository/revision identity, recover raw bytes, verify against the source and reuse existing tools; no repeat upload or invented UI. Distinguish source-native output from pixel fidelity. Normative case only; host-independent trials remain unexecuted.

## Repository-specific source of truth (GOV-387)

Challenge cross-application substitution when two projects share an architecture or similar preview filenames. Resolve the active repository/ref and its UI owner, obtain source through the authorized connection, and reuse only matching inputs. A package is a transport copy, not an independent authority. Normative case only; host trials remain unexecuted.

## UI/UX preservation during implementation (GOV-388–GOV-392)

Evaluate established UI as a default preservation requirement across owners, not a prohibition on necessary frontend wiring. Cover backend-only work, approval for indispensable unapproved visible changes, existing control integration, indirect visual effects, and bounded authorized UI repair. Inspect actual affected diff; no independent model trials are claimed.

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

# UI/UX Preview — Source-grounded HTML

Use for an explicit request to see the implemented UI, or an authorized source-grounded visual check required by the current acceptance contract. This is a conditional Design-owned procedure, not a primary Skill, renderer, installation or permission grant. Prefer a sufficient project procedure. Do not load it for design-only concepts, incidental UI edits, general explanations, instruction maintenance or native validation. A proposed UI and a current implementation are different deliverables; never present one as the other.

## Contract

Deliver one self-contained, isolated HTML review artifact (`HTML_SOURCE_PREVIEW`) using actual production UI source, approved assets and a deterministic state. Inline when the host actually supports isolated display; otherwise the same offline file if artifact delivery satisfies acceptance. HTML is a review surface, not a native application, screenshot, functional test or pixel-parity receipt. No generic compiler, parallel frontend, hand-translated markup, forced framework or universal viewport. Project owners select supported compiler/exporter, state, layout, assets and stricter restrictions.

## Resolve → reuse or render → verify → present

| Decision | Minimum action |
| --- | --- |
| Resolve | Pin repository/ref/full commit, applicable rules/profile, requested screen or component, full or accepted partial coverage, state/fixture, viewport, theme and scale when relevant. Keep one acceptance contract. Distinguish artifact delivery, visual observation and native/interaction proof. Use deterministic source-defined synthetic state or existing empty state; no private production data or invented behavior. Use the smallest view that fully answers the request. |
| Reuse | Check actual presentation/delivery capability and look for an available matching verified artifact before probing a compiler or transferring source. Match source, exporter, dependency/asset, fixture, viewport/theme/scale and coverage identities, and verify artifact bytes. Reuse only if its evidence meets current acceptance; historical or mismatching input cannot be relabeled current. |
| Prepare | If regeneration is needed, check authorized executor, trusted existing project compiler/exporter, compatible dependencies and resource bounds before bulk transfer. A capability probe is not a dependency closure or build. Resolve original entry, parent layout, import closure, styles/tokens, fonts/icons/assets and typed or source-owned fixture semantics. Bind exact required inputs to independently observed pinned source metadata; transfer only missing or changed inputs in bounded batches using authorized routes. A digest proves identity, not safety. |
| Render | Compile original frontend components or use direct source-owned static export on an eligible executor; use the existing locked or explicitly authorized toolchain. Preserve visual layout, asset identity and state semantics. Keep application effects inert; isolate native IPC, backend, network, files, devices, accounts, resource preparation and engine execution. A static export needs no script. Mark unsupported native or engine regions honestly; never fake a canvas, substitute icons or silently downgrade full coverage. |
| Verify | Check actual source/state/coverage, expected nonempty output, self-contained assets, inert application actions, isolation and exact written/transferred bytes. Observe the rendered presentation if required and supported; compilation and checksums alone do not establish visibility, clipping or fidelity. Check the requested viewport, primary layout/proportions, type, colors, assets, state and critical controls against source and any matching accepted baseline. Distinguish an actual defect from an unobserved condition. |
| Present | Deliver one clean HTML artifact: UI only, with necessary isolated fixture/scenario navigation if applicable. Keep technical receipt metadata nonvisual and non-sensitive, and record the final artifact digest outside its hashed bytes. State material limitations in chat; do not imply the user saw it or that the offline file was rendered. |

## Safety, limits and recovery

- A preview request authorizes only the eligible artifact, not production edits, installation, native/localtest, CI, deployment or external/private-source transfer. Preserve project and host restrictions, licenses, and data boundaries. Use only approved transfer routes and temporary cleanup scope. No new service, persistent cache, credential relay or automatic synchronization.
- Verify executable source and dependencies before invocation, including build hooks, SSR and imports; require actual executor isolation from unrelated credentials/data and unauthorized side effects, with finite host-appropriate time, memory and I/O bounds. Reuse adequate existing host controls; do not invent a runner. Browser sandbox/CSP and import allowlists do not isolate compiler-host execution. If adequate trust, isolation or resource limits are unavailable, stop.
- Missing exact source/transfer or incompatible compiler/export: report `PREVIEW_BLOCKED_SOURCE` or `PREVIEW_BLOCKED_CAPABILITY` and the precise unmet prerequisite. For permission/isolation, stop the affected action. Never reconstruct current UI, generate a fake screenshot or substitute a concept as completion. Partial is permitted only within already accepted or separately approved coverage; disclose omitted layout/assets, fallback font and static lifecycle as applicable.
- Mismatching fixture/dependency/asset: resolve from its owner; do not invent an equivalent. Timeout, compilation or integrity failure: retry only the affected step after new deciding evidence resolves the cause, within authorization and bounds. Reuse verified inputs. No blind retries, automatic installs or CI substitutes.
- If inline display is unavailable, deliver the same verified offline artifact when acceptable. If observed presentation is required and unavailable, report the unverified/blocked requirement; do not call it a visual PASS.

## Acceptance and evidence

Record repository/ref/full SHA, screen/state and fixture identity, viewport/theme/scale where applicable, coverage and source identities, exporter/dependency/toolchain identity, artifact digest and material limitations. Use the existing evidence policy; no new mandatory report or receipt schema. Preserve these independent observations:

- Source inspected and exact inputs admitted; compiler capability observed, if needed.
- Frontend compiled/exported; output integrity checked; delivery observed.
- Actual browser/presentation observed; visual fidelity checked against applicable acceptance.
- Interaction/native acceptance observed only on the matching permitted target.

Report only obtained proof; mark unavailable or held checks `NOT_EXECUTED` or unverified. Artifact delivery may be complete while visual/native proof is not. A source hash, successful compilation, offline file, historical observation or generated mockup is not proof of current rendered fidelity. A visual observation does not prove keyboard, scrolling, native effects or user acceptance. When a material design review needs further correction/observation, use the existing Adaptive Optimization decision with matched state, viewport, theme, scale, assets and relevant environment. Keep the best admissible result; reject lost required controls or behavior even if the image looks better. Reobserve only affected scope when authorized and useful. Stop at accepted coverage or the exact blocker, not an arbitrary iteration quota.

This procedure is framework-neutral; a project-specific exporter, successful host execution, installation, adoption and behavioral efficacy are separate facts.

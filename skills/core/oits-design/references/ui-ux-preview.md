# UI/UX Preview — Source-grounded HTML

**Purpose:** let the user see the implemented application UI in ChatGPT during development, without building or running the native application on their PC. Make the next design decision easier. This is a visual aid, not an emulator, test framework or native acceptance gate.

Use for explicit implemented-UI preview or a source-grounded visual check in the authorized task. Prefer the project UI owner's procedure. Keep the current primary Skill; skip preview execution for concept-only work, unrelated changes or instruction maintenance.

## Contract

Produce a clean, self-contained HTML preview (`HTML_SOURCE_PREVIEW`) from original UI components, layout, styles, icons, fonts and representative state, as far as the available source supports. Show it inline when supported, otherwise provide an immediately openable HTML file. Use existing components, never AI-reconstructed lookalikes. Select the smallest useful view; native behavior, engine content and backend effects are not required for visual development.

## Resolve → reuse or render → verify → present

1. **Resolve:** read applicable rules and the UI owner. Identify the requested view, state and project viewport; use established theme and scale. Pin the source revision when available. Separate ordinary visual review from explicitly required latest/full or native acceptance.
2. **Reuse:** use a suitable verified existing HTML artifact before checking tools or transferring source. If it needs updating, reuse matching source and assets from an available attachment, approved snapshot or checkout; fetch only missing/changed inputs. Check source identities against the selected revision as available. Follow the project's existing source admission procedure; do not invent a second manifest, receipt, checkpoint or cache.
3. **Render:** use the project's existing frontend export or compile the actual components in a supported environment. Prefer an available compatible compiler/runtime (including bundled compiler assets when the project permits them). Do not require a full application build, full checkout, installation, native engine or PC-local execution just to view UI. Preserve real layout, CSS, icons and assets. Use deterministic source-owned synthetic state; keep effects inert. Omit unavailable engine regions and disclose material font or layout limitations rather than inventing them.
4. **Verify:** check the output is nonempty, self-contained, matches the intended source/view/state, preserves important controls and has no unauthorized effects. Use a supported render observation when feasible; check hierarchy, proportions, alignment, clipping and consistency. For ordinary preview delivery, a missing browser or failed screenshot is not a blocker if the HTML artifact is valid. Do not claim visual observation, interaction or native proof that was not obtained.
5. **Present:** show only the UI and necessary scenario navigation. Provide the artifact in the same turn; report actual source revision, coverage and material limitations briefly in chat. Keep any project-required technical metadata nonvisual. Reuse this preview for the next UI decision; regenerate only affected views after relevant changes.

## Graceful fallback — preserve useful preview availability

Choose the simplest available route that preserves useful source fidelity:

- Reuse a current artifact, or an older artifact whose complete render inputs, fixture, coverage and presentation conditions are verified equivalent. Preserve the original render revision; do not claim a new compile.
- Use verified matching bytes from earlier snapshots to complete the current source. Never silently mix incompatible revisions or fabricate missing components.
- If current source or its exporter cannot run, use a verified earlier artifact, or compile a coherent previous source snapshot with its own compatible exporter and state. Label its actual origin and differences; unverified equivalence means historical, not current. Use this fallback when earlier versions or partial views are accepted or freshness/full coverage is not mandatory.
- If a strict latest/full result remains unavailable, report that limitation and deliver any authorized useful fallback as supplemental context. If no verified artifact or coherent executable source is available, report the exact missing prerequisite (`PREVIEW_BLOCKED_SOURCE` or `PREVIEW_BLOCKED_CAPABILITY` as applicable). Ask for only the minimum missing source package or tool capability, not a full project by default.

## Safety, limits and recovery

- Respect project permissions, privacy, licenses and holds. A preview does not authorize product edits, release, dependency installation, CI, held tests or external/private-source transfer. Use only approved storage and transport; no new persistent cache, service or credential relay.
- Verify trusted executable source/dependencies, including build hooks and SSR, before execution. Use existing authorized executor isolation, bounded time/memory/I/O and offline inert presentation; browser CSP/sandbox does not isolate compiler-host execution. Stop unsafe execution but retain safe independent artifact delivery. No new runner or weakened host boundary.
- Diagnose the actual failure and reuse valid inputs. Retry only the affected step with new deciding evidence within existing limits. Do not keep retrying an unavailable renderer, silently downgrade required coverage or replace implemented UI with a mockup.

## Acceptance and evidence

The ordinary result is a usable source-derived preview for the next design decision. Keep source origin, requested view/state, coverage and material differences traceable using existing project metadata; verify artifact integrity and additional identities where needed for reuse or stronger acceptance. Do not force a new report format, digest ritual, browser screenshot or native proof on every preview.

Compilation, delivered HTML, observed visual appearance and interaction/native acceptance are distinct. Disclose unavailable observations; a historical preview, source hash or compiled artifact does not prove current pixel fidelity. If actual visual observation is explicitly required, deliver the valid artifact if acceptable but report the unmet observation. For material UI corrections, use existing Adaptive Optimization with comparable state, viewport, theme, scale and relevant assets; reject lost required controls, reobserve affected views where feasible, and stop when the preview answers the design question. Effective host loading and behavioral gains require separate evidence.

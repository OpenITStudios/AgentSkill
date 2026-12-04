# Source-Grounded UI Preview in ChatGPT

**Status:** conditional OpenITStudios reference, not an installed Skill, automatic distribution or browser runtime. Use only on explicit requests to see an implemented UI. Each target's existing UI owner selects the supported source-native frontend/export procedure, fixture, viewport and permissions. Discussion and redesign remain distinct from current-UI preview.

## One delivery method: HTML_SOURCE_PREVIEW

Deliver one self-contained, isolated HTML review artifact inline when supported, otherwise as an offline HTML file. It is a source-grounded visual review, not an application screenshot, native execution or pixel-parity receipt. No second product frontend or generic preview engine.

### PIN → READ → COMPILE OR EXPORT → PRESENT → DISCLOSE

1. **PIN.** Identify the selected repository, branch, exact HEAD, current rules, profile, local policy and relevant UI owner; never silently use the default branch. Identify requested page, state and viewport.
2. **READ.** Resolve actual production visual components, CSS/tokens, approved fonts/icons/assets, dependencies and relevant conditional states. Use existing typed synthetic fixtures or source-defined empty state; never private production data. Reuse a matching verified artifact when source, dependencies, fixture and viewport identities agree. Older artifacts are historical, not current.
3. **COMPILE OR EXPORT.** Prefer the existing source-native frontend compiler or direct source-owned static export, with permitted tools and dependencies. Use actual components/styles/assets, not a hand-translated replica. Isolate frontend-only rendering from native IPC, network, files, accounts, devices, external resource preparation and engine execution; mark unsupported native canvases or engine-owned regions unavailable. A partial preview may compile/export a supported original component subset with a declared fixture and explicit limitations, only when the user accepts partial coverage. For native-only or unsupported UI frameworks, do not invent an HTML substitute: report the missing capability. Compilation is not browser/native testing. No automatic install, CI, deployment, localtest or production source mutation.
4. **PRESENT.** Deliver one HTML artifact with embedded assets and no external dependencies or live service calls. Keep application actions inert; optional fixture/scenario navigation must be isolated from application effects. A static export needs no script. Use an actual supported isolated rendering surface or offline file; do not assume inline availability.
5. **DISCLOSE.** Record exact source SHA, page, fixture, viewport, source coverage, artifact identity, method and actual missing regions, font or rendering differences. Separate source review, frontend compilation/export, browser observation and native acceptance; report only observed results. A generated artifact is not proof that the user viewed it.

## Failure and preservation

- Missing required source, unsupported export/compiler or permission: stop the affected preview with the exact blocker (`PREVIEW_BLOCKED_SOURCE` or `PREVIEW_BLOCKED_CAPABILITY`). Do not manually reconstruct current UI, generate a fake screenshot, substitute icons, invent records or claim parity.
- No inline renderer: deliver the same offline HTML artifact if available; if neither output is feasible, disclose the limitation. Do not substitute a concept or text-only result as a completed preview.
- Preserve local UI contracts, privacy, asset licensing, approved source scope and test/native holds. Do not require local-PC testing merely for a preview or override a stricter local rule. A preview request authorizes an artifact, not changes to production UI.
- A source-native frontend-only compiler, including a bounded original-component static export, is a conditional capability, not a universal toolchain requirement. Each product owns its actual implementation and acceptance.

## Receipt and acceptance

```yaml
method: HTML_SOURCE_PREVIEW
repository: owner/repo
branch: selected-branch
sha: exact-40-hex-commit
page: implemented-page
fixture: documented-source-fixture
viewport: widthxheight
source_coverage: [inspected-paths]
artifact_identity: observed-digest-or-NOT_VERIFIED
frontend: NOT_EXECUTED
browser: NOT_EXECUTED
native: NOT_EXECUTED
limitations: [actual-missing-or-unverified-regions]
```

Acceptance: deliver a visible or offline HTML artifact derived from original source with traceable identity and explicit limits. If source-native generation cannot be completed, report the blocked or explicitly partial result; do not claim completed preview. Actual visual fidelity requires matched visual observation. A central reference is not proof of downstream adoption, host loading or successful execution.

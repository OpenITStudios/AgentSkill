# UI/UX — Product Judgment and Visual Craft

Read for substantial UI design, implementation or critique when local procedures are insufficient. Use the same acceptance contract and methods; this is Design-owned guidance, not a second Skill, a prescribed style, installer or workflow. Do not load it for backend work, unrelated game/asset design or a settled bounded change. After identifying the task, focus on the relevant sections below; do not require a separate artifact or repeat the entire critique for a small in-scope correction.

## Choose the appropriate interface

Start with actual users, principal task, frequency, input/space constraints, mistake cost and product conventions. Inspect existing screens, components, tokens, content and behavior. For material decisions, form one compact task trace: entry/context → target/object → action → visible result → recovery. Identify what must remain visible during work, what may move out of sight and what must not change. Preserve approved identity, behavior and factual copy; distinguish refinement from authorized redesign. Resolve consequential uncertainty through the existing readiness rule.

| Context | Design emphasis |
| --- | --- |
| Desktop tool, editor, IDE, operational app | Workspace and content first; compact but legible controls; stable placement, selection, keyboard, shortcuts, resizing and high-frequency actions. Use toolbar, inspector, list/table, canvas or split view only for a real job. |
| Web product or mobile workflow | Clear task path, responsive priority, touch/keyboard access, progressive disclosure, predictable navigation and recovery. |
| Landing page, portfolio or editorial | Clear message and reading sequence; expressive art direction, typography, imagery and whitespace when they reinforce the subject and desired action. |

A hybrid uses the appropriate pattern per surface. Do not impose a marketing hero on a tool or desktop density on a phone. A dashboard is justified by a real monitoring or decision task, not by the word app. Familiar interaction is often better than novelty.

## Decide the layout and visual language

Before styling, arrange real content and controls by working/reading order, importance and relationships. Choose a dominant work region or message, then allocate remaining space to navigation, commands and context. These are conditional decision aids, not mandatory components.

| User need | Prefer | Avoid |
| --- | --- | --- |
| Browse/select comparable records | List or table with aligned fields; detail on selection if needed | Repeated cards that obscure comparison or require extra clicks |
| Edit selected object while seeing it | Main canvas/editor plus contextual inspector; scoped toolbar | Separate page for frequent edits, duplicated global controls |
| Move among peer tasks or views | Existing tabs or navigation with clear active state | Nested sidebar/tab hierarchy without distinct destinations |
| Temporary independent decision | Inline control or focused dialog according to scope | Nested dialogs, modal interruption for ordinary actions |
| Monitor actual work | Contextual status, progress or relevant log | Dashboard or decorative metrics without a monitoring task |

Choose command scope (application, view, selection or item); place common actions near their target and reveal secondary actions without removing keyboard discoverability. A single-view app may need no navigation shell. Keep the primary task operable at constrained sizes; collapse, resize or relocate secondary regions rather than shrink all text. Define scroll ownership, minimum useful region size, wrapping/truncation with access to full content and overflow behavior. Check narrow and wide windows, zoom/scaling, long labels and realistic empty/dense data when permitted. Reuse platform resizing/layout primitives; add no pane just to fill space.

### Establish visual direction and references

Preserve the existing design system in refinement. For a new or authorized replacement design, derive a specific visual character from the product, audience and content. If the direction is uncertain, inspect suitable original product/platform examples or user-provided references: identify the relevant region, its hierarchy, proportions, grouping and interaction; transfer the useful relationship, not the entire appearance. Compare unlike references only when they solve the same task. Do not invent a reference you have not seen, import another product's identity/assets, or send private material to an external service without authority. An explicitly requested fidelity target is different from inspiration: preserve its approved visual decisions or resolve conflicts.

Before detailed styling, settle the dominant region, secondary regions and visual emphasis using real content. For material alternatives compare a low-detail composition first; where permitted, judge a specimen in context rather than a list of adjectives. Convert direction into concrete type, spacing, color, component and layout decisions using the current tokens. For new work without tokens, choose a small coherent starting scale (for example 4/8/12/16/24/32 CSS px spacing), not a universal requirement; adjust to task, platform, scaling and accessible targets. Record only accepted decisions at the existing owner; optional DESIGN.md may explain intent and reference normative tokens, never duplicate them by default.

- **Typography:** assign roles before sizes. Use a few distinct levels of size, weight and contrast; reduce secondary emphasis before enlarging everything. Keep meaningful labels and semantic headings even when visual weight differs. Check actual font availability, line height, readable measure for prose, truncation, baselines and numeric alignment; avoid tiny/faint text, unnecessary uppercase and gratuitous font mixing.
- **Spacing and proportion:** distinguish internal padding, related-item gaps and section separation. Align repeated edges, baselines, controls and columns; assess the entire view, not isolated components. Correct small optical imbalances (icon shapes, apparent centers, asymmetric text) without arbitrary one-off styles. Allocate useful workspace before chrome; reduce wasted space without reducing legibility or hit areas. Density follows task frequency and input, not a fixed grid.
- **Color and depth:** choose tokens by semantic role, not a coincidentally matching color. Distinguish surfaces, text, accent, selection, status and danger. Reserve strong emphasis for important content/actions; use the least distracting boundary that still separates regions (space, surface, separator or elevation). Preserve non-color state cues and contrast across supported themes and interaction states.
- **Controls, icons and imagery:** related controls share geometry, alignment and interaction grammar; distinguish primary/secondary/destructive roles by treatment, not arbitrary size changes. Use familiar icons from the existing set with consistent apparent size and stroke; label unfamiliar or important commands. Keep decoration distinct from actionable content. Use subject-relevant, authorized imagery at its intended scale; do not invent data, claims or filler illustrations.
- **Motion:** use it to explain transitions, feedback or spatial continuity. Respect reduced-motion and actual platform/resource limits; avoid automatic perpetual effects, layout churn and costly visual treatments with no user benefit.

## Design the interaction, not just the happy path

Walk the task trace with realistic content and state. At each action check discoverability, target, consequence, feedback and recovery; eliminate needless steps, repeated entry and memory burden without removing safeguards. Use precise action labels and recognizable native/existing accessible controls. Keep navigation, terminology and state consistent. Progressive disclosure hides secondary detail, not essential actions or context. For expert workflows, prefer existing shortcuts, visible command equivalents and preserved work context; do not assume users know hidden gestures.

Cover applicable empty/no results, loading, ready, focus/hover/selected, disabled, validation error, success, partial failure, cancellation and recovery. Explain unavailable actions when the reason matters. Keep stable layout and existing valid content during updates where appropriate; distinguish no data, no matches and failure. Do not fake progress, hide stale data as current or report success before the relevant effect is confirmed. Scope pending actions to their target; prevent accidental duplicate effects and handle late/stale responses. Give actionable errors near the affected control, preserve valid input, and use summary/focus guidance for multi-error forms when useful. For destructive effects, show scope and provide appropriate confirmation or undo. Keep visible keyboard focus distinct from selection and restore focus logically after removal/dialog closure; support predictable tab order, composite keyboard conventions, accessible names, labels, non-color cues, screen-reader semantics and reduced motion. For web UI subject to WCAG 2.2 AA, use the applicable criteria (including ordinary text contrast 4.5:1, large text 3:1, applicable non-text contrast 3:1 and target-size requirements with defined exceptions); do not claim compliance from source inspection or these checks alone.

For AI/automation surfaces, set realistic capability expectations; show mode, target, permission, relevant progress, result and uncertainty. Keep proposed, running, persisted and verified effects distinct. Make correction, dismissal, cancellation and recovery easy where supported; do not imply cancellation reverses a completed action. Show only observable activity, never fabricated stats or certainty. Preserve confirmation and security boundaries.

## Recognize generic design and improve the cause

Inspect the actual interface at whole-view scale and at normal reading/working size. Diagnose the cause before polishing; do not apply a style blacklist.

| Observed symptom | First useful correction |
| --- | --- |
| Every panel or button competes for attention | Establish actual priority; quiet secondary surfaces/actions, retain readable labels and required status cues. |
| Excess borders, nested cards, badges, glow or gradients | Remove redundant containers/decorations; keep boundaries that clarify actual groups, layers, state or interaction. |
| Crowded workspace or awkward empty regions | Reallocate space to the task, align related regions, consolidate duplicate chrome; preserve usable controls and justified breathing room. |
| Uneven controls, awkward icon placement or noisy type | Normalize related control geometry and semantic text roles; inspect optical alignment, actual font/icon rendering and meaningful variation. |
| Generic appearance despite consistent styling | Change the composition or subject-specific visual emphasis within scope, not just palette/radius. |

Use a useful card, expressive hero, imagery or accent when justified. Restraint is not blandness; originality is not a reason to break usability. For material alternatives use Adaptive Optimization on distinct layouts/interaction mechanisms, including no change. Compare the same tasks, content and constraints; reject style regressions and retain the best admissible candidate.

## Carry intent into implementation

Developing or the local implementation owner retains one primary Skill. Reuse the actual components, tokens, content, event/state contracts and platform capabilities; preserve approved layout and behavior. For Rust/Tauri/Svelte projects, when applicable, respect window/webview and native interaction boundaries, existing reactive state and semantic controls, IPC permissions, cancellation, errors and resource limits. Keep backend effects separate from visual state; map real asynchronous outcomes to UI feedback. Address relevant accessibility/reactivity warnings instead of suppressing them to silence checks; use existing CSS layout and semantic component primitives. Avoid unnecessary polling, re-renders, expensive motion and speculative performance abstractions; profile real bottlenecks before claiming gains. Do not mandate this stack, install a library, introduce a design-system framework or change backend architecture solely to satisfy aesthetic preference. For unavailable assets or unsupported behavior resolve the material trade-off rather than silently fake parity.

Use an actual authorized render, preview, screenshot or native observation when available and appropriate. Follow the project's existing UI proof procedure; a concept image is not an implemented UI screenshot. Do not construct a lookalike and claim source parity or bypass holds to obtain a preview.

## Critique and acceptance

Derive applicable criteria before judging; report concrete findings with location/state, expected behavior, observed evidence, impact and smallest meaningful correction. Use this compact review lens inside the existing acceptance pass, not a second mandatory review or numerical beauty score.

| Lens | Check against actual result |
| --- | --- |
| Task fit | Main task is discoverable and efficient; no invented features or redundant steps. |
| Hierarchy and craft | Primary information/action reads first; typography, alignment, spacing, density, contrast and layering support the task. |
| Identity and consistency | Fits product and approved style; components, language and states agree across affected surfaces. |
| Interaction and access | Relevant states, keyboard/focus, labels, navigation, resizing, errors and recovery work as required. |
| Preservation and feasibility | Actual controls/behavior/data contracts are preserved; platform and performance constraints respected. |

Inspect the actual primary view and material contrasting states at relevant window sizes/themes when permitted. For visual quality, identify the intended focal order, what actually attracts attention, misaligned edges, unclear groups and inconsistent controls; inspect actual rendered pixels/geometry rather than trusting declared CSS. Compare baseline and candidate with equivalent content, viewport, assets and task. Trace each claimed improvement to the affected rendered element or observed interaction; source can establish structure, not its rendered/native outcome. Prioritize blocked/unsafe tasks, recurring friction and material visual defects before optional polish. A more attractive appearance is not evidence of easier use; neither aesthetics nor usability may silently replace the requested quality criterion. For usability walk the task (including recovery), distinguish heuristic judgment from user observation, and use available task completion/errors/steps/time rather than invented scores. Automated accessibility checks, screenshot diffs and source review complement but do not establish human usability or native acceptance. Mark unavailable required observations unverified and apply SOP completion. Use targeted refinement only for material remaining defects or deciding alternatives; no unrequested redesign, forced localtest, cloud substitute or new evaluation infrastructure.

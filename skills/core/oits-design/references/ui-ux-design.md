# UI/UX — Product Judgment and Visual Craft

Read for substantial interface design, redesign, implementation or critique when the existing domain procedure does not sufficiently cover the decision. Use the same acceptance contract and existing methods. This is Design-owned guidance, not a second Skill, a prescribed style, an installer or another workflow. Do not load it for backend work, unrelated game/asset design or a settled bounded change.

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

Choose visual direction from the product and audience, not generic adjectives. Preserve the existing design system in refinement. For new or authorized replacement designs, choose a specific visual character derived from the subject, with coherent expressive emphasis where appropriate. Translate direction into hierarchy, type roles, spacing, semantic colors, surfaces, geometry and motion; use existing tokens/components and platform patterns first. For an unresolved material layout choice, compare a low-detail alternative before expensive styling; a wireframe or specimen is optional, not another required deliverable. Record accepted decisions at their existing owner; an optional DESIGN.md may explain intent and reference normative tokens, never duplicate them by default.

- **Typography:** distinguish title, section, control, data and supporting text through a coherent scale, weight, line height and contrast. Readability beats fashionable type; avoid overusing uppercase, faint labels or tiny text. Align numeric data and use units/formatting suited to comparison.
- **Spacing and proportion:** use tighter gaps within groups and stronger separation between groups. Distinguish padding inside controls from gaps between groups. Align shared edges, baselines, repeated controls and table columns; check visual weight and negative space across the whole view, not each component alone. Give the main workspace room, secondary chrome less. Select density from task frequency, legibility and input size, not a mandatory grid or radius.
- **Color and depth:** assign roles to surfaces, text, accent, selection, status and destructive actions. Use emphasis sparingly so important changes are visible. Make layers distinguishable with appropriate boundaries, contrast or elevation; color alone must not communicate state. Check active theme(s), focus, hover and selected states.
- **Iconography and imagery:** use an existing coherent icon set and recognizable metaphors; label unfamiliar or important actions. Use imagery when it clarifies the product, subject or content; respect rights, asset availability and original identity. Do not invent data, product claims or decorative illustrations to fill space.
- **Motion:** use it to explain transitions, feedback or spatial continuity. Respect reduced-motion and actual platform/resource limits; avoid automatic perpetual effects, layout churn and costly visual treatments with no user benefit.

## Design the interaction, not just the happy path

Walk the task trace with realistic content and state. At each action check discoverability, target, consequence, feedback and recovery; eliminate needless steps, repeated entry and memory burden without removing safeguards. Use precise action labels and recognizable native/existing accessible controls. Keep navigation, terminology and state consistent. Progressive disclosure hides secondary detail, not essential actions or context. For expert workflows, prefer existing shortcuts, visible command equivalents and preserved work context; do not assume users know hidden gestures.

Cover applicable empty/no results, loading, ready, focus/hover/selected, disabled, validation error, success, partial failure, cancellation and recovery. Explain unavailable actions when the reason matters. Keep stable layout and existing valid content during updates where appropriate; distinguish no data, no matches and failure. Do not fake progress, hide stale data as current or report success before the relevant effect is confirmed. Scope pending actions to their target; prevent accidental duplicate effects and handle late/stale responses. Give actionable errors near the affected control, preserve valid input, and use summary/focus guidance for multi-error forms when useful. For destructive effects, show scope and provide appropriate confirmation or undo. Keep visible keyboard focus distinct from selection and restore focus logically after removal/dialog closure; support predictable tab order, composite keyboard conventions, accessible names, labels, non-color cues, screen-reader semantics and reduced motion. For web UI subject to WCAG 2.2 AA, use the applicable criteria (including ordinary text contrast 4.5:1, large text 3:1, applicable non-text contrast 3:1 and target-size requirements with defined exceptions); do not claim compliance from source inspection or these checks alone.

For AI/automation surfaces, set realistic capability expectations; show mode, target, permission, relevant progress, result and uncertainty. Keep proposed, running, persisted and verified effects distinct. Make correction, dismissal, cancellation and recovery easy where supported; do not imply cancellation reverses a completed action. Show only observable activity, never fabricated stats or certainty. Preserve confirmation and security boundaries.

## Recognize generic design and improve the cause

Inspect the actual interface rather than enforcing a style blacklist. Challenge generic composition, identical containers around unrelated content, gratuitous badges, gradients, glass, glow, decorative icons, filler copy, unneeded dashboards, oversize chrome, tiny muted labels and repetitive cards. Ask what job each element serves, why its prominence fits, and whether a simpler treatment keeps the intended identity and function. Keep a card for genuinely separate content, a status badge for meaningful status, or expressive type/imagery when justified. Restraint is not blandness; originality is not a reason to break usability.

Diagnose before polishing: if the canvas is crowded, remove or relocate unrelated chrome rather than shrink controls; if comparison is slow, align labels/values before changing colors; if hierarchy is flat, adjust relative emphasis and grouping before adding badges; if the screen looks generic, revise composition and subject-specific details rather than merely switch palettes. Retain justified cards, strong imagery or expressive heroes for appropriate content. For material alternatives use Adaptive Optimization on distinct layouts or interaction mechanisms, including no change; compare against the same tasks, content and constraints, retain the best admissible candidate and reject style changes that regress function.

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

Inspect the actual primary view and material contrasting states at relevant window sizes/themes when permitted. Compare baseline and candidate with equivalent content, viewport, assets and task. Trace each claimed improvement to the affected rendered element or observed interaction; source can establish implementation structure, not its rendered/native outcome. Prioritize blocked/unsafe tasks, recurring friction and material visual defects before optional polish; aesthetics cannot offset a required failure. For usability walk the task (including recovery), distinguish heuristic judgment from user observation, and use available task completion/errors/steps/time rather than invented scores. Automated accessibility checks, screenshot diffs and source review complement but do not establish human usability or native acceptance. Mark unavailable required observations unverified and apply SOP completion. Use targeted refinement only for material remaining defects or deciding alternatives; no unrequested redesign, forced localtest, cloud substitute or new evaluation infrastructure.

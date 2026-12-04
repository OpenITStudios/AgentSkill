# UI/UX — Product Judgment and Visual Craft

Read for substantial interface design, redesign, implementation or critique when the existing domain procedure does not sufficiently cover the decision. Use the same acceptance contract and existing methods. This is Design-owned guidance, not a second Skill, a prescribed style, an installer or another workflow. Do not load it for backend work, unrelated game/asset design or a settled bounded change.

## Choose the appropriate interface

Start with who uses it, what they are trying to accomplish, frequency, available space/input, consequence of mistakes and existing product conventions. Inspect real tasks, content, screens, components, tokens and interaction behavior before inventing a layout. Determine the principal job and the highest-priority action or information. Preserve explicitly approved behavior, identity and factual copy; distinguish refinement from an authorized redesign. If a consequential design choice remains unresolved, follow the existing readiness rule.

| Context | Design emphasis |
| --- | --- |
| Desktop tool, editor, IDE, operational app | Workspace and content first; compact but legible controls; stable placement, selection, keyboard, shortcuts, resizing and high-frequency actions. Use toolbar, inspector, list/table, canvas or split view only for a real job. |
| Web product or mobile workflow | Clear task path, responsive priority, touch/keyboard access, progressive disclosure, predictable navigation and recovery. |
| Landing page, portfolio or editorial | Clear message and reading sequence; expressive art direction, typography, imagery and whitespace when they reinforce the subject and desired action. |

A hybrid uses the appropriate pattern per surface. Do not impose a marketing hero on a tool or desktop density on a phone. A dashboard is justified by a real monitoring or decision task, not by the word app. Familiar interaction is often better than novelty.

## Decide the layout and visual language

Before styling, arrange real content and controls by importance, reading/working order and relationships. Make the main workspace or message immediately distinguishable. Group related items by proximity, alignment and shared structure; separate only distinct regions. Place frequent controls near their target. Remove redundant navigation and information before reducing necessary content. Check the smallest supported viewport/window and realistic long, sparse and dense content; do not shrink everything to fit.

Choose visual direction from the product and audience, not a generic adjective. Preserve the current design system for refinement. For new design or authorized redesign, define a concise rationale, primary hierarchy, typography roles, spacing rhythm, semantic color roles, surfaces, component geometry and motion. Use existing CSS/tokens/components and established platform patterns first; choose coherent values rather than independent arbitrary ones. Record new decisions at the actual design-system owner when necessary. An optional DESIGN.md can describe intent and refer to existing normative tokens; do not create it or another token store simply because one is absent.

- **Typography:** distinguish title, section, control, data and supporting text through a coherent scale, weight, line height and contrast. Readability beats fashionable type; avoid overusing uppercase, faint labels or tiny text. Align numeric data and use units/formatting suited to comparison.
- **Spacing and proportion:** use tighter gaps within groups and stronger separation between groups. Align edges, baselines and repeated controls; give the main workspace room, secondary chrome less. Set density by actual work and target size, not a mandatory grid or card radius.
- **Color and depth:** assign roles to surfaces, text, accent, selection, status and destructive actions. Use emphasis sparingly so important changes are visible. Make layers distinguishable with appropriate boundaries, contrast or elevation; color alone must not communicate state. Check active theme(s), focus, hover and selected states.
- **Iconography and imagery:** use an existing coherent icon set and recognizable metaphors; label unfamiliar or important actions. Use imagery when it clarifies the product, subject or content; respect rights, asset availability and original identity. Do not invent data, product claims or decorative illustrations to fill space.
- **Motion:** use it to explain transitions, feedback or spatial continuity. Respect reduced-motion and actual platform/resource limits; avoid automatic perpetual effects, layout churn and costly visual treatments with no user benefit.

## Design the interaction, not just the happy path

Walk the primary task from entry to completion: what is visible, what action is possible, what changes, how the user knows it happened and how they recover. Use precise action labels and immediate useful feedback. Prefer recognizable native or existing accessible controls rather than reimplementing semantics, keyboard and focus. Keep navigation, terminology and state consistent. Progressive disclosure hides secondary detail without hiding essential actions or context.

Cover only applicable states: empty/no results, loading, ready, focus/hover/selected, disabled, validation error, success, partial failure, cancellation and retry/recovery. Explain disabled or unavailable actions when the reason matters; do not silently fail or indicate success before persistence. Preserve input/selection where safe; distinguish destructive effects and offer appropriate confirmation or undo. Keyboard tab order, focus return, accessible names, labels, non-color cues, screen-reader semantics and reduced-motion behavior are functional requirements where relevant. For web UI subject to WCAG 2.2 AA, use the applicable criteria (including ordinary text contrast 4.5:1, large text 3:1, applicable non-text contrast 3:1 and target-size requirements with defined exceptions); do not claim compliance from source inspection or these checks alone.

For AI/automation surfaces, make current mode, permission, target, progress, errors, stop/cancel and actual result clear when relevant. Distinguish proposed, running, persisted and verified effects; no fake stats, invented activity or fabricated success. Preserve confirmation and security boundaries.

## Recognize generic design and improve the cause

Inspect the actual interface rather than enforcing a style blacklist. Challenge generic composition, identical containers around unrelated content, gratuitous badges, gradients, glass, glow, decorative icons, filler copy, unneeded dashboards, oversize chrome, tiny muted labels and repetitive cards. Ask what job each element serves, why its prominence fits, and whether a simpler treatment keeps the intended identity and function. Keep a card for genuinely separate content, a status badge for meaningful status, or expressive type/imagery when justified. Restraint is not blandness; originality is not a reason to break usability.

Examples: an editor with cramped canvas and four decorative summary cards should prioritize editing space and relevant controls, not add more visual polish to the cards. A comparison screen should align comparable values, labels and units instead of giving each metric its own unrelated style. A marketing page may legitimately use expressive composition and a strong hero; do not flatten it into a utility panel. For material alternatives, compare distinct layouts against the same real tasks and constraints using Adaptive Optimization; retain the best admissible candidate, not the newest or most unusual.

## Carry intent into implementation

Developing or the local implementation owner retains one primary Skill. Reuse the actual components, tokens, content, event/state contracts and platform capabilities; preserve approved layout and behavior. For Rust/Tauri/Svelte projects, when already applicable, respect webview/window and native interaction boundaries, Svelte component semantics and existing reactive state, IPC permissions, cancellation, errors and resource limits. Do not mandate this stack, install a library, introduce a design-system framework or change backend architecture solely to satisfy aesthetic preference. For unavailable assets or unsupported behavior resolve the material trade-off rather than silently fake parity.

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

Inspect the primary view at relevant viewport/theme and at least the material contrasting state or edge case when evidence is permitted. For a visual issue, identify the specific element and compare the proposed fix to the baseline; for usability, walk the actual task and inspect interaction evidence. Automated accessibility checks, screenshot diffs and source review complement but do not establish human usability or native acceptance. Mark required observations unavailable as unverified; apply the SOP's completion decision, not a fabricated PASS. Use the existing targeted refinement loop only for material remaining defects or alternatives. Stop when scoped acceptance is met or proof/permission prevents further progress. No unrequested redesign, forced localtest, cloud substitute or new evaluation infrastructure.

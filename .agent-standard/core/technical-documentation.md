# OpenITStudios Technical Document Standard

## Scope and ownership

Apply this reference when authoring or reviewing a standalone technical document, including HTML reports, PRDs, specifications, audits, guides, research and handoffs. Do not load it for ordinary chat, routine source comments or unrelated work. Use the existing SOP and primary owner; this reference creates no new Skill, work lane, renderer or approval authority.

Preserve applicable project-owned content schemas, approved templates, renderers, evidence rules, accessibility requirements and delivery gates. Use the shared baseline for new documents without an established design contract and as review guidance for existing documents. An approved local visual contract is not automatically replaced. Resolve material conflicts with its owner before changing the output; separate design approval from write permission. Distinguish standalone documentation from a source-grounded preview of an implemented UI.

## Reader first

Before drafting, identify the reader, the task or decision they must complete, the required format/language, authoritative inputs, material unknowns and the expected outcome. Put purpose and decision-critical information first, then the explanation needed to act, then supporting technical detail. Do not force a cover, dashboard, summary, table of contents, appendix or empty section onto a short document.

- Use concise active sentences, one main idea per paragraph and consistent terms. Define unfamiliar terms at first use; preserve exact identifiers, versions, units and commands. Use English for new repository technical artifacts unless the approved audience or artifact language requires otherwise; set the actual document language.
- Make headings informative, use ordered steps for sequential actions, tables for comparable structured values, and diagrams only when they clarify relationships. Keep paragraphs comfortably narrow; do not shrink text to fit a fixed page or card.
- Define each rule or fact once at its semantic owner; refer back where necessary. A short overview may summarize a detail without repeating its full content. Preserve every material requirement, condition, exception and evidence limitation under the existing evidence policy.
- Keep evidence adjacent to the finding, requirement or explanation it supports. Use descriptive captions, stable identifiers and durable source references. Distinguish observed, inferred, proposed, illustrative and unverified content. Never turn missing execution into PASS or a hypothesis into a confirmed cause.
- Separate reader actions and outcomes from internal implementation details. Disclose optional detail when helpful, but never hide required actions, risks, proof limits or acceptance criteria behind a disclosure.

## Adaptive information structure

Choose only the sections needed by the reader; the sequence is a default, not a new semantic schema. Preserve established project structures and exact approved headings.

| Document purpose | Typical sequence |
| --- | --- |
| PRD | Overview → requirements → flow → specification → acceptance |
| Bug report | Problem and impact → expected/observed → evidence → reproduction → retest |
| Audit report | Conclusion and scope → findings → evidence and impact → recommendations/limits |
| Technical guide | Objective → prerequisites → steps → expected result → verification and recovery |
| Technical specification | Purpose → architecture/contract → behavior → constraints → acceptance |
| Progress report | Current status → completed → remaining/blockers → next action |
| Research report | Question → findings → comparison/trade-offs → conclusion → sources/limits |

For repeated findings, keep each finding self-contained. Do not separate screenshots or reproduction evidence from its finding merely to produce a visually uniform report. For complex documents, use internal navigation and stable section anchors rather than duplicating content. Group content by reader task, not by the order in which the agent collected it.

## Visual baseline — Modern Technical Editorial

Use a document-first layout: calm, neutral, legible and restrained. The central visual example is `docs/templates/technical-document.html` in [M-AgentSkill](https://github.com/OpenITStudios/M-AgentSkill). It is an illustrative reference, not a project schema or renderer. The following baseline is usable even when that example is inaccessible. Follow the example's character; adapt layout to real content and approved local contracts.

| Element | Baseline for new standalone HTML |
| --- | --- |
| Surfaces | White paper `#ffffff`, light neutral canvas `#f3f5f7` |
| Text | `#243142`; headings `#17334d`; secondary text `#526375` |
| Accent and borders | `#245e89`; subtle borders `#dce3ea`; quiet surface `#f5f8fa` |
| Typography | Native system sans-serif; monospace only for code, paths and logs |
| Body | 16px / 1.6 as default; 15–16px / 1.5–1.65 for practical adaptations |
| Hierarchy | Clearly distinct title, section and subsection levels; no decorative oversized headings |
| Reading measure | Aim for 65–80 characters per line in prose; allow wider tables and diagrams |
| Spacing | 4/8px base; use consistent 4, 8, 12, 16, 24, 32, 48, 64px steps where appropriate |
| Layout | Natural vertical flow; responsive columns only when they help comparison |
| Status | Restrained semantic color with visible text; no color-only distinction |
| Components | Heading, paragraph, list, table, figure, code, note, finding group, optional disclosure and navigation |

Use the smallest useful component. Avoid gratuitous gradients, emoji decoration, animations, repeated cards, decorative icon sets, nested containers and dashboard widgets. Do not add interactivity, dark mode, fixed page heights or persistent navigation unless it serves the reader or an approved contract. Avoid fixed-width layouts that clip data or require horizontal scrolling for normal prose.

## HTML output contract

For a new standalone HTML deliverable without a stronger local format contract:

- Use a single self-contained `.html` file with UTF-8, document title, appropriate `lang`, viewport, inline CSS and embedded required local media. Avoid CDN, remote fonts, tracking, remote scripts and runtime framework dependencies. Ordinary outbound source hyperlinks may remain links; the core document must be readable offline. Do not unnecessarily embed private, oversized or redundant assets.
- Use semantic HTML: `main`, meaningful heading hierarchy, `section`/`article` where appropriate, ordered/unordered lists, `figure`/`figcaption`, table headers/captions and unique stable IDs. Keep material text in the DOM and logical reading order; no image-only text or canvas-only document. Preserve domain-owned IDs and machine data when required; do not introduce an extra canonical JSON schema solely for HTML.
- Use meaningful links, appropriate alt text for informative images, keyboard-operable controls and visible focus. Target WCAG 2.2 AA contrast for text (4.5:1 normal, 3:1 large), and relevant non-text contrast/reflow requirements; do not claim conformance without sufficient review. Permit local scrolling of genuine wide tables/code where necessary, not entire-page overflow. Respect user zoom and reduced-motion preferences where relevant.
- Use native HTML disclosures for optional detail where sufficient. No JavaScript by default; approved interactive reports may use the smallest necessary offline script. Preserve canonical facts separately from mutable tester/user state when the local contract requires it.
- Escape untrusted text and attribute values; restrict untrusted URLs, sanitize any allowed rich markup and avoid executable input. Do not embed secrets or private evidence outside the authorized audience. Do not permit active remote content merely because it appears in a source document.
- Include print styles when print is a relevant consumer; default to print-friendly A4 for standalone documents. Keep headings with following text, repeat table headers when supported, avoid clipped figures and expose material collapsed details in the print path. Do not force physical page breaks or fixed heights at the expense of meaning. Print-media emulation is not verified pagination.
- Where an existing canonical source/renderer governs delivery, regenerate from that owner rather than hand-editing derived HTML. Do not substitute a generic HTML document when the requested domain renderer is unavailable. Preserve project workflow and actual proof boundaries.

## Quality and completion

Use the existing Understand → Solve → Verify → Close acceptance contract. Apply the following checks proportionately, not as a separate mandatory report or test suite.

| Check | Acceptance |
| --- | --- |
| Reader task | Purpose and next action/decision are identifiable; material information is not hidden. |
| Material conservation | Facts, requirements, IDs, units, exceptions and evidence survive the projection; legitimate exclusions are explainable. |
| Consistency | Terms, hierarchy, component use and visual baseline are consistent with approved local contracts. |
| Structure | Meaningful heading order, unique IDs, working internal navigation, readable semantic content and useful evidence captions. |
| Portability/security | Required content is available offline; no unintended network dependency, unsafe interpolation or data disclosure. |
| Visual/readability | Representative normal and long/dense content remains legible at desktop and narrow widths; no clipping, overlap or broken wrapping. |
| Print/interaction | Applicable print pagination, disclosures, keyboard controls and local state work as requested. |
| Proof | Distinguish static review, actual rendered inspection, executed checks, unverified behavior and approved acceptance. |

Use the smallest representative artifact and relevant checks that can falsify the claim. Actual visual, browser, print and interaction acceptance require matching observations when claimed; do not infer them from CSS, markup, mockups or unexecuted tests. Follow local holds and do not dispatch CI or demand an unauthorized execution surface. Report missing proof, and stop once the requested artifact is complete at the available evidence level.

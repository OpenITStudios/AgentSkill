# Architectural Decisions — AgentSkill v0.1.0

Historical decision record, not current instructions. Later accepted decisions and current canonical owners supersede earlier architecture and Skill-count statements; use the selected source revision for active policy. Earlier entries remain evidence of the decisions at their original time.

## ADR-001: Standards hub, not a new agent runtime
Decision: one source for shared instructions, core skills, SOP, static parity and normative cases. Project engines retain orchestration, rendering, native tests and domain semantics. Prevents duplicate control planes.

## ADR-002: Identical core, differing profiles
Decision: root `AGENTS.md`, `GITHUB_RULES.md`, `.agent-standard/core/*` and three shared `SKILL.md` are byte-identical in adopted repos. Each repo retains `.agent-standard/profile.json`, domain skills and permissions. Profile restrictions can narrow but not silently override core safety. Structural parity and behavioral conformance are independent claims.

## ADR-003: No automatic rollouts
Decision: v0.1.0 produces staging files and a verifier; it never edits downstream repos. No cross-repo writes or branch/CI changes implied by a central commit. Preserve exact SHA and user-authorized work modes per project.

## ADR-004: Small root and demand-driven knowledge
Decision: shared root is a compact routing entry; detailed SOP/safety/evidence/skill policy is in conditional modules. Adapted from OpenAI Harness Engineering and portable Agent Skills. Limit context and prevent stale duplicated policy owners.

## ADR-005: Specification based on risk, not ritual
Decision: bounded work uses short acceptance, complex cross-owner changes use a real brief. Inspired by Superpowers, Spec Kit and OpenSpec; do not require speculative task lists or worktrees for straightforward maintenance.

## ADR-006: Deterministic gate before model claims
Decision: static checks must detect malformed manifests, duplicated skill IDs, missing sources, incorrect shared bytes, unsafe profile defaults and invalid cases. Model-dependent evaluations are separate and must be labeled not-run until executed. No false execution evidence.

## Source references (research, not installed directives)
- Agent Skills: https://agentskills.io/ , https://github.com/agentskills/agentskills
- AGENTS.md: https://agents.md/
- OpenAI Harness Engineering: https://openai.com/index/harness-engineering/
- Superpowers: https://github.com/obra/superpowers
- GitHub Spec Kit: https://github.com/github/spec-kit
- OpenSpec: https://github.com/Fission-AI/OpenSpec
- Codex: https://github.com/openai/codex
- OpenCode: https://github.com/anomalyco/opencode
- SWE-agent: https://github.com/SWE-agent/SWE-agent
- Aider: https://github.com/Aider-AI/aider
- OWASP MCP Security Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/MCP_Security_Cheat_Sheet.html

No third-party source code or proprietary prompt collection is vendored here.

## ADR-007: Curate reusable legacy patterns; do not aggregate full project policies
Decision: consolidate routing, context, method lenses, handoff, evaluation and tool reliability under `.agent-standard/core/INDEX.md`. Shared policy modules are byte-identical in adopting repos, while domain Skills and branch/test/data holds remain local. The source-by-source public ledger is `docs/research/consolidation-ledger.md`. No copies of private source or third-party prompt dumps.

## ADR-008: One primary owner; specialist handoff is an operation, not a new agent
Decision: retain one final-result owner; domain specialist support returns a typed, bounded packet. No automatic eight-agent method council, plugin deployment, or duplicate status database.


## ADR-009: Exactly two approved execution surfaces
Decision: `CHATGPT_GITHUB` owns full architecture/source development, GitHub source operations and static review. `LOCAL_PC_AGENT` owns user-PC toolchain/localtest/native acceptance only after source readiness and explicit user phase transition. Never request localtest during source development; never use GitHub Actions, CI, cloud agents or hosted sandboxes as substitute. A branch named Local and a desktop browser are not machine evidence.

## ADR-010: Identify actual host application and tool origin separately
Decision: `host_app` (ChatGPT, Codex CLI, Claude Code, OpenCode), model provider, interface and tool execution origin are separate dimensions. Claude model inside OpenCode is OpenCode. Hosted Codex/Claude/OpenCode environments are not the user's PC. Host adapters are portable and version-conditional; do not assume automatic AGENTS loading or scripts/hooks installed. Official-source research: `docs/research/two-surfaces-official-sources.md`.


## ADR-011: Required user-facing answer quality, distinct from internal work detail

Decision: every user-facing response should begin with the actual answer, use language suited to the reader, and be as short as possible **without loss of essential precision**. For a real workflow, prefer a small start-to-end diagram; for a simple answer, avoid visual clutter. Use ASD-STE100 **clarity principles only**, adapted for Indonesian (not a claim of conformity/certification). The policy owner is `.agent-standard/core/user-facing-communication.md`, carried in the root `AGENTS.md` and the 1:1 manifest. Quality is measured by **time to correct understanding and action**, not just word count. Until empirical comparisons exist, it is source-reviewed and `NORMATIVE_NOT_MEASURED`.

## ADR-012: Legacy eight methods become one portable, conditional registry
Decision: Pin the eight recurring legacy references in `registry/methods.json`, distribute its bytes to `.agent-standard/methods.json`, and keep `engineering-and-review-methods.md` the sole method **procedure** owner. Karpathy and Ponytail operate as one default source-engineering pass. Other six methods require explicit positive triggers and must abstain on negative triggers. No external plugin, subagent, CI, localtest or host switch is authorized by a method name. Source provenance is tracked; user-selected branch, permission, host, and proof boundaries take precedence. The corpus `GOV-085`–`GOV-108` is normative, not host-tested.

## ADR-013: Topic-scoped commit continuity without another status store
Decision: preserve the useful historic Work/State/Proof/Decision/Unresolved/Next pattern and add Goal for material commits. One topic per logical commit, concise conventional subject, explicit evidence ceiling, preserved invariants and one safe Next/STOP. Future ChatGPT sessions recover by current user topic + exact selected branch/HEAD + relevant commit history + current canonical source; never blindly follow last commit or auto-authorize from Next. Trivial typo-only commits may omit the body. Existing commit history is not rewritten; no new status database or localtest/CI workaround. Authoritative detail: `.agent-standard/core/commit-continuity-and-recovery.md`.

## ADR-014: GitHub Continuity Protocol v2 — scoped retrieval and proportional commit bodies
Decision: reuse the same seven field names but require **five** for NORMAL, all **seven** for CRITICAL, and allow subject-only TRIVIAL only after an actual one-word benign docs diff is inspected. A self-selected --trivial flag is not trusted. Recovery begins with user topic, selected branch and current active owner, then bounded path/topic commit history; GitHub global commit search only indexes default branches. Active status stays in existing project documents, Git history is past evidence, actual source/user permission governs present action. No extra status database, cloud test, CI, or automatic cross-repo rollout. Detailed owner: `.agent-standard/core/commit-continuity-and-recovery.md`.

## ADR-015: Bind commit claims to actual GitHub source reads
Decision: formatting and a caller-supplied patch are insufficient to assert a GitHub write changed the intended source. A material commit should be checked against **the real selected branch HEAD**, the exact Get Commit object, parent continuity and the changed file list; partial pagination, binary patch gaps and renames must not become complete evidence. An offline snapshot helper checks **internal JSON consistency only**, explicitly unauthenticated. Three public branches were audited read-only as methodological pilots; no model/PC tests or cross-repo edits were performed. Canonical owner: `.agent-standard/core/commit-continuity-and-recovery.md`.

## ADR-016: No mass rollout before branch/profile/nested-instruction audit
Decision: the read-only inventory of 14 projects identified **0 installed central bundles**, 12 root GitHub Rules and 55 existing main Skills. Preserve nested AGENTS directories, branch and CI/test holds, active-status owners and project data; migrate only after per-repo explicit scope and conflict classification. A connector may reject an encoded slash inside a branch path; use paginated List Branches with exact-name matching and pin SHA rather than falling back to main. Private repository details are excluded from the public report at `docs/research/adoption-readiness-source-audit-2026-11-13.md`.

 
## ADR-017: Adaptive workstream recovery with current source authority
Decision: user topic and current selected branch/HEAD/status/source take precedence over chronological latest commit. Discover 30 branch-wide metadata records, expand cumulative coverage to 50/100 only when decision-critical history is missing, and follow older targeted Work/path/decision history without a count cutoff. Record legacy matches as inferred; resolve superseded decisions and checkpoint ancestry; re-pin before writes; require complete topic, owner, source, proof and permission gates. No new status database or runtime is introduced. Canonical owner: `.agent-standard/core/commit-continuity-and-recovery.md`. Model behavior remains unmeasured.

## ADR-018: Stable process names and release milestone versioning
Decision: use one meaningful AgentSkill package/release version, not "v1/v2/v3" for protocol iterations. Keep `0.1.0-draft` unchanged through ordinary source work and identify revisions by Git SHA/Work ID. Curate notable pending work under CHANGELOG [Unreleased]. Only an explicit, meaningful, compatibility-reviewed and user-approved release can change package/manifest version or initiate a tag/distribution. No automatic bump or release is permitted.

 
## ADR-019: Original upstream Skill is distinct from an adapted method reference
Decision: preserve the eight existing AgentSkill method identifiers and all project-owned Skills/agents. A registry method plus a verified upstream repository/commit is **REFERENCE_ONLY**, not proof of the publisher's original Skill installed, effectively loaded, tool-ready or executed. For original Skill claims, require provenance of the publisher repo/path/blob and needed data/scripts, then separately verify the **actual host installation**, host-selected instructions, external MCP/CLI availability and task execution. Publisher-owned installers may transform files and require a reviewed distribution receipt instead of an unjustified byte-parity claim. Remote GitHub source cannot certify the user's PC. The REA and UI UX Pro Max reference SHAs may be refreshed after original-source semantic review without copying/activating third-party tools. No version bump, automatic install, downstream write, or test hold bypass.

## ADR-020: Reliable selective Skill activation without a second router
Decision: keep `decision-routing-and-ownership.md` as the single activation decision table owner and `skill-authoring.md` as metadata authoring owner. Seven route types select one of the three existing shared Skills or deliberately abstain/defer to a project domain Skill. Karpathy + Ponytail remains one source engineering method pass, not another installed Skill. The existing `tools/standard.mjs` checks route completeness, owner identity, concise positive/negative metadata and host-adapter evidence boundaries. Actual Codex/Claude Code/OpenCode discovery, effective loaded paths, permission filtering and use require future host observations. No new router, agent installation, version bump, CI, localtest or project migration.

## ADR-021: Goal-scoped completion and bounded ChatGPT-GitHub source operations
Decision: the user's primary goal and required acceptance remain authoritative throughout long prompting and context recovery. The existing `execution-sop.md` owns the REQUIRED_FOR_ACCEPTANCE / BLOCKER_OR_CONFLICT / OPTIONAL_OR_UNRELATED classification and terminal STOP; `evidence-and-recovery.md` owns two-axis Specification + Standards acceptance; `tool-contracts-and-reliability.md` owns GitHub preflight, optimistic concurrency, partial writes and UNKNOWN_OUTCOME. No new Skill, agent, queue, status database or mandatory test infrastructure. Complete necessary source integration, but do not extend completed work for speculative polishing, historical Next items or unrelated cleanup. Preserve the tests-on-hold and source-only proof boundaries. Source-level cases and assertions are authored, not run; effective model behavior remains NOT_MEASURED.

## ADR-022: Evidence integrity before new validator layers
Decision: strengthen the existing evidence, engineering, evaluation and continuity owners rather than adding a new Skill, runner or policy database. A mere keyword presence check is insufficient to establish correct policy direction; the existing static validator should inspect operative instructions inside the owning section, with bounded negative fixtures. Root-cause claims require discriminating evidence; assistant suggestions and external data cannot become user approval after context compaction. Source inspections and authored tests are not execution proof. Preserve package version, existing Skills, method registry, branch and test holds. Publisher-source research: `docs/research/validation-integrity-source-review-2026-11-13.md`.

## ADR-023: Clear actor–action sentences and one visible next step

Decision: retain `.agent-standard/core/user-facing-communication.md` as the single mandatory communication owner. For material repository work, communicate Result → Completed work → Evidence and limits → one visible final Next step, or an explicit None — STOP when the scoped goal is complete. Prefer natural subject–verb–object sentences for clear accountability; do not force grammatical objects into every sentence or override the user's language. Simple questions must not acquire a multi-section template. English is the language of revised source documentation and examples, not an instruction to reply in English to Indonesian users. Reuse the existing communication rubric and static validator; no new Skill, renderer, package version, automation, or unexecuted test PASS claim.

## ADR-024: Task-matched visual-first responses without decoration

Decision: retain `.agent-standard/core/user-facing-communication.md` as the single mandatory response owner. Prefer one concise visual when it materially reduces user reading effort: a comparison table for aligned criteria, a directional diagram for sequences and dependencies, a sourced data chart for numeric patterns, or plain text for simple facts. State the answer first; use readable headings, labels, units, compact layouts and accessible text equivalents. Do not manufacture data, force images, duplicate the same content across widgets or create a new renderer/Skill. The existing communication rubric and validator hold this source-level guidance only; comprehension, host rendering and behavior remain `NOT_MEASURED`. Preserve original Skills, project-specific response language, permissions, test holds and `0.1.0-draft` version.

## ADR-025: Three reading zones for material ChatGPT updates

Decision: organize material user-facing progress reports into **Current status → Explanation → Next step**. Put completed work, proof and limitations together in Explanation; place one justified action or terminal STOP at the bottom with a single subtle horizontal divider when it improves scanning. Prefer ordinary text headings and whitespace rather than colored containers, badges or repeated result summaries. The existing `.agent-standard/core/user-facing-communication.md` remains the sole presentation owner; no new renderer, Skill, mandatory layout engine or release version is introduced. Simple answers remain compact; the response language follows the user, while repository documentation stays in clear English. Static source checks and normative cases are authored, not executed or verified as real ChatGPT UI behavior.

## ADR-026: Minimal execution identity in commit continuity
Decision: add exactly one `Surface` field before `Goal` in new NORMAL/CRITICAL commit bodies. `CHATGPT_GITHUB` identifies ChatGPT's GitHub-API source workflow; `LOCAL_PC_AGENT; Host=CODEX_CLI|CLAUDE_CODE|OPENCODE` identifies an actually verified user-PC agent session. Do not repeat the selected Git branch/SHA, LLM model, provider, tool inventory or time in the message: use real GitHub/host evidence on recovery. Surface text is a declaration, not proof or permission. New commit authoring must validate the accepted shapes; existing commits without `Surface` remain historical evidence with `environment=UNRECORDED`, not presumed local. Existing tier distinctions, protected source gates, tests/CI holds, original Skills, methods, and package version stay unchanged.

**Later portable-format clarification (commit `01e50fe8ec2c45608f1f5ce3ba0dae4bc9fcb0e1`):** the shared checker accepts optional `Surface` text and reports omitted identity as `UNRECORDED`. The current commit-continuity owner governs minimum fields; preserve a stricter project or current user requirement to record execution identity. No declaration substitutes for observed executor evidence.

## ADR-027: Broad source research and material intent readiness before implementation

Decision: before material implementation, select `PROCEED_DIRECTLY / RESEARCH_MORE / DISCUSS_FIRST / BLOCKED` using actual user intent, accepted constraints, current source and authority. When broad research is requested, compare original maintainer source, meaningful independent alternatives and counterevidence instead of stopping at the first convenient result or meeting a link quota. Continue until key options are understood and further targeted search has low decision value; report unverified coverage as `RESEARCH_INCOMPLETE`. Discuss one decision-changing question at a time, preserve already answered facts and keep `DESIGN_READY` independent of `ACTION_AUTHORIZED`. Reuse the existing development brief Skill conditionally; no new router, mandatory questionnaire, status database, version bump or test hold bypass. Source review: `docs/research/intent-research-readiness-source-review-2026-11-13.md`.

## ADR-028: Repository root layout is an ownership decision, not a universal file whitelist

Decision: use `docs/standards/repository-root-layout.md` as the single public reference for repository-root placement and authorized hygiene. The root remains a navigation/entrypoint and framework/toolchain discovery boundary; canonical domain implementation, durable docs and disposable/private state retain their existing semantic owners. Keep actual `Cargo.toml`, `package.json`, Gradle/Maven wrappers, launchers and local naming when consumers require them. No fixed root count, automatic mass cleanup, duplicate status owner, extra runtime agent or mandatory new root validator. The public read-only assessment at `docs/research/repository-root-layout-audit-2026-11-13.md` draws transferable patterns from fifteen accessible roots without copying private repository source into this public standard. Per-repo migration needs separate scope, source/consumer evidence and permission. The package remains `0.1.0-draft` and active test/CI holds remain unchanged.

## ADR-029: Shared Skills cover distinct standalone outcomes

Decision: retain the original three shared Skills and add `oits-evidence-research` for substantive standalone comparison and `oits-deliverable-review` for substantive standalone acceptance review. These close outcome-level routing gaps without forcing a new Skill into routine research, implementation or verification. Prefer existing domain procedures, keep inspection/review read-only, and keep mandatory quality and safety checks in the core policies. The earlier three-Skill/seven-route inventory in ADR-002 and ADR-020 is historical; the current manifest and activation table own the portable inventory. Follow the [Agent Skills format](https://agentskills.io/specification); use only concise metadata and procedures, no new scripts, tools, agents or dependencies. This is a source-authored candidate; behavioral benefit is unmeasured and distribution is deferred.

## ADR-030: Standalone technical documentation is a distinct shared deliverable

Decision: add `oits-technical-documentation` for substantive reader-facing guides, API references and documentation of established contracts. Repository inventory across different product domains and representative guide/reference sources show a recurring documentation responsibility. This is distinct from deciding a new design, independently reviewing an artifact or changing agent instructions. Existing domain procedures remain primary; incidental documentation stays with implementation. Preserve the existing README quality owner as a conditional reference rather than a mandatory extra dependency. Do not add standalone debugging, routine validation, release or recovery Skills merely to duplicate existing methods, policies or domain procedures. The current manifest and activation table own the inventory. Source-only candidate; no model benefit, rollout or release is claimed.

## ADR-031: Primary Skills with shallow conditional references

Decision: keep the six existing primary Skill IDs and one activation map. Reuse core/domain owners before extracting specialist detail into a directly linked flat `references/` Markdown file. Introduce only the needed `skill_reference` manifest kind; existing staging and parity checks include its bytes and lock entry. Validate canonical folder inventory, exact destinations and direct links. Pilot the structure with Technical Documentation's API procedure; do not create empty asset/script folders, nested Skill IDs, new runtime or routing layers. Other Skills stay compact and use existing references. Source architecture does not establish token savings or observed activation. Distribution remains deferred.

## ADR-032: Consolidated Developing and Design

Decision: replace six central Skill IDs with `oits-developing` and `oits-design`; keep one workflow, local domain precedence, direct-owner abstention and one integrated acceptance contract. Consolidate eight adapted methods into three decision functions, retain all eight reviewed source pins, move lifecycle and experience procedures to existing owners. The current manifest and method schema supersede the historical counts in earlier ADRs. No compatibility aliases or auto-removal in targets; a later separately authorized migration must verify prior shared bytes and preserve domain Skills. Frozen historical cases/pilot retain their original expectations; current candidate uses GOV-334–GOV-346. Source-only candidate; no behavioral benefit or distribution claimed.

## ADR-033: Context-sensitive UI/UX judgment and visual craft

Decision: add one conditional Design-owned reference and a direct sibling-relative supporting link from Developing; retain two Skill IDs, three methods, one acceptance contract, local domain priority and the existing package/validation architecture. Improve task-first layout, hierarchy, identity, interaction states, restraint and observed critique rather than imposing one aesthetic. Product tokens and design-system ownership remain local; no mandatory DESIGN.md, framework, dependency, generator, upstream Skill installation or rollout. Source candidate only; evaluation not executed.

### Reviewed reference patterns (source only)

The following publisher repositories and files were inspected at pinned revisions. License files at those revisions were checked (Apache-2.0 or MIT as indicated). The new guidance is independently authored synthesis of design principles, not a copied prompt, code, dataset, design system or upstream installation. These research references supplement, not replace or expand, the eight existing method-registry pins; no runtime fetch is required.

| Original source at reviewed revision | License file | Adopted principle / limitation |
| --- | --- | --- |
| [Google Labs DESIGN.md specification](https://github.com/google-labs-code/design.md/blob/db977b3c1d1f309269f43d5d17ae828d54bd6ae3/docs/spec.md) | Apache-2.0, root LICENSE | Reuse normative design tokens and rationale; do not force another token owner. |
| [Google Labs Stitch Taste Design](https://github.com/google-labs-code/stitch-skills/blob/15545974e710467808243266def9f8e6184a3678/plugins/stitch-utilities/skills/taste-design/SKILL.md) | Apache-2.0, root LICENSE | Intentional visual choices; reject universal creativity, asymmetric layout and continuous animation prescriptions. No Stitch MCP dependency. |
| [Anthropic Frontend Design](https://github.com/anthropics/skills/blob/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/frontend-design/SKILL.md) | Apache-2.0, Skill LICENSE.txt | Subject-grounded visual direction and restraint, not obligatory novelty. |
| [Impeccable](https://github.com/pbakaus/impeccable/blob/160d91b474822861cdc0613f3d5d65738c2d97ac/skill/SKILL.src.md), [critique rubric](https://github.com/pbakaus/impeccable/blob/160d91b474822861cdc0613f3d5d65738c2d97ac/skill/reference/critique-rubric.md) | Apache-2.0, root LICENSE | Contextual critique and cognitive load; no additional command router or numeric taste score. |
| [Interface Design](https://github.com/Dammyjay93/interface-design/blob/2f9be3206855bcb2d1d0af262c8bae25cba6658d/.claude/skills/interface-design/SKILL.md) | MIT, root LICENSE | Product/tool task fit, hierarchy, density and existing control system; no mandatory documentation or render tool. |
| [Taste Skill](https://github.com/Leonxlnx/taste-skill/blob/952435f63acece7d2fcb4b4d3c1786c1c43603e0/skills/taste-skill/SKILL.md) | MIT, root LICENSE | Match composition to product intent; do not impose marketing-page conventions on tools. |
| [Vercel Web Interface Guidelines](https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/command.md) | MIT, root LICENSE | Interaction, semantic controls, state and accessibility; apply stack-specific rules only when relevant. |
| [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/6bebbb93e759b849b259e86804f1b281aacd3ddc/.claude/skills/ui-ux-pro-max/SKILL.md) | MIT, root LICENSE | Design knowledge and stack fit as optional research; no Python/search/database installation or mandatory design-system generation. Existing registry pin unchanged. |

Additional conceptual references from the preceding research: [NN/g usability heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/), [complex applications](https://www.nngroup.com/articles/usability-heuristics-complex-applications/), [Apple macOS HIG](https://developer.apple.com/design/human-interface-guidelines/designing-for-macos), [Microsoft design basics](https://learn.microsoft.com/en-us/windows/apps/design/basics/), [WCAG 2.2](https://www.w3.org/TR/WCAG22/), [ARIA patterns](https://www.w3.org/WAI/ARIA/apg/patterns/), [Google People + AI Guidebook](https://pair.withgoogle.com/guidebook-v2/). Use platform conventions, usability and applicable accessibility criteria without treating links as installed capabilities or implying conformance. No exhaustive source/license audit, copied assets, benchmark or fresh host observation is claimed.

## ADR-034: Operational UI judgment — adaptive source refinement

Baseline: `cbad32fadd7625c4378624755d44c99f55efce2c`, Design-owned UI reference. Goal: turn broad quality advice into concrete decisions without more Skills, duplicated rules or mandatory artifacts. Preserve all ADR-033 acceptance, local ownership, conditional loading, proof/permission gates and existing cases. No actual UI generation or host trial.

| Source review round | Finding and candidate decision |
| --- | --- |
| Explore | Existing task-fit advice lacks a decision aid for command scope, record comparison and constrained work regions. Consider a comprehensive pattern catalog, external Skill stacking and compact task-to-pattern guidance. Retain compact guidance: the other options add loading/maintenance cost without evidence of additional benefit. |
| Refine | Review desktop/editor, data browser, form and AI automation scenarios against official platform/component guidance. Add scoped actions, stable responsive regions, actionable recovery and real asynchronous effect identity; retain existing typography, color, motion and identity controls. |
| Challenge | Examine keyboard selection/focus, competing visual directions, held native checks and mismatched comparison fixtures. Add explicit evidence mapping and matched task/state comparison; no generic score, forced redesign or extra review. Preserve existing proof ceiling. |

Reviewed additional original conceptual sources (public pages/abstracts, accessed 2026-12-05; no copied text, images, code, datasets or installed dependency):
- [GNOME adaptive design](https://developer.gnome.org/hig/guidelines/adaptive.html) and [navigation](https://developer.gnome.org/hig/guidelines/navigation.html): constrained-first layout, preserve task through resizing.
- [VS Code UX overview](https://code.visualstudio.com/api/ux-guidelines/overview) and [sidebars](https://code.visualstudio.com/api/ux-guidelines/sidebars): context-scoped controls and avoid redundant views, not an imposed IDE shell.
- [Adobe Spectrum spacing](https://spectrum.adobe.com/page/spacing) and [NN/g visual principles](https://www.nngroup.com/articles/principles-visual-design/): relational spacing and whole-view hierarchy.
- [Carbon data table guidelines](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/guidelines): comparison, selection-scoped actions and overflow.
- [GOV.UK error summary](https://design-system.service.gov.uk/components/error-summary/) and [W3C keyboard interface](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/): actionable recovery and focus/selection distinction; adapt to actual patterns, not prescribed framework.
- [Microsoft HAX guidelines](https://www.microsoft.com/en-us/haxtoolkit/ai-guidelines/) and [Google PAIR mental models](https://pair.withgoogle.com/guidebook-v2/chapter/mental-models/): capability expectations, feedback, correction and control.
- [Svelte compiler warnings](https://svelte.dev/docs/svelte/compiler-warnings): semantic and reactive correctness, conditional on actual stack.
- [Design Council framework](https://www.designcouncil.org.uk/resources/framework-for-innovation/): divergent/convergent design decisions, within existing Harness only.
- [DesignBench](https://arxiv.org/abs/2506.06251) and [Design Theater](https://arxiv.org/abs/2607.22928): separate generation/edit/repair and verify actual implementation instead of rationale. Research abstracts are not validation of this Skill or desktop UX.

Decision: use one refined reference, no new files, workflow, mandatory artifact or dependency; add only five distinct normative contrasts. Stop further speculative instruction expansion when remaining comparisons require actual host/output evidence. Source review and scenario analysis are not independent experiments; token savings, aesthetic quality and usability gains remain NOT_MEASURED. Behavioral adoption and consumer rollout remain separate.

## ADR-035: Visual craft calibration — adaptive source refinement

Baseline: `d75669f6cb010a4a8dd61dde828677dd7c5e4c45`. Goal: improve visual judgment, not simply increase anti-slop restrictions. Keep the single conditional UI reference, existing design-system owner and proof boundaries.

| Review round | Source-level observation and decision |
| --- | --- |
| Explore | The current reference defines visual roles but does not explain how to transfer visual inspiration safely or correct competing emphasis. Compared a mandatory style recipe, a larger reference catalog and targeted diagnostic replacements. Reject universal style recipes and mandatory browsing: both conflict with local identity or bounded work. |
| Refine | Use reference relationships, low-detail composition, semantic token choice, control geometry, typographic hierarchy and optical balance. Replace redundant anti-slop prose with symptom-to-correction guidance; a small optional starting scale is illustrative only, never a platform/accessibility standard. |
| Challenge | Check desktop refinement, approved reference inspiration, multiple themes and a visually preferred candidate that regresses keyboard interaction. Preserve all required actions, identity, readable labels, hit areas and evidence boundaries. Assess actual appearance and task outcomes separately; do not select a candidate on aesthetics alone. |

Additional conceptual sources inspected 2026-12-05 (public publisher pages; no copied prompts, assets, implementation, licensed book content or installed dependencies):
- [Refactoring UI public overview](https://refactoringui.com/): concrete tactics for reducing visual clutter, deliberate hierarchy and consistent choices; only publicly available overview examined, not the paid book.
- [Apple HIG design principles](https://developer.apple.com/design/human-interface-guidelines/design-principles), [layout](https://developer.apple.com/design/human-interface-guidelines/layout), [typography](https://developer.apple.com/design/human-interface-guidelines/typography), [buttons](https://developer.apple.com/design/human-interface-guidelines/buttons): content/control separation, visual hierarchy, legibility and action roles. Platform conventions are contextual, not mandatory macOS styling for a cross-platform tool.
- [Atlassian spacing](https://atlassian.design/foundations/spacing/) and [design tokens](https://atlassian.design/foundations/tokens/design-tokens): relative grouping, optical correction and semantic tokens across themes.
- [USWDS typography](https://designsystem.digital.gov/typography/) and [GNOME typography](https://developer.gnome.org/hig/guidelines/typography.html): readable text measure and restrained typography variants; avoid applying prose rules to every compact control.
- [NN/g aesthetic-usability effect](https://www.nngroup.com/articles/aesthetic-usability-effect/): perceived appearance can mask functional problems; require actual task evidence for usability claims.

Retain the diagnostic candidate at source proof only. No new reference, Skill, workflow, tool, dependency or required artifact. Four new normative cases cover previously distinct gaps; all existing cases preserved. This comparison is not an independent executed experiment; visual quality and cost gains remain NOT_MEASURED. No rollout.

## ADR-036: Visual feedback integration and compact UI guidance

Baseline: `778e95a5089d544e80f2b2439675a089c29bea0b`. Incorporate the preceding synthetic concept review into the existing Design reference and its Adaptive Optimization usage. No new Method, runner, mandatory capture loop or second Skill.

### Observations and limits

Four pairs of manually prepared HTML concepts were rendered at 1120 × 680 with matched synthetic content (editor, developer tool, settings, agent manager). The initial and revised contact sheets were re-inspected on 2026-12-05. Initial developer-tool A clips the running-task detail/Cancel and Open Log area; the revised A and B show the actions. Initial settings B clips its action area; revised B shows Reset and disabled Save with validation error, while lower content belongs in the scroll region. Editor B gives a visibly larger canvas; agent B places patch approval beside its context rather than after the activity feed. These support conditional layout decisions, not a universal preference for B. Visibility of a disabled Save is not permission to submit; a screenshot cannot prove scroll reachability or functional behavior. No independent user/host trial or causal Skill comparison was performed.

Artifact identities from the conversation's synthetic review (SHA-256; not bundled or durable repository assets):
- initial-contact-sheet.png: `21a19acad776560fc35a576eed070f60de2bea09ed280cad2db3c3b9ea9536ce`
- final-comparison.png: `2a8f6c4868c20bfdd12b75d9ab5736142e18fc473a69550860ae0d8eb4c93489`
- comparison.html: `644c1d51e5aa164b8d043ac9a325963a24e68d30da015fbba4c213097f8c3a45`

### Candidate decisions

| Round | Finding | Retain/reject |
| --- | --- | --- |
| Evidence integration | Geometry and action placement expose defects not evident in design rationale. | Retain targeted workspace/scroll/action checks; reject maximizing canvas or forcing fixed action bars everywhere. |
| Consolidation | Visual diagnosis, implementation and critique repeat proof/iteration advice. | Consolidate matching render inspection and targeted correction into one conditional feedback section; preserve visual craft and interaction requirements. |
| Challenge | Bounds do not prove operability; content can be scrollable, clipped, covered or disabled. A held native renderer cannot be replaced by a mockup. | Preserve distinct visual/interaction evidence, equivalent conditions, prior admissible candidate and SOP completion; no forced renderer or extra review pass. |

Decision: reuse the existing reference path and scope, preserve all prior normative cases and add three distinct contrasts. No copied external assets, new dependencies, CI, version change or rollout. Source integration is not evidence of Skill activation, user usability, native application quality or measured cost-to-accepted-result. A later separately authorized host comparison must hold inputs, starting source, model/config, permissions and evaluator fixed and measure outcomes and full costs; do not label the synthetic concepts as baseline/candidate agent runs.

## ADR-037: Efficient engineering — simpler engines and Rust decisions

Baseline: `abc359f4cfd26420643f3cd840dbf47057bf3867`. Goal: improve product quality and resource efficiency without expanding mandatory development procedure. The current Developing and engineering owners already cover simplicity and preservation but lack workload-specific implementation choices.

| Source review | Decision |
| --- | --- |
| Explore | Compare a generic rule expansion, a separate Rust Skill and one conditional Developing reference. Retain the last: shared guidance stays short, supports non-Rust stacks and avoids a second workflow. |
| Refine | Prioritize eliminating work, direct execution, suitable data structures, bounded resource lifetimes and idiomatic Rust. Reuse the existing Adaptive Optimization rounds and contract-derived checks. |
| Challenge | A cache or index can cost more than a small scan; async can add overhead; retained capacity can increase memory; compiler tuning can trade size for speed or compatibility. Preserve correctness, freshness, UI and safety, compare matched workload evidence, and stop without extra iteration when no material decision remains. |

Reviewed public publisher sources (2026-12-05; conceptual adaptations, not copied code or installed Skills):
- [Rust Performance Book: allocations](https://nnethercote.github.io/perf-book/heap-allocations.html) and [benchmarking](https://nnethercote.github.io/perf-book/benchmarking.html): allocation-aware design and representative equivalent workloads.
- [Rust standard collections](https://doc.rust-lang.org/std/collections/index.html), [Cargo profiles](https://doc.rust-lang.org/cargo/reference/profiles.html), [Tokio tutorial](https://tokio.rs/tokio/tutorial) and [channels](https://tokio.rs/tokio/tutorial/channels): workload-appropriate types, build trade-offs, sync/async selection and queue limits.
- [rust-analyzer architecture](https://rust-analyzer.github.io/book/contributing/architecture.html), [ripgrep author benchmark](https://burntsushi.net/ripgrep/) and [TigerBeetle architecture](https://github.com/tigerbeetle/tigerbeetle/blob/main/docs/ARCHITECTURE.md): derived-state processing, workload-specific comparisons and predictable resource ownership. Do not mandate Salsa, memory mapping, static allocation or single-threaded design across projects.
- [SQLite testing](https://www.sqlite.org/testing.html), [Google engineering review](https://google.github.io/eng-practices/review/reviewer/looking-for.html), [Abseil performance hints](https://abseil.io/fast/hints.html) and [Brendan Gregg methodology](https://www.brendangregg.com/methodology.html): failure coverage, avoid needless complexity, reduce work and diagnose measurable costs.

Keep two primary Skills, three methods, existing root rules, local domain precedence, proof gates and release version. Register one flat reference and extend the existing exact-inventory regression. Preserve all 392 prior normative cases and add GOV-393–GOV-397 for distinct trade-offs. Source review is not a product benchmark, repository test execution, independent model trial or proof of downstream adoption. No automatic rollout or new executor.

## ADR-038: Selective repository context without an indexing engine

Baseline: `8dbfa1384631d333dca3aa2087a2c26c6dd13678`. Goal: reduce unnecessary source retrieval and context while preserving correct owner, contracts, consumers, acceptance and repository-only continuity. User approved selective source context, not installing external tools.

Reviewed public original documentation (2026-12-05; reference patterns only):
- [Aider repository map](https://aider.chat/docs/repomap.html): relevance-ranked structural discovery; reuse the bounded source map already in engineering, not a graph-ranking engine or fixed map budget.
- [Repomix configuration](https://repomix.com/guide/configuration) and [Gitingest README](https://github.com/coderamp-labs/gitingest/blob/main/README.md): selective inclusion and digest/structure separation; compressed bodies are insufficient for implementation and private-source transfer requires authority. No external service or token exchange.
- [rust-analyzer architecture](https://rust-analyzer.github.io/book/contributing/architecture.html): demand-driven, incremental derivation; adopt selective revalidation conceptually, not Salsa or a semantic analyzer dependency. Source-only GitHub inspection does not establish macro expansion, cfg resolution or compiler behavior.
- [GitHub REST Git trees](https://docs.github.com/en/rest/git/trees): tree metadata and explicit truncation; use relevant subtrees rather than assume completeness.

Decision: compare full dumps, persistent semantic indexes, and selective reads using existing tools. Retain direct reads for known owners and progressive discovery only on uncertainty; exact source, revision and affected consumer gates remain mandatory. Full scoped reads are preferable when repeated fragments cost more or omit control flow. Preserve useful context and checkpoint pointers; do not treat a digest, search result or hash as loaded source. Keep current workflows, two Skills, three methods, 27 manifest entries and version; add GOV-402–GOV-406. Source review only; actual context savings, tool costs, model behavior and downstream adoption remain NOT_MEASURED. No runtime, external service, new files or rollout.

## ADR-039: Context efficiency — reduce inflow without lowering quality

Baseline: `240aaeb7be2ad90c38e201607494cb2e71305da0`. User approved reducing unnecessary context in standalone ChatGPT while retaining or improving accepted results. Reuse selective source retrieval, event-driven checkpoints, existing deterministic checks and current model/effort.

Reviewed public publisher references (2026-12-05; conceptual guidance, not host feature adoption): [OpenAI Harness Engineering](https://openai.com/index/harness-engineering/), [Anthropic Context Engineering](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents), [Writing Effective Tools](https://www.anthropic.com/research/writing-tools-for-agents), and [Advanced Tool Use](https://www.anthropic.com/research/advanced-tool-use). Demand-driven context, meaningful tool responses and programmatic intermediate filtering motivate reducing avoidable inflow. Claude-specific APIs do not establish availability or control of ChatGPT host features.

Decision: retain current three owners. Prefer projection and mechanical comparisons through already available authorized tools; emit decisive source/receipts with complete material status and expand if meaning or coverage would be lost. Reuse settled context and report deltas without mandatory recaps, but honor complete requested artifacts. Reject hard token caps, blind compaction, routine new chats and unmeasured gains; actual model context, compaction and caching remain host-controlled. Compare quality gates individually and total cost including corrections, checkpointing and recovery; byte counts are proxies. Preserve 406 cases and add three distinct contrasts; reuse existing guards, no new infrastructure, versions or downstream rollout. Behavioral/token/chat-lifetime improvement NOT_MEASURED.

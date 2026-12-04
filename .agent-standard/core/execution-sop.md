# SOP — Universal Agent Workflow

**Owner:** AgentSkill. **Status:** normative v0.1.0-draft. This is the single owner of work sequence, scope completion and reporting decisions.

## Adaptive workflow — proportionate checks

Use one workflow: **Understand → Solve → Verify → Close**. These are logical checks, not additional stages, turns or artifacts. For a simple task, complete them together; expand only when uncertainty, dependencies or risk require it. Skills, methods, research and recovery are conditional capabilities within this workflow, not separate workflows.

- **Understand:** establish the requested result, authority, acceptance and responsible owner.
- **Solve:** perform authorized work using the smallest complete approach.
- **Verify:** check Specification and Standards using matching evidence; inspect as work proceeds.
- **Close:** report actual result, proof and limits; stop or identify the concrete remaining dependency.

**Reuse settled decisions; recheck affected facts only.** Carry one acceptance contract through all four checks. A changed requirement, owner, dependency, revision or permission invalidates the affected decisions/evidence, not all prior work. Reconcile current HEAD and authorization before each material mutation; never treat reused context as a current write lease. Reopen only the affected check, and return to the original acceptance. No mandatory second review, restart, task classifier or new checkpoint.

**Never waive branch, permission, security, compatibility or proof checks for speed.** A short security or contract change can require deeper review. Retain the existing `TRIVIAL/NORMAL/CRITICAL` commit-message tiers by change risk. Prefer one coherent acceptance unit per commit; separate independent milestones only when justified.


## Universal scope

Apply the same outcome, authority, evidence and STOP discipline to source development, domain production, research, review and validation. Scale the work to the requested outcome; a simple question does not need repository boot, a formal brief, a Skill or a Harness round when no repository or specialist decision is involved. Developing and Design are complementary responsibilities, not task modes. For a mixed deliverable preserve one acceptance contract: technical feasibility constrains design, and implementation must preserve approved experience. Check applicable design and engineering criteria together; hand off only genuinely distinct units. Product-specific procedures, acceptance, tools and data remain with the selected domain owner. The shared standard does not grant additional capabilities or permission.

## Understand

### Check available execution

Match actual tool access, target and repository policy to the requested action; use `work-surfaces-and-phase-gates.md` for execution-dependent proof.

### Continuity boot for returning GitHub tasks

Recover the **same topic** and first unfinished authorized unit under `commit-continuity-and-recovery.md`. Pin current ref/HEAD and read current authority/source first; consult history only for material gaps. The newest commit is not a task instruction.

### Current authority

For repository work, use root startup to pin repo/ref/HEAD and read actual applicable rules, profile, local/nested policy, scope and holds. Reuse current facts and resolve the responsible source, not the latest commit. No new form or record is required.

### Determine authorized effects

Apply `permission-and-security.md`: inspection, audit, research and design are read-only unless separately authorized; validation does not authorize repair. Source/domain production needs current intent and actual permissions. Packaging, promotion, deployment and release remain separately controlled. A read-only request needs no mutation pipeline.

### Define acceptance

Keep one compact internal contract: `USER_GOAL | REQUIRED_RESULT | ACCEPTANCE | SCOPE/NON-GOALS | AUTHORIZED_ACTIONS | PROOF_CEILING | STOP`. Derive it from actual intent and authoritative source, including affected consumers, required preservation, failure behavior and forbidden shortcuts. Keep only material assumptions; do not invent requirements. For complex work add architecture boundaries and rollback conditions. The proof ceiling records what can be established, not permission to lower acceptance. Preserve this contract across compaction and reuse it for Verify and Close.

### Route once

Use `decision-routing-and-ownership.md` if the owner is unclear. Select the first responsible semantic owner and at most one primary Skill per acceptance unit; honor required local domain procedures. Load only required source and direct references, verify positive/negative triggers and actual host identity/capability. If unavailable, use accessible source-owned guidance without claiming activation. Abstain when no Skill adds value; helpers supply only independently necessary capabilities, not another router. Revisit owner selection only if material evidence changes responsibility.

### Clarification and broad research — before material implementation

Use the `decision-routing-and-ownership.md` readiness decision after examining **already available** user context and current source; do not start with a generic questionnaire.

1. **Interpret:** identify the intended result, existing problem, limits/non-goals, affected owner, acceptance and permission. Distinguish user instruction, current repo source, external evidence and agent inference.
2. **Inspect before asking:** read the selected source/ref and relevant callers when warranted; reuse previously approved decisions and do not ask the user to repeat available information.
3. **Research when material or explicitly requested:** search relevant original maintainer repositories and exact files, official vendor/standards documents, and genuinely independent alternatives. On an explicit broad/deep research request, **expand beyond the first credible answer** to other implementations, maintainer discussions, empirical or community evidence where they may affect the design. Look for contradictions, known limits and counterevidence. Search results and mirrors are discovery, not original-source proof.
4. **Synthesize:** compare serious approaches on applicability, tradeoffs, actual source evidence, safety/compatibility and remaining gaps. Prefer a decision-oriented comparison over a large undifferentiated link list; do not claim an exhaustive or up-to-date survey without supporting coverage.
5. **Discuss material unknowns only:** offer a concrete interpretation and meaningful alternatives. Ask **one decision-changing question per turn** only when the answer changes the deliverable and context cannot settle it. If the user requested design discussion first, remain read-only until the design decision is clear.
6. **Gate and stop:** continue searching while a plausible relevant source family, alternative or conflict could change the decision. **Do not stop after the first convenient result.** Stop when the significant original and alternative sources have been considered, their key contradictions addressed or disclosed, and further targeted searching has little decision value. If critical access remains missing, state `RESEARCH_INCOMPLETE`, not `FULLY_RESEARCHED`; choose `DISCUSS_FIRST` or `BLOCKED` as appropriate.

**Do not implement a materially ambiguous design merely because sources were found.** A mature research summary is not an implementation authorization. Conversely, do not delay an already clear small fix with broad research, unnecessary interviews or new plan files. Respect current repository holds.


## Solve

### Bounded reasoning with the selected model

Use the user's selected model and effort; do not require escalation to a higher reasoning mode. Make the next decision explicit in working context: what must be decided, which evidence could change it, and which check settles it. Reuse the existing acceptance contract instead of producing a separate reasoning artifact.

For a clear known-owner task, use one compact pass. If context, dependencies or tool capacity require decomposition, establish shared contracts and order coherent acceptance units by dependency. Keep mutually dependent changes (including cycles) together; combine adjacent units when separation adds no verification value. Retain evidence and unresolved assumptions; integrate against original acceptance and affected consumers. Never publish a broken intermediate state or lower a gate to fit model capacity. Resolve material uncertainty with the smallest discriminating evidence or one decision-changing question; otherwise block the affected action.

### Progress after readiness

Once the existing acceptance contract is ready, execute the first unfinished authorized unit in the same turn when feasible. Inspect its immediate effects before advancing; commit coherent units locally when authorized and push only authorized milestones. Before ending the turn, reconcile requested result and actual receipts; perform any remaining feasible authorized action instead of reporting CONTINUE. A status-only reply without an attempted feasible action is an omission, not progress or a blocker. For actual interruptions, retain completed evidence and the next unfinished action in the existing checkpoint; report the observed limit, never invented tool unavailability or hidden budget predictions. Continue independent safe work and use `tool-contracts-and-reliability.md` for recovery.

### Source efficiency

Use the read/write/receipt selection in `tool-contracts-and-reliability.md` and source-reuse rules in `context-and-session-continuity.md`. If exact source remains present and its blob is confirmed unchanged, reuse it; do not repeatedly fetch identical files, all Skills or long history. When HEAD changes, inspect affected paths and refresh only stale owners. A hash or summary without source content is not sufficient.

Prepare related changes and necessary regression source together. Do not create extra reports, validators or cleanup rounds without material acceptance value. Refresh HEAD and permissions before mutation; inspect the actual branch, parent, changed files and relevant source after writing. **Reducing tool calls never justifies unsafe writes, missing dependencies, skipped permissions or false proof.**

### Execute only authorized effects
Before each mutation perform the action-level preflight in `permission-and-security.md`. Check selected ref, current HEAD, file owner and hold. Prefer one coherent change, no duplicate state or framework stacking. Changes with irreversible effects need the actual platform's approval capability and user authorization.

### Failure and recovery
Diagnose source failures using `engineering-and-review-methods.md`; recover tool failures using `tool-contracts-and-reliability.md`. For interruptions use the checkpoint in `context-and-session-continuity.md`. Reconcile current source before retrying; revalidate at the matching proof ceiling.


## Verify

Inspect changes as you work. Run tests when a coherent group of changes is ready to integrate and execution adds evidence needed for acceptance. Prefer one targeted run for the combined changes. Run an earlier focused test only to reproduce a concrete failure, resolve a material risk or satisfy an explicit requirement. Rerun only when a fix or new evidence warrants it. Follow the repository profile.

### Proof ceiling
Use `evidence-and-recovery.md` to assess both Specification and Standards against the same acceptance contract. Reuse still-valid observations; check changed contracts, affected consumers, negative cases and preservation where material. If a check fails, correct only the responsible in-scope owner when authorized, then recheck affected evidence. Do not restart the full workflow. Source inspection and authored tests do not establish executed behavior. Held checks remain NOT_EXECUTED; never dilute a gate.

### Commit/object evidence reconciliation

When reporting a material GitHub commit, confirm the selected branch and exact commit identity through the **current GitHub source connection**. Check real parent/changed paths, partial file pages, and the user-approved scope. A commit-body syntax check or offline snapshot assessor is **not** an authenticated GitHub read, source-semantic acceptance or localtest. See `commit-continuity-and-recovery.md`.


## Close

### Goal lock, scope guard and terminal STOP

**Canonical owner of goal completion.** Use the same contract established in Understand; do not redefine the goal or lower acceptance at Close. Do not create an additional spec, checklist, issue or questionnaire. Preserve scope through context compaction.

Before any **newly discovered subtask** or another round of changes, classify its necessity:

- **REQUIRED_FOR_ACCEPTANCE:** needed to deliver the requested result or fix an affected caller, interface, security invariant or material regression. Do the smallest complete in-scope correction and verify only the affected evidence. A missing essential consumer or security check is **not** “minor polish”.
- **BLOCKER_OR_CONFLICT:** directly prevents safe completion, requires different authorization, or exposes a material unresolved risk. Diagnose and resolve only within current permission; otherwise report the concrete blocker and stop the forbidden action.
- **OPTIONAL_OR_UNRELATED:** minor style tweaks, speculative abstractions, extra logging, new framework/agent/router, exploratory “while here” fixes, broad cleanup or further analysis with no decision value. **Do not implement or automatically queue them.** Mention at most one material separate suggestion if it affects the user's next decision; otherwise omit.

**Terminal STOP decision:** when the requested scoped result exists, required acceptance and preservation checks are satisfied with sufficient matching evidence, any requested publication is verified, and no material in-scope blocker remains, set the scoped work `DONE`, report actual proof, and **STOP**. A source phase may be DONE with deferred runtime evidence only when source-level delivery is the actual scoped result. If the user requires runtime/native acceptance and the necessary proof is held or inaccessible, report the completed source portion and BLOCKED for the unmet required result; do not silently narrow the goal. Do not reopen completed work for optional polish or historical `Next`.

**Reporting decision:** STOP = completed scope with no actionable follow-up presented; CONTINUE = authorized in-scope work interrupted by an actual turn boundary or user-requested pause; name the remaining action and known limit, without inventing a cause; BLOCKED = currently requested work cannot proceed because a concrete permission/evidence/dependency gate is missing; PROPOSED = a separate future task recommended after a completed read-only audit or discussion, **not authorized for implementation**. A scoped audit may be `DONE` while the final user-facing label is PROPOSED. Never write "Next step — STOP" and then instruct the user to start another task. Keep the final label accurate without changing task authorization.


Finish all permitted source work before reporting an unavailable required check. Do not stop while an essential in-scope source defect remains feasible to resolve.

### Material Git commit and future session recovery

For material changes, select **NORMAL** (five continuity fields) or **CRITICAL** (seven fields) according to real scope; reserve **TRIVIAL** for proven one-word non-policy documentation edits. Apply `commit-continuity-and-recovery.md` and the existing proof ceiling. A commit history note is not localtest, deployment authorization, or a new user instruction. Recovery is branch- and work-topic-scoped, with current status/source winning over old Next.

### Source-to-local phase transition (not automatic)

When required verification needs another environment, consolidate the handoff around the exact revision, applicable checks and remaining evidence. Follow the repository policy and current authorization.

### Report and STOP
**User-facing presentation must follow `user-facing-communication.md`:** answer first; write for the reader, not for the tool log; use a compact start-to-end diagram for complex flows when it is clearer; make technical details optional and never obscure uncertainty or source-only proof.
Return concise: goal/result, repository/ref+SHA, changed owner/files, checks actually run and outcomes, pending proof, known risk, next authorized dependency. Use the reporting decision above. Stop the affected action when denied or retries add no evidence.

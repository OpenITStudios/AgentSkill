# Minecraft Specialist — Conditional Domain Reference

## Activation

Use this reference when an unresolved Minecraft-specific decision can materially change the requested result: edition/version compatibility, gameplay state, asset fidelity, world or block data, or target-game performance and proof. Skip unrelated software work, settled lookups and bounded corrections with a sufficient local procedure. The existing primary Skill or local domain owner stays accountable. This reference does not select a new work lane, install tools, override project rules, authorize changes or require a second review pass.

Establish the target edition, game/API or format version where material, client/server or authoring surface, approved behavior and current artifact identity. If an unknown could change acceptance, inspect only the evidence needed to resolve it. Never borrow a capability from another edition, version, project or preview environment.

Use only the relevant section below. Prefer an existing supported mechanism and the smallest complete solution; add a dependency, runtime layer or broader compatibility claim only for a demonstrated gap.

## Gameplay and Bedrock / Education

- Trace the actual player journey: entry, readiness, setup, active play, progression, terminal result, cleanup/replay and recovery, only where the approved design or current artifact establishes them. Do not impose phases or victory/scoring on a map that does not require them.
- For each affected transition, establish trigger, guard, state owner, effect, feedback, exit and recovery. Separate live score, final result, reward and cleanup; check duplicate/reordered callbacks, retries, disconnect, death, abort or reload where reachable. Keep independent player, team, arena and session state isolated when the design requires it. Do not introduce multi-arena behavior by default.
- Resolve behavior-pack/resource-pack dependencies, manifest and Script API versions, experiments and edition-specific capability availability against the selected target. Distinguish stable, preview/beta and experimental behavior. Preserve unknown fields; missing capability evidence is not a confirmed gameplay defect.
- Trace a source event to the actual receiver, action and state owner. A matching identifier or method name is not sufficient to infer a player/entity type, execution or effect. Keep authored transitions separate from observed gameplay.
- Prefer filtered queries, bounded spatial scope, event-driven registries where appropriate and reuse of stable data. When work is scheduled, bound each unit, coalesce duplicates, prevent overlap, bound retries with backoff and stop obsolete callbacks. Account for concurrent sessions and aggregate workload, not just one arena. Avoid concentrating noncritical recovery into one tick. Do not add a scheduler or cache when the current direct path is sufficient.

## Java, plugins and mods

- Identify the exact Java target, server/client side, loader/API and mapping versions before choosing an adapter. Do not translate Bedrock names or behavior into Java without evidence.
- For Paper/Bukkit, respect lifecycle, registration and thread/scheduler requirements of the target API. Keep world/domain semantics distinct from API adapters and client/server payloads. Avoid version-bound internals unless an actual requirement and compatibility evidence justify them.
- For Fabric, check entrypoint/environment and current mappings; prefer supported events/APIs before mixins. Ensure lifecycle-bound state is cleaned up on disconnect, world change or shutdown when applicable. Preserve the agreed wire meaning across client/server adapters.
- Distinguish persistent world identity/lifecycle from transient runtime loading. Treat import, conversion, replacement, backup and deletion as explicit operations; preserve original artifacts and data unless an authorized, validated transaction changes them.

## Assets, visual effects and building

- Distinguish entity geometry from block-cell structures. Use approved reference images and numeric constraints as appearance/scale authority; generated mesh, render or preview is a candidate, not the requirement. Resolve materially conflicting views before affected work.
- For entity assets, establish silhouette, primary masses, hierarchy, pivots/locators and geometry/UV relationships before dependent texture or animation work. Preserve accepted upstream identity and correct the actual faulty owner. Inspect representative matched views; static pose/geometry checks do not prove continuous motion. Check relevant contact, clearance and loop behavior with appropriate playback evidence.
- For mapped textures, distinguish atlas/UV defects from styling/material defects. Preserve relevant UV relationships and verify mapped appearance, not merely PNG contents. Do not convert unsupported animation, material or MoLang behavior into an invented equivalent.
- For particles, start with the visual purpose, scale, spawn space, lifetime, timing and silhouette. Prefer one coherent effect/layer where sufficient. Remove redundant births, invisible layers and excessive overlap before weakening readable cues; consider population, per-particle work, transparency, collision and event fan-out. A static estimate or editor budget is not a measured in-game limit.
- For spatial design, derive layout and interaction boundaries from approved player routes, capacity and objectives. Check relevant entrances, exits, access, clearance and readable cues. Do not invent dimensions or claim measured playability from a conceptual layout.
- For mesh-to-block conversion, establish orientation, grid scale and occupancy first. Prove full blocks before adding shape-specific stairs/slabs where needed; test supported facing, half, shape and other applicable states with small primitive cases before composition. Preserve exact block-state semantics, occupancy, support and protected regions when selecting materials; color similarity alone is insufficient. Separate conversion, serialization and runtime placement defects. Manual downstream polish does not prove the original converter produced the result.

## World data and format integrity

- Bind the selected world/archive and target format; do not mix versions or infer world contents from a filename. Treat Bedrock LevelDB/NBT/structure formats and Java world/schematic formats as distinct contracts.
- For a Bedrock database reader that may write locks or logs, inspect an owned working snapshot instead of opening the immutable original. Bound record counts, individual and total bytes. Retain unknown records without guessing their semantics.
- Separate binary transport/serialization from semantic decoding and higher-level behavior. Preserve untouched original bytes, unknown fields and version-specific data; do not disable parser safety limits or execute embedded gameplay code merely to inspect an artifact.
- For an authorized conversion or repair, trace the first incorrect representation, check affected consumers and retained data, and distinguish inspection from publication. A serialized file is not proof of successful native import or placement.

## Evidence and STOP

- Bind findings to the exact current source or artifact, expected behavior and affected scope. Prior maps, screenshots or successful checks at another revision do not prove the current result.
- Match the proof to the claim: source review establishes authored/static facts; executed checks establish only their exercised contract; editor/emulator observations establish only the tested surface; native Minecraft client/server observations establish only the observed target behavior. Distinguish visual quality, gameplay correctness, compatibility and measured performance.
- Use the existing evaluation/review contract when needed. Check relevant negative cases and regressions, reusing unaffected evidence. If target runtime or required evidence is unavailable or held, report the exact unknown or NOT_EXECUTED; do not substitute CI/cloud or claim activation, native PASS, or efficiency improvement without matching proof.
- STOP when the requested scope is complete at the supported proof level. Do not expand the work merely to use more specialist knowledge.

## Provenance boundary

Internal synthesis of reusable guidance from selected OpenITStudios M-prefix repository sources: entity/structure authoring, map analysis, native runtime, Paper/Fabric/world management, mesh-to-block conversion, and gameplay specification. Not an upstream Skill, version catalog, imported product procedure or runtime receipt. Product-specific paths, implementations, data, thresholds, permissions and holds remain local. Resolve exact platform/API claims against applicable current target evidence; this reference does not attest them.

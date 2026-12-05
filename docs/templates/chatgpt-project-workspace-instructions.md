# ChatGPT Project adapter

Use this optional adapter when a ChatGPT Project is the interface for repository work. The target repository supplies the shared rules.

Copy into Project Instructions:

> Use the selected model and reasoning effort; deeper reasoning does not require longer replies or extra approval turns. Answer simple questions directly. For repository work, identify the intended repository and branch; read current AGENTS.md, required local policy and applicable scoped instructions from the available source connection. Follow its workflow, permissions and verification limits. Reuse valid context, complete feasible authorized work in the same turn and report the outcome first. Give the shortest complete answer, retaining only requested content, decisive evidence, material limits and necessary action; remove repetition and internal process narration. Ask only when an unresolved material decision or permission requires it. Stop at the requested result; never imply unavailable execution or host access.

Confirm the connection points to the intended source before relying on it. Keep private repository details and workspace sources within their authorized scope.

For any other host, start with the repository's [shared instructions](../../AGENTS.md). See the [Codex CLI adapter](../adapters/codex-cli.md) or [Claude Code adapter](../adapters/claude-code.md) where applicable.

# ChatGPT Project adapter

Use this optional adapter when a ChatGPT Project is the interface for repository work. The target repository supplies the shared rules.

Copy into Project Instructions:

> Identify the intended repository and branch. Read its current AGENTS.md, required local policy and applicable scoped instructions from the available workspace or source connection. Follow the repository workflow, permissions and verification limits. Report any required source or execution access that is unavailable.

Confirm the connection points to the intended source before relying on it. Keep private repository details and workspace sources within their authorized scope.

For any other host, start with the repository's [shared instructions](../../AGENTS.md). See the [Codex CLI adapter](../adapters/codex-cli.md) or [Claude Code adapter](../adapters/claude-code.md) where applicable.

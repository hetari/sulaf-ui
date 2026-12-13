# ADR-0006: Separate agent files for contributors and users

## Status

Accepted

## Context

Two kinds of agent meet Sulaf: one that changes this repository, and one that works in a user's project. They need different rules.

## Decision

- Contributors: `AGENTS.md`. `CLAUDE.md` imports it. `pnpm agents:sync` generates the always-on Cursor rule and the Copilot instructions from its "Hard rules". `pnpm check` fails if they differ.
- Users: `skills/sulaf`. Its item list is copied from the build, and CI fails if it is stale.
- No agent rules as registry items ([ADR-0003](0003-cli-behaviour.md), S10).

## Consequences

Change a rule in `AGENTS.md` only, then run `pnpm agents:sync`.

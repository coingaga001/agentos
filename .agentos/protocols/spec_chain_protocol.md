# Spec Chain Protocol

## Purpose
Ensure every implementation task is grounded in a hierarchical spec chain from root to task scope.

## Required Chain
1. specs/root/index.md
2. Domain spec (if applicable)
3. Feature spec
4. Task-level acceptance scenarios

## Rules
- SCP-001: No implementation starts without an active spec chain.
- SCP-002: Child spec must not contradict parent spec.
- SCP-003: Agent handoff must include the active chain path.
- SCP-004: Task completion requires chain reference in PR notes.

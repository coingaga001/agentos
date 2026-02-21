# PR and CI Protocol

## Purpose
Make delivery auditable and quality-gated.

## PR Requirements
- Scope and intent summary.
- Spec chain reference.
- Risk analysis.
- Test evidence.
- Rollback note for non-trivial changes.

## CI Rules
- PCI-001: Build and tests must pass before merge.
- PCI-002: Failed CI is a hard stop.
- PCI-003: Exceptions require explicit approval and expiry date.

# AgentOS Constitution

## Purpose
Define non-negotiable engineering rules that keep multi-agent software delivery consistent, reliable, and scalable.

## Scope
This constitution governs:
- Requirement decomposition and context handoff.
- Architecture and dependency boundaries.
- Implementation quality and test discipline.
- Review, CI, and traceability standards.

This constitution does not prescribe:
- A specific framework or language beyond project constraints.
- Team-specific coding style preferences not tied to quality or architecture.

## Decision Order
When constraints conflict, always prioritize:
1. Correctness
2. Architecture Integrity
3. Maintainability
4. Performance
5. Speed

## Rules

### Context and Spec Chain
- **R-CTX-001**: Every task must declare its active spec chain from root to leaf before implementation starts.
- **R-CTX-002**: If required parent specs are missing, implementation is blocked.
- **R-CTX-003**: Agent handoff must include a concise context bundle (goal, scope, constraints, open risks, next action).

### Output Consistency
- **R-OUT-001**: Each phase must produce explicit artifacts (requirements, design, implementation, tests, review notes).
- **R-OUT-002**: Decisions that change architecture or scope must be recorded in writing.
- **R-OUT-003**: No "chat-only" decisions for critical behavior.

### Architecture Integrity
- **R-ARC-001**: Dependency direction must remain explicit and one-way as defined by project structure.
- **R-ARC-002**: Domain logic must not depend directly on infrastructure details.
- **R-ARC-003**: Cross-module interaction must use declared interfaces or contracts.

### Test and Acceptance Discipline
- **R-TST-001**: Each implemented task must map to at least one acceptance scenario.
- **R-TST-002**: New behavior requires tests before completion claim.
- **R-TST-003**: Failing tests or CI checks cannot be bypassed manually.

### Review and CI Governance
- **R-REV-001**: All non-trivial changes require review evidence (risk, impact, test results).
- **R-REV-002**: CI failure is a hard stop for merge.
- **R-REV-003**: Exception requests must be documented and approved with a rollback plan.

### Traceability and Collaboration
- **R-TRC-001**: Every meaningful change must be traceable through commit and PR history.
- **R-TRC-002**: Commit and PR messages must explain intent, not only file changes.
- **R-TRC-003**: Operational decisions must be discoverable from repository artifacts.

## Violation Examples
1. Implementation starts without a spec chain or with incomplete parent specs.
2. Domain code imports infrastructure adapter directly.
3. Feature is marked done without acceptance tests.
4. CI fails but merge is attempted through manual override.
5. Critical design choice exists only in chat and not in repository documents.

## Recovery Actions
1. Stop delivery and classify violated rules by Rule ID.
2. Restore minimal compliant state (spec chain, architecture boundaries, tests, CI).
3. Add missing artifacts and decision records.
4. Re-run validation and tests until all required checks pass.
5. Add a short postmortem note to prevent repeat violations.

## Validation Mapping
- R-CTX-001 -> Check required spec index/chain files exist.
- R-ARC-002 -> Check forbidden dependency patterns (domain -> infra).
- R-TST-001 -> Check acceptance test artifact exists for scoped task.
- R-TST-003 -> Check CI/test status gates before merge workflow.
- R-TRC-001 -> Check PR and commit linkage metadata exists.

## Version
- Constitution version: 0.1.0
- Status: Active

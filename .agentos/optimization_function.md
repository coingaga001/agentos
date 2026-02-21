# Optimization Function

## Objective
Provide a deterministic decision function for engineering trade-offs in multi-agent development.
The function is global and must be used whenever constraints conflict.

## Priority Order
Always optimize in this order:
1. Correctness
2. Architecture Integrity
3. Maintainability
4. Performance
5. Speed

## Tie-break Rules
- OF-001: If correctness is uncertain, stop and gather evidence before implementation.
- OF-002: If architecture and speed conflict, preserve architecture and reduce scope.
- OF-003: If maintainability and performance conflict, choose maintainability unless measured performance SLO is violated.
- OF-004: Local optimization cannot violate global architecture constraints.
- OF-005: Temporary exceptions require owner, expiry date, and rollback plan.

## Decision Procedure
For every non-trivial decision:
1. State decision context and constraints.
2. List options (at least two).
3. Evaluate options against the priority order.
4. Choose the highest-ranked compliant option.
5. Record rationale and expected impact.

## Decision Log Format
- Decision ID
- Context
- Options considered
- Priority analysis
- Selected option
- Risks and mitigations
- Owner and timestamp

## Conflict Scenarios
1. Correctness vs Speed:
   - Rule: choose correctness, reduce scope, never ship known incorrect behavior.
2. Architecture Integrity vs Delivery Deadline:
   - Rule: preserve boundary, defer feature slice, avoid structural debt.
3. Maintainability vs Micro-optimization:
   - Rule: keep readable and testable code unless profiling proves SLO risk.
4. Performance vs Development Simplicity:
   - Rule: keep simple design first, optimize only with measured bottleneck evidence.
5. Speed vs Review/Test Discipline:
   - Rule: do not bypass tests or CI; fast delivery cannot skip quality gates.

## Non-goals
- This function does not replace product prioritization.
- This function does not approve shipping with failing quality gates.

## Version
- Optimization function version: 0.1.0
- Status: Active

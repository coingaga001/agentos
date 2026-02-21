# Project Structure

## Purpose
Define the minimum repository structure and dependency boundaries required for consistent multi-agent development.

## Scope
This template defines:
- Baseline directories and required files.
- Module boundaries and dependency direction.
- Structural rules that can be validated automatically.

## Baseline Tree
.
+-- .agentos
|   +-- constitution.md
|   +-- optimization_function.md
|   +-- project_structure.md
|   +-- protocols
|   |   +-- spec_chain_protocol.md
|   |   +-- role_protocol.md
|   |   +-- tdd_protocol.md
|   |   +-- pr_ci_protocol.md
|   +-- playbooks
|       +-- feature_delivery.md
|       +-- bugfix_flow.md
|       +-- refactor_flow.md
+-- specs
|   +-- root
|       +-- index.md
+-- src
|   +-- domain
|   +-- application
|   +-- infra
|   +-- interfaces
|   +-- shared
|   +-- main.ts
+-- tests
|   +-- acceptance
|   +-- unit
+-- README.md
+-- package.json
+-- tsconfig.json

## Dependency Boundaries
- S-DIR-001: domain can depend on shared only.
- S-DIR-002: application can depend on domain and shared.
- S-DIR-003: infra can depend on application, domain, and shared.
- S-DIR-004: interfaces can depend on application and shared.
- S-DIR-005: no module may depend on tests.

## Interface Rules
- S-INT-001: Cross-module calls must go through declared interfaces or application services.
- S-INT-002: Domain code must not import infra implementation paths.
- S-INT-003: Adapter code belongs in infra and must not leak into domain.

## Naming and Placement Rules
- S-NAM-001: One module directory per bounded context concern.
- S-NAM-002: Shared utilities must be side-effect free and reusable.
- S-NAM-003: Acceptance tests live in tests/acceptance and map to spec scenarios.

## Violation Examples
1. src/domain imports src/infra.
2. Business rules implemented only in infra adapter code.
3. Cross-module coupling done by deep relative imports bypassing interfaces.
4. Acceptance behavior added without corresponding tests/acceptance coverage.

## Recovery Actions
1. Move misplaced code to the correct layer.
2. Introduce missing interface contracts.
3. Replace forbidden imports with allowed dependency flow.
4. Add missing acceptance and unit tests.
5. Re-run validation and tests.

## Validation Mapping
- S-DIR-002 -> check directory existence and allowed dependency patterns.
- S-INT-002 -> check forbidden import patterns (domain -> infra).
- S-NAM-003 -> check acceptance test directory and minimum file presence.

## Version
- Project structure version: 0.1.0
- Status: Active

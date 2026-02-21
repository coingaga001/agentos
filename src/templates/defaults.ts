export const CONSTITUTION_TEMPLATE = `# AgentOS Constitution

## Purpose
Define the minimum non-negotiable rules for reliable multi-agent delivery.

## Scope
This constitution governs context, architecture boundaries, quality gates, and traceability.
Everything else is implementation detail.

## Decision Order
When constraints conflict, always prioritize:
1. Correctness
2. Architecture Integrity
3. Maintainability
4. Performance
5. Speed

## Rules

### Core Hard Constraints (P0)
- **R-CTX-001**: Every implementation task must reference a valid spec chain starting from specs/root/index.md.
- **R-ARC-002**: Domain layer must not directly depend on infra layer.
- **R-TST-001**: Each delivered behavior must include acceptance test coverage.
- **R-TST-003**: Failed tests or CI checks cannot be bypassed.
- **R-REQ-001**: Constitution, optimization function, structure, and validation mapping must exist.
- **R-TRC-001**: Meaningful changes must be traceable in commit/PR history.

### Recommended Constraints (P1)
- Role, TDD, and PR/CI protocol files should be present and used.
- Playbooks should guide feature, bugfix, and refactor flows.
- These are recommended for v0.1 and can become hard gates later.

## Violation Examples
1. Implementation starts without root spec chain reference.
2. Domain code imports infra directly.
3. Feature is marked done without acceptance tests.
4. CI is red but merge is still attempted.
5. Core baseline files are deleted or missing.

## Recovery Actions
1. Stop delivery and classify violated Rule IDs.
2. Restore missing baseline files and boundaries.
3. Add required tests and rerun checks.
4. Re-run validation and CI until green.
5. Record a short prevent-repeat note.

## Validation Mapping
- R-CTX-001 -> Check specs/root/index.md exists.
- R-ARC-002 -> Check forbidden dependency patterns (domain -> infra).
- R-TST-001 -> Check tests/acceptance exists.
- R-REQ-001 -> Check core baseline files exist.
- R-TST-003 and R-TRC-001 -> Enforced by CI and repository workflow.

## Version
- Constitution version: 0.1.0
- Status: Active
`;

export const OPTIMIZATION_FUNCTION_TEMPLATE = `# Optimization Function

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
`;

export const PROJECT_README_TEMPLATE = (projectName: string): string => `# ${projectName}

This project is initialized by AgentOS.

## Quick start

\`\`\`bash
npm install
npm run build
\`\`\`

## AgentOS baseline
- \`.agentos/constitution.md\`
- \`.agentos/optimization_function.md\`
- \`.agentos/project_structure.md\`
- \`.agentos/validation_mapping.md\`
- \`.agentos/protocols/*\`
- \`.agentos/playbooks/*\`
- \`specs/root/index.md\`
`;

export const PROJECT_STRUCTURE_TEMPLATE = `# Project Structure

## Purpose
Define the minimum repository structure and boundaries.

## Scope
This template defines required directories, dependency boundaries, and validation points.

## Baseline Tree
.
+-- .agentos
|   +-- constitution.md
|   +-- optimization_function.md
|   +-- project_structure.md
|   +-- validation_mapping.md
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
- S-DIR-004: no runtime module may depend on tests.

## Interface Rules
- S-INT-002: Domain code must not import infra implementation paths.

## Naming and Placement Rules
- S-NAM-003: Acceptance tests live in tests/acceptance and map to spec scenarios.

## Violation Examples
1. src/domain imports src/infra.
2. Acceptance behavior added without tests/acceptance coverage.
3. Core .agentos baseline files are removed.

## Recovery Actions
1. Restore core baseline files.
2. Remove forbidden domain -> infra dependency.
3. Add missing acceptance tests.
4. Re-run validation and tests.

## Validation Mapping
- S-DIR-001 -> check required directories exist.
- S-INT-002 -> check forbidden import patterns (domain -> infra).
- S-NAM-003 -> check acceptance test directory and minimum file presence.

## Version
- Project structure version: 0.1.0
- Status: Active
`;

export const SPEC_CHAIN_PROTOCOL_TEMPLATE = `# Spec Chain Protocol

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
`;

export const ROLE_PROTOCOL_TEMPLATE = `# Role Protocol

## Purpose
Define clear role responsibilities for multi-agent collaboration.

## Roles
- Product: define outcome and acceptance criteria.
- Architect: define boundaries, interfaces, and risks.
- Implementer: deliver code aligned to specs and tests.
- Reviewer: verify correctness, architecture, and risk handling.
- Tester: verify acceptance scenarios and regression safety.

## Rules
- RLP-001: One active role context at a time per task step.
- RLP-002: Role output must be explicit and documented.
- RLP-003: Role handoff must include open risks and next action.
`;

export const TDD_PROTOCOL_TEMPLATE = `# TDD Protocol

## Purpose
Enforce test-driven delivery for predictable and verifiable AI development.

## Cycle
1. Define acceptance scenario.
2. Write failing test.
3. Implement minimum passing code.
4. Refactor while keeping tests green.

## Rules
- TDD-001: No completion claim without tests for new behavior.
- TDD-002: Acceptance tests must map to feature scenarios.
- TDD-003: Regression tests required for bug fixes.
`;

export const PR_CI_PROTOCOL_TEMPLATE = `# PR and CI Protocol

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
`;

export const SPEC_ROOT_INDEX_TEMPLATE = `# Root Spec Index

## System Objective
Define the long-term product and architecture intent.

## Global Constraints
- Follow constitution and optimization function.
- Keep dependency direction explicit.
- Preserve testability and reviewability.

## Active Domains
- TODO: add domain specs.
`;

export const FEATURE_DELIVERY_PLAYBOOK_TEMPLATE = `# Feature Delivery Playbook

1. Build spec chain (root -> domain -> feature -> task).
2. Define acceptance scenarios.
3. Implement via TDD cycle.
4. Validate structure and rules.
5. Submit PR with evidence.
`;

export const BUGFIX_FLOW_PLAYBOOK_TEMPLATE = `# Bugfix Flow Playbook

1. Reproduce bug with a failing test.
2. Identify root cause.
3. Implement minimal fix.
4. Add regression test.
5. Validate and submit PR with root-cause note.
`;

export const REFACTOR_FLOW_PLAYBOOK_TEMPLATE = `# Refactor Flow Playbook

1. State target quality improvement.
2. Confirm behavior baseline with tests.
3. Apply small structural changes.
4. Keep tests green at each step.
5. Record architecture impact in PR.
`;

export const VALIDATION_MAPPING_TEMPLATE = `# Validation Mapping

## Purpose
Map AgentOS rules to executable checks and stable error codes.

## Error Output Contract
- Each validation finding must include: code, target, why, fix.
- Error code format: AOS-VAL-<GROUP>-<NUMBER>.

## Mapping
- R-REQ-001 -> AOS-VAL-REQ-* -> core baseline files exist.
- R-CTX-001 -> AOS-VAL-CTX-001 -> specs/root/index.md exists.
- R-ARC-002 -> AOS-VAL-S-INT-002 -> forbid domain -> infra imports.
- R-TST-001 -> AOS-VAL-TST-001 -> tests/acceptance directory exists.
- R-TST-003 -> enforced by CI job status.
- R-TRC-001 -> enforced by Git history and PR process.

## Notes
- Keep this mapping aligned with src/commands/validate.ts.
- Any new rule must add a mapping before release.
`;

export const STARTER_PACKAGE_JSON_TEMPLATE = (projectName: string): string =>
  JSON.stringify(
    {
      name: projectName.toLowerCase().replace(/\s+/g, "-"),
      version: "0.1.0",
      private: true,
      type: "module",
      scripts: {
        build: "tsc -p tsconfig.json",
        start: "node dist/main.js"
      },
      devDependencies: {
        "@types/node": "^24.5.2",
        typescript: "^5.9.2"
      }
    },
    null,
    2
  ) + "\n";

export const STARTER_TSCONFIG_TEMPLATE = `{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "outDir": "dist",
    "rootDir": "src",
    "strict": true,
    "skipLibCheck": true
  },
  "include": ["src/**/*.ts"]
}
`;

export const STARTER_MAIN_TS_TEMPLATE = `console.log("Hello from AgentOS TypeScript template.");
`;

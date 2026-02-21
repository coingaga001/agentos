import { access, readdir, readFile } from "node:fs/promises";
import path from "node:path";

type RequiredCheck = {
  code: string;
  path: string;
  why: string;
  fix: string;
};

type AdvisoryCheck = {
  code: string;
  path: string;
  why: string;
  fix: string;
};

type ValidationFinding = {
  code: string;
  target: string;
  why: string;
  fix: string;
};

const REQUIRED_CHECKS: RequiredCheck[] = [
  {
    code: "AOS-VAL-REQ-001",
    path: ".agentos",
    why: "AgentOS baseline folder is required.",
    fix: "Run `agentos init <project-name>` or recreate `.agentos`."
  },
  {
    code: "AOS-VAL-REQ-002",
    path: ".agentos/constitution.md",
    why: "Constitution defines non-negotiable engineering constraints.",
    fix: "Restore `.agentos/constitution.md` from template."
  },
  {
    code: "AOS-VAL-REQ-003",
    path: ".agentos/optimization_function.md",
    why: "Optimization function defines global trade-off decisions.",
    fix: "Restore `.agentos/optimization_function.md` from template."
  },
  {
    code: "AOS-VAL-REQ-004",
    path: ".agentos/project_structure.md",
    why: "Project structure contract is required for boundary validation.",
    fix: "Restore `.agentos/project_structure.md` from template."
  },
  {
    code: "AOS-VAL-REQ-006",
    path: ".agentos/validation_mapping.md",
    why: "Validation mapping is required for rule-to-check traceability.",
    fix: "Restore `.agentos/validation_mapping.md` from template."
  },
  {
    code: "AOS-VAL-SCP-001",
    path: "specs/root/index.md",
    why: "Root spec index is required to build spec chain context.",
    fix: "Restore `specs/root/index.md`."
  },
  {
    code: "AOS-VAL-DIR-001",
    path: "src",
    why: "Source directory is required for implementation layers.",
    fix: "Restore `src` directory."
  },
  {
    code: "AOS-VAL-TST-001",
    path: "tests/acceptance",
    why: "Acceptance test directory is required by TDD protocol.",
    fix: "Restore `tests/acceptance` directory."
  },
  {
    code: "AOS-VAL-TST-002",
    path: "tests/unit",
    why: "Unit test directory is required for module-level validation.",
    fix: "Restore `tests/unit` directory."
  }
];

const ADVISORY_CHECKS: AdvisoryCheck[] = [
  {
    code: "AOS-WARN-SCP-001",
    path: ".agentos/protocols/spec_chain_protocol.md",
    why: "Spec chain protocol helps stable context handoff.",
    fix: "Restore `.agentos/protocols/spec_chain_protocol.md`."
  },
  {
    code: "AOS-WARN-RLP-001",
    path: ".agentos/protocols/role_protocol.md",
    why: "Role protocol improves multi-agent consistency.",
    fix: "Restore `.agentos/protocols/role_protocol.md`."
  },
  {
    code: "AOS-WARN-TDD-001",
    path: ".agentos/protocols/tdd_protocol.md",
    why: "TDD protocol improves reliability for behavior changes.",
    fix: "Restore `.agentos/protocols/tdd_protocol.md`."
  },
  {
    code: "AOS-WARN-PCI-001",
    path: ".agentos/protocols/pr_ci_protocol.md",
    why: "PR/CI protocol supports quality gate governance.",
    fix: "Restore `.agentos/protocols/pr_ci_protocol.md`."
  },
  {
    code: "AOS-WARN-PLY-001",
    path: ".agentos/playbooks/feature_delivery.md",
    why: "Feature playbook improves delivery consistency.",
    fix: "Restore `.agentos/playbooks/feature_delivery.md`."
  },
  {
    code: "AOS-WARN-PLY-002",
    path: ".agentos/playbooks/bugfix_flow.md",
    why: "Bugfix playbook helps root-cause discipline.",
    fix: "Restore `.agentos/playbooks/bugfix_flow.md`."
  },
  {
    code: "AOS-WARN-PLY-003",
    path: ".agentos/playbooks/refactor_flow.md",
    why: "Refactor playbook helps keep changes safe.",
    fix: "Restore `.agentos/playbooks/refactor_flow.md`."
  },
  {
    code: "AOS-WARN-REQ-005",
    path: "README.md",
    why: "README supports onboarding and project discoverability.",
    fix: "Restore `README.md`."
  }
];

async function exists(projectRoot: string, relativePath: string): Promise<boolean> {
  try {
    await access(path.join(projectRoot, relativePath));
    return true;
  } catch {
    return false;
  }
}

async function getAllTsFiles(rootDir: string): Promise<string[]> {
  const files: string[] = [];
  const stack: string[] = [rootDir];

  while (stack.length > 0) {
    const current = stack.pop();
    if (!current) {
      continue;
    }
    const entries = await readdir(current, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(current, entry.name);
      if (entry.isDirectory()) {
        stack.push(fullPath);
      } else if (entry.isFile() && entry.name.endsWith(".ts")) {
        files.push(fullPath);
      }
    }
  }

  return files;
}

async function checkDomainInfraRule(projectRoot: string): Promise<string[]> {
  const violations: string[] = [];
  const domainDir = path.join(projectRoot, "src", "domain");
  if (!(await exists(projectRoot, "src/domain"))) {
    return violations;
  }

  const tsFiles = await getAllTsFiles(domainDir);
  const forbiddenPatterns = [/from\s+["'][^"']*\/infra\/[^"']*["']/g, /from\s+["'][^"']*infra[^"']*["']/g];

  for (const filePath of tsFiles) {
    const content = await readFile(filePath, "utf8");
    for (const pattern of forbiddenPatterns) {
      if (pattern.test(content)) {
        violations.push(`Domain depends on infra in ${path.relative(projectRoot, filePath)}`);
        break;
      }
    }
  }

  return violations;
}

function printFindings(findings: ValidationFinding[]): void {
  for (const finding of findings) {
    console.error(`[${finding.code}] ${finding.target}`);
    console.error(`  why: ${finding.why}`);
    console.error(`  fix: ${finding.fix}`);
  }
}

export async function runValidate(): Promise<void> {
  const projectRoot = process.cwd();
  const findings: ValidationFinding[] = [];
  const advisoryFindings: ValidationFinding[] = [];

  for (const check of REQUIRED_CHECKS) {
    if (!(await exists(projectRoot, check.path))) {
      findings.push({
        code: check.code,
        target: check.path,
        why: check.why,
        fix: check.fix
      });
    }
  }

  for (const check of ADVISORY_CHECKS) {
    if (!(await exists(projectRoot, check.path))) {
      advisoryFindings.push({
        code: check.code,
        target: check.path,
        why: check.why,
        fix: check.fix
      });
    }
  }

  const dependencyViolations = await checkDomainInfraRule(projectRoot);
  for (const violation of dependencyViolations) {
    findings.push({
      code: "AOS-VAL-S-INT-002",
      target: violation,
      why: "Domain layer must not depend directly on infra layer.",
      fix: "Move dependency behind an interface or application boundary."
    });
  }

  if (findings.length > 0) {
    console.error("Validation failed.");
    printFindings(findings);
    if (advisoryFindings.length > 0) {
      console.error("Advisory findings:");
      printFindings(advisoryFindings);
    }
    process.exitCode = 1;
    return;
  }

  if (advisoryFindings.length > 0) {
    console.warn("Validation passed with advisories.");
    printFindings(advisoryFindings);
    return;
  }

  console.log(`Validation passed. Hard checks: ${REQUIRED_CHECKS.length + 1}`);
}

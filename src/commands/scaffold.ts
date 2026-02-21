import { access, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import {
  BUGFIX_FLOW_PLAYBOOK_TEMPLATE,
  CONSTITUTION_TEMPLATE,
  FEATURE_DELIVERY_PLAYBOOK_TEMPLATE,
  OPTIMIZATION_FUNCTION_TEMPLATE,
  PROJECT_README_TEMPLATE,
  PROJECT_STRUCTURE_TEMPLATE,
  PR_CI_PROTOCOL_TEMPLATE,
  REFACTOR_FLOW_PLAYBOOK_TEMPLATE,
  ROLE_PROTOCOL_TEMPLATE,
  SPEC_CHAIN_PROTOCOL_TEMPLATE,
  SPEC_ROOT_INDEX_TEMPLATE,
  STARTER_MAIN_TS_TEMPLATE,
  STARTER_PACKAGE_JSON_TEMPLATE,
  STARTER_TSCONFIG_TEMPLATE,
  TDD_PROTOCOL_TEMPLATE,
  VALIDATION_MAPPING_TEMPLATE
} from "../templates/defaults.js";

type ScaffoldMode = "init" | "bootstrap";

async function writeFileIfMissing(filePath: string, content: string): Promise<void> {
  try {
    await access(filePath);
    return;
  } catch {
    await writeFile(filePath, content, "utf8");
  }
}

export async function writeAgentOsBaseline(targetPath: string, projectName: string, mode: ScaffoldMode): Promise<void> {
  await mkdir(path.join(targetPath, ".agentos", "protocols"), { recursive: true });
  await mkdir(path.join(targetPath, ".agentos", "playbooks"), { recursive: true });
  await mkdir(path.join(targetPath, "specs", "root"), { recursive: true });
  await mkdir(path.join(targetPath, "src", "domain"), { recursive: true });
  await mkdir(path.join(targetPath, "src", "application"), { recursive: true });
  await mkdir(path.join(targetPath, "src", "infra"), { recursive: true });
  await mkdir(path.join(targetPath, "src", "interfaces"), { recursive: true });
  await mkdir(path.join(targetPath, "src", "shared"), { recursive: true });
  await mkdir(path.join(targetPath, "tests", "acceptance"), { recursive: true });
  await mkdir(path.join(targetPath, "tests", "unit"), { recursive: true });

  const writeContent = mode === "init" ? writeFile : writeFileIfMissing;

  await writeContent(path.join(targetPath, ".agentos", "constitution.md"), CONSTITUTION_TEMPLATE);
  await writeContent(path.join(targetPath, ".agentos", "optimization_function.md"), OPTIMIZATION_FUNCTION_TEMPLATE);
  await writeContent(path.join(targetPath, ".agentos", "project_structure.md"), PROJECT_STRUCTURE_TEMPLATE);
  await writeContent(path.join(targetPath, ".agentos", "validation_mapping.md"), VALIDATION_MAPPING_TEMPLATE);
  await writeContent(path.join(targetPath, ".agentos", "protocols", "spec_chain_protocol.md"), SPEC_CHAIN_PROTOCOL_TEMPLATE);
  await writeContent(path.join(targetPath, ".agentos", "protocols", "role_protocol.md"), ROLE_PROTOCOL_TEMPLATE);
  await writeContent(path.join(targetPath, ".agentos", "protocols", "tdd_protocol.md"), TDD_PROTOCOL_TEMPLATE);
  await writeContent(path.join(targetPath, ".agentos", "protocols", "pr_ci_protocol.md"), PR_CI_PROTOCOL_TEMPLATE);
  await writeContent(path.join(targetPath, ".agentos", "playbooks", "feature_delivery.md"), FEATURE_DELIVERY_PLAYBOOK_TEMPLATE);
  await writeContent(path.join(targetPath, ".agentos", "playbooks", "bugfix_flow.md"), BUGFIX_FLOW_PLAYBOOK_TEMPLATE);
  await writeContent(path.join(targetPath, ".agentos", "playbooks", "refactor_flow.md"), REFACTOR_FLOW_PLAYBOOK_TEMPLATE);
  await writeContent(path.join(targetPath, "specs", "root", "index.md"), SPEC_ROOT_INDEX_TEMPLATE);

  if (mode === "init") {
    await writeFile(path.join(targetPath, "README.md"), PROJECT_README_TEMPLATE(projectName), "utf8");
    await writeFile(path.join(targetPath, "package.json"), STARTER_PACKAGE_JSON_TEMPLATE(projectName), "utf8");
    await writeFile(path.join(targetPath, "tsconfig.json"), STARTER_TSCONFIG_TEMPLATE, "utf8");
    await writeFile(path.join(targetPath, "src", "main.ts"), STARTER_MAIN_TS_TEMPLATE, "utf8");
    return;
  }

  await writeFileIfMissing(path.join(targetPath, "README.md"), PROJECT_README_TEMPLATE(projectName));
}

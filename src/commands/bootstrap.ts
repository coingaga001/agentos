import path from "node:path";
import { writeAgentOsBaseline } from "./scaffold.js";

export async function runBootstrap(): Promise<void> {
  const targetPath = process.cwd();
  const projectName = path.basename(targetPath);
  await writeAgentOsBaseline(targetPath, projectName, "bootstrap");
  console.log(`Bootstrapped AgentOS baseline in: ${targetPath}`);
}

import { access } from "node:fs/promises";
import path from "node:path";
import { writeAgentOsBaseline } from "./scaffold.js";

async function ensureTargetDoesNotExist(targetPath: string): Promise<void> {
  try {
    await access(targetPath);
  } catch (error: unknown) {
    const errno = error as NodeJS.ErrnoException;
    if (errno.code === "ENOENT") {
      return;
    }
    throw error;
  }

  throw new Error(`Target directory already exists: ${targetPath}`);
}

export async function runInit(projectNameArg: string | undefined): Promise<void> {
  const projectName = projectNameArg?.trim();
  if (!projectName) {
    throw new Error("Missing project name. Usage: agentos init <project-name>");
  }

  const targetPath = path.resolve(process.cwd(), projectName);
  await ensureTargetDoesNotExist(targetPath);
  await writeAgentOsBaseline(targetPath, projectName, "init");

  console.log(`Initialized AgentOS project at: ${targetPath}`);
}

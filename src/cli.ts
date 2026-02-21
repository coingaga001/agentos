#!/usr/bin/env node
import { runBootstrap } from "./commands/bootstrap.js";
import { runInit } from "./commands/init.js";
import { runValidate } from "./commands/validate.js";

function printHelp(): void {
  console.log(`AgentOS CLI

Usage:
  agentos init <project-name>    Initialize a new AgentOS project
  agentos bootstrap              Bootstrap AgentOS baseline in current repo
  agentos validate               Validate current project structure
  agentos --help                 Show help
`);
}

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  const command = args[0];

  if (!command || command === "--help" || command === "-h") {
    printHelp();
    return;
  }

  if (command === "init") {
    await runInit(args[1]);
    return;
  }

  if (command === "validate") {
    await runValidate();
    return;
  }

  if (command === "bootstrap") {
    await runBootstrap();
    return;
  }

  console.error(`Unknown command: ${command}`);
  printHelp();
  process.exitCode = 1;
}

main().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`AgentOS error: ${message}`);
  process.exitCode = 1;
});

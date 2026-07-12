#!/usr/bin/env node
import process from "node:process";
import { createRequire } from "node:module";
import { formatMachineInfo, getMachineInfo } from "../src/machine.js";
const packageJson = createRequire(import.meta.url)("../package.json");

const args = new Set(process.argv.slice(2));
const knownOptions = new Set(["--json", "--version", "-v", "--help", "-h"]);
if (args.has("--help") || args.has("-h")) {
  console.log(`debugging-fun [options]\n\nPrint non-sensitive macOS/Linux machine diagnostics.\n\n  --json       output JSON\n  --version    print the package version\n  -h, --help   show this help`);
} else if (args.has("--version") || args.has("-v")) {
  console.log(packageJson.version);
} else if ([...args].some((arg) => arg.startsWith("-") && !knownOptions.has(arg))) {
  console.error(`Unknown option. Run debugging-fun --help for usage.`);
  process.exitCode = 1;
} else if (!["darwin", "linux"].includes(process.platform)) {
  console.error(`debugging-fun supports macOS and Linux (detected ${process.platform}).`);
  process.exitCode = 1;
} else {
  const info = getMachineInfo();
  console.log(args.has("--json") ? JSON.stringify(info, null, 2) : formatMachineInfo(info));
}

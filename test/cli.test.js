import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import test from "node:test";

const cli = fileURLToPath(new URL("../bin/debugging-fun.js", import.meta.url));

test("CLI emits valid JSON", () => {
  const output = execFileSync(process.execPath, [cli, "--json"], { encoding: "utf8" });
  const info = JSON.parse(output);
  assert.ok(info.operatingSystem.platform);
  assert.ok(info.runtime.node);
});

test("CLI rejects unknown options", () => {
  const result = spawnSync(process.execPath, [cli, "--wat"], { encoding: "utf8" });
  assert.equal(result.status, 1);
  assert.match(result.stderr, /Unknown option/);
});

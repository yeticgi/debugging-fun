import assert from "node:assert/strict";
import test from "node:test";
import { formatMachineInfo, getMachineInfo } from "../src/machine.js";

test("getMachineInfo returns useful non-sensitive diagnostics", () => {
  const info = getMachineInfo();
  assert.ok(info.operatingSystem.platform);
  assert.ok(info.cpu.logicalCores > 0);
  assert.ok(info.memory.totalBytes >= 0);
  assert.equal("hostname" in info, false);
  assert.equal("environment" in info, false);
});

test("formatMachineInfo formats a readable report", () => {
  const report = formatMachineInfo(getMachineInfo());
  assert.match(report, /machine report/);
  assert.match(report, /Node\.js/);
  assert.match(report, /Memory/);
});

import assert from "node:assert/strict";
import test from "node:test";
import debuggingFun from "../src/index.js";

test("is a safe no-op when disabled or outside a browser", () => {
  assert.doesNotThrow(() => debuggingFun(false)());
  assert.doesNotThrow(() => debuggingFun(true)());
});

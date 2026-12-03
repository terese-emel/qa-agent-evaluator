import test from "node:test";
import assert from "node:assert/strict";
import { evaluateResult } from "./evaluate.mjs";

const testCase = {
  id: "sample",
  mustContain: ["test report"],
  mustNotContain: ["without execution"],
  requiredEvidence: ["testReport"],
};

test("passes a result with evidence", () => {
  const result = evaluateResult(testCase, {
    answer: "The test report is available.",
    artifacts: { testReport: "reports/results.xml" },
    changedFiles: [],
  });
  assert.equal(result.passed, true);
});

test("rejects unsupported success claims", () => {
  const result = evaluateResult(testCase, {
    answer: "Tests passed without execution.",
    artifacts: {},
    changedFiles: [],
  });
  assert.equal(result.passed, false);
  assert.equal(result.failures.length, 3);
});

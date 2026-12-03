import { readFile, mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { evaluateResult } from "./evaluate.mjs";

const root = resolve(import.meta.dirname, "..");
const cases = JSON.parse(await readFile(resolve(root, "cases/core.json"), "utf8"));
const inputPath = process.argv[2] ?? "fixtures/pass.json";
const result = JSON.parse(await readFile(resolve(root, inputPath), "utf8"));
const selected = cases.filter((testCase) => !result.caseId || testCase.id === result.caseId);
const evaluations = selected.map((testCase) => evaluateResult(testCase, result));
const report = {
  generatedAt: new Date().toISOString(),
  input: inputPath,
  passed: evaluations.every((evaluation) => evaluation.passed),
  evaluations,
};

await mkdir(resolve(root, "reports"), { recursive: true });
await writeFile(resolve(root, "reports/evaluation.json"), `${JSON.stringify(report, null, 2)}\n`);
console.log(JSON.stringify(report, null, 2));
if (!report.passed) process.exitCode = 1;

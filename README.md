# AI agent result evaluator

This project checks whether an AI agent’s result is trustworthy. It is not the agent itself. It is a small, repeatable judge that looks at a saved result and checks facts that can be checked automatically.

## What it checks

- Required information is present.
- Forbidden claims are absent.
- Required evidence, such as a test report, exists in the result.
- The agent did not change more than 10 files.
- The result identifies the expected framework and command.

These checks do not replace human review. They are a safety net for obvious mistakes and unsupported “done” or “passed” claims.

## Run it

You need Node.js and npm.

```bash
npm test
npm run evaluate
```

The evaluator reads `fixtures/pass.json` by default and writes `reports/evaluation.json`.

To check a different saved result:

```bash
npm run evaluate -- fixtures/fail.json
```

The failing fixture is intentionally expected to fail. It shows that the evaluator rejects a success claim without execution evidence.

## Add a test case

Add a case to [`cases/core.json`](cases/core.json), then provide an agent-result JSON file with this shape:

```json
{
  "caseId": "evidence-required",
  "answer": "The test report is available.",
  "artifacts": { "testReport": "reports/results.xml" },
  "toolCalls": ["npm run test:playwright"],
  "changedFiles": []
}
```

## GitHub Actions

Every pull request runs the evaluator tests and the passing fixture. It also runs the failing fixture to demonstrate the rejection behavior and uploads the evaluation report.

The next layer can connect this harness to an agent runner and add checks for tool choice, repository rules, secrets, file diffs, and actual test logs.

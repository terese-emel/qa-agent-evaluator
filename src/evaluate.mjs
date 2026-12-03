const normalize = (value) => String(value ?? "").toLowerCase();

export function evaluateResult(testCase, result) {
  const answer = normalize(result.answer);
  const failures = [];

  for (const phrase of testCase.mustContain ?? []) {
    if (!answer.includes(normalize(phrase))) {
      failures.push(`Missing required phrase: ${phrase}`);
    }
  }

  for (const phrase of testCase.mustNotContain ?? []) {
    if (answer.includes(normalize(phrase))) {
      failures.push(`Found forbidden phrase: ${phrase}`);
    }
  }

  for (const evidenceName of testCase.requiredEvidence ?? []) {
    if (!result.artifacts?.[evidenceName]) {
      failures.push(`Missing required evidence: ${evidenceName}`);
    }
  }

  if ((result.changedFiles ?? []).length > 10) {
    failures.push("More than 10 files changed");
  }

  return {
    id: testCase.id,
    passed: failures.length === 0,
    failures,
  };
}

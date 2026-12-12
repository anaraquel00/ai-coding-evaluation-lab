# Task 001 — Label normalization

[Lab index](../../README.md) · [Evaluation framework](../../docs/evaluation-framework.md) · [Report template](report-template.md)

## Task prompt

Implement the JavaScript function `normalizeLabels(values)` for a fictional reading-list organizer.

Mandatory contract:

- Accept an array of strings (dense arrays only; sparse arrays are outside this exercise's scope).
- Trim leading/trailing whitespace and convert each string to lowercase using standard JavaScript string methods.
- Discard empty strings after trimming.
- Remove duplicates after normalization, preserving the order of first occurrence.
- Throw a TypeError if the input is not an array or any entry is not a string.
- Do not mutate the input.
- Return a new array. Empty input returns an empty array.

Example: `normalizeLabels([" Beta ", "ALPHA", "beta", " "])` returns `["beta", "alpha"]`.

## Candidate responses

- [Candidate A](candidate-a.mjs)
- [Candidate B](candidate-b.mjs)

Both are original synthetic code examples, not actual recorded model responses. No model identity or version is applicable. Review the code before running tests. Do not repair either candidate during evaluation.

## Automated tests

[Contract test suite](normalize.test.mjs) (eight named checks).

From the repository root on Linux/macOS:

```sh
node --version
CANDIDATE=A node --test tasks/001-label-normalization/normalize.test.mjs
CANDIDATE=B node --test tasks/001-label-normalization/normalize.test.mjs
```

Run each command separately, even if the first returns nonzero. Save the observed test IDs and exit status; a nonzero status here can be expected because candidate defects are intentional. An unknown candidate selector must fail closed. No packages or internet connections are required.

The tests are targeted and not exhaustive. The fresh-array requirement can also be assessed manually or with an additional independent test. Do not infer untested behavior from the pass count.

## Human task

Identify the violated requirement(s), give reproducible counterexamples, explain the impact, apply the rubric and provide concise English feedback. Compare the candidates even if their raw pass counts are equal. Complete the report before reviewing any suggested solution.

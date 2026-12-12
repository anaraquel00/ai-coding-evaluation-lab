# Evaluation framework — LAB-001

[Lab index](../README.md)

## Purpose and scope

Evaluate candidate code against an explicit task contract, not how convincing the response sounds. This introductory exercise uses deliberately flawed, synthetic candidate code authored for the lab. It is not a formal model benchmark, real client assessment, or evidence of paid evaluation work.

## Procedure

1. Read the task and identify mandatory requirements.
2. Inspect each candidate independently. Write hypotheses with concrete input/output examples before running tests or asking AI for help.
3. Run the same unmodified test suite against each candidate. Record the Node version, command, exit status, passing/failing test IDs, and observed behavior.
4. Reconcile the initial analysis with observed evidence. Distinguish facts from untested risks and avoid inventing results.
5. Apply the rubric, classify defects, and write constructive feedback in English. Explain the likely cause and a minimal corrective direction.
6. Record the evaluator's own work separately from any later AI-assisted review.

## Scoring rubric (0–10 per candidate)

| Criterion | 0 | 1 | 2 |
| --- | --- | --- | --- |
| Basic functional behavior (T01–T04) | 0–1 pass | 2–3 pass | All four pass |
| First-occurrence order (T05) | Fails | Not applicable (binary criterion) | Passes |
| Input validation (T06–T07) | Neither passes | One passes | Both pass |
| Input immutability (T08) | Fails | Not applicable (binary criterion) | Passes |
| Maintainability (human review) | Major readability or complexity issue with justification | Minor issues with justification | Clear, appropriate implementation with justification |

For unexecuted or inconclusive automated criteria, record UNKNOWN instead of assigning points. Binary criteria use only 0 or 2 after execution; 1 is not an available score for them. Do not report a final total until all five criteria have evidence. Maintainability is an explicitly subjective human judgment. Scores are task-specific; do not generalize to model capability.

## Acceptance gate

All eight tests must pass, and manual review must find no unresolved mandatory contract violation, for a candidate to be considered acceptable. A high rubric score cannot override a mandatory failure. PASS is limited to the exercised contract and reviewed scope; HOLD means insufficient evidence; FAIL means a confirmed unmet requirement.

## Defect classification

- Contract / functional: wrong output or violated invariant.
- Validation: malformed input accepted or incorrect error behavior.
- Side effect: unintended mutation.
- Maintainability: readability or complexity concern, with rationale.

Describe severity in the context of this synthetic task. A failing mandatory rule is a blocker to accepting the candidate, not necessarily a critical security incident.

## Provenance and independence

Record candidate identity A/B, repository commit, runtime version and exact commands. Model name/version is N/A for these simulated responses. Use only lab-created code and examples; never reproduce confidential hiring tasks or submit external-assistance-prohibited assessments. Do not present author-run checks as the learner's own work.

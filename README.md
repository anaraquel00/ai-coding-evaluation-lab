# AI Coding Evaluation Lab

An independent laboratory for evaluating AI coding assistance with reproducible tasks, explicit acceptance criteria, and human review.

## Current status

First evaluation exercise: original synthetic coding candidates and a runnable contract test suite. Human evaluation is pending; no real model benchmark or professional assessment result is claimed.

## Scope

The lab separates task requirements, candidate code, automated evidence and human judgments. The first task uses fictional candidate responses authored for this repository, not outputs attributed to real models.

## Getting started

Requires Node.js 22 or later (verified with 22.16.0). No package installation, network access or commercial infrastructure is required.

1. Read the [evaluation framework and rubric](docs/evaluation-framework.md).
2. Read [Task 001 — Label normalization](tasks/001-label-normalization/README.md).
3. Review both candidate files independently, record your initial findings, and only then run the tests.
4. Complete the [human evaluation report template](tasks/001-label-normalization/report-template.md) in your own words.

Both candidates deliberately contain defects. Nonzero test exits are expected for the exercise; they are not a passing product release. The author's verification is separate from the learner's independent assessment.

## Working principles

- Human-led decisions, explicit acceptance criteria, AI assistance where useful, and independent review.
- Evidence-based validation with actual commands and results; test-driven verification where applicable.
- PASS / HOLD / FAIL gate decisions before a change is proposed for merge.

Evaluation datasets must be synthetic or explicitly cleared for public release. Preserve prompts, model or tool versions, task inputs, acceptance criteria, and observed outputs when publishing an evaluation.

## Security and independence

This project is independent of commercial RQS work. Never use proprietary RQS Studio code, production systems, real customer data, or credentials. Use synthetic data and independent implementations. See `SECURITY.md` and `AGENTS.md`.

## Contributing

See `CONTRIBUTING.md` for pull request and validation expectations. Human authorization is required before merging.

## License

Copyright (c) 2026 Ana Raquel de Holanda Barros.

Original source code and associated software documentation are licensed under Apache-2.0. Standalone evaluation datasets and third-party materials require separate licensing decisions.

SPDX-License-Identifier: Apache-2.0

See [LICENSE](LICENSE) for the applicable terms.

No license is granted by this repository to proprietary RQS Studio assets, commercial infrastructure, trademarks, music, literary works outside the stated scope, or third-party materials without appropriate rights.

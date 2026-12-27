# Agent Instructions

## Purpose
This repository contains the official AIVT website: a static, frontend-only Astro site with no backend. AIVT is a working name, defined in `src/config/site.ts`. Application work still needs an issue that describes it. The integration branch is `dev`.

## Before every task
1. Read this file and `CLAUDE.md`.
2. Read `CONTEXT.md` and only the relevant files under `docs/` and `.claude/skills/`.
3. Inspect the existing repository structure and affected files before proposing or editing anything.
4. Identify the exact scope, existing behavior, dependencies, and acceptance criteria.
5. If essential product or technical information is missing, record the uncertainty or ask; do not guess.

## Engineering principles
- Prefer the smallest complete change. Follow DRY, KISS, and YAGNI.
- Do not perform unrelated refactors, speculative fixes, or broad formatting changes.
- Preserve existing routes, content, integrations, accessibility, SEO behavior, responsive behavior, and deployment assumptions unless the issue explicitly changes them.
- Do not add dependencies, frameworks, services, or infrastructure without a clear requirement.
- Do not invent AIVT capabilities, customer claims, testimonials, metrics, pricing, integrations, release dates, or guarantees.
- Treat product facts in `docs/PROJECT_OVERVIEW.md` as the current documented baseline, but verify implementation details against the desktop product source when that source is available.
- Keep public-facing claims aligned with verified product behavior. Mark unverified claims for confirmation rather than publishing them.

## GitHub workflow
For each implementation task:
1. Create or use a GitHub issue describing one bounded task and its acceptance criteria.
2. Create a feature branch from the issue's intended base branch.
3. Implement the task in small, reviewable steps.
4. Run the relevant checks and report any checks that could not be run.
5. Commit the completed changes with clear, focused commit messages.
6. Open a pull request linked to the issue and summarize scope, decisions, checks, and known limitations.
7. Stop at the pull request. **Never merge a pull request.** The repository owner reviews and merges it.

Do not push unrelated changes to the default branch. Do not rewrite shared history or force-push unless explicitly authorized.

## Documentation discipline
- Update relevant documentation when a change affects architecture, routes, content rules, integrations, or workflows.
- Keep decisions and unresolved questions explicit.
- Distinguish confirmed facts, proposed direction, and open decisions.
- Avoid duplicating large sections across files; link to the source document instead.

## Reporting
At completion, report:
- What changed.
- Files added or modified.
- Commands/checks run and their results.
- Any assumptions, unresolved decisions, or limitations.
- The issue and pull request links.

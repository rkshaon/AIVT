# Claude Code Instructions

Start by reading `AGENTS.md`. It defines the repository workflow and non-negotiable engineering rules.

Then read:
- `CONTEXT.md` for the project and product context.
- `docs/PROJECT_OVERVIEW.md` for the documented AIVT product baseline.
- The specific planning document(s) relevant to the current issue.
- A skill in `.claude/skills/` only when its description matches the task.

## Current project direction
This repository is for the AIVT public website, not the AIVT desktop application itself. The site is a static Astro application with no backend. Vue is not installed; add it only when an interaction needs client-side state. Run `npm run verify` before opening a PR (see `README.md`).

## Important boundaries
- Do not add dependencies unless the issue needs them.
- Do not assume the desktop application's backend is the website's content API. Its framework and public API contract have not yet been verified.
- Do not assume a CMS, hosting provider, domain configuration, analytics provider, form service, or deployment pipeline.
- Do not publish product claims that have not been verified against the current desktop application.
- Keep unknown decisions in `docs/OPEN_DECISIONS.md`.

## Working style
Work issue by issue, inspect before editing, make minimal changes, run relevant checks, commit, and open a PR. Never merge the PR.

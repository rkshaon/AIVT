---
name: astro-vue-implementation
description: Use when implementing or reviewing pages, layouts, components, or interactive islands in the AIVT Astro and Vue website. Do not use to initialize the application unless the task explicitly requests scaffolding.
---

# Astro + Vue Implementation

## Before editing
1. Read `AGENTS.md`, `CLAUDE.md`, and the relevant technical/design docs.
2. Inspect the existing Astro configuration, routes, layouts, components, package scripts, and conventions.
3. Confirm the exact route or component scope and acceptance criteria.
4. Check whether the requirement can be implemented with Astro and semantic HTML before adding Vue client-side behavior.

## Implementation rules
- Prefer Astro for page composition, static content, layouts, and server-rendered output.
- Use Vue only for interactions that need client-side state or behavior.
- Keep client islands small and choose the least permissive hydration strategy that meets the requirement.
- Do not hydrate static content without a reason.
- Preserve accessibility, keyboard operation, reduced-motion behavior, responsive layouts, metadata, and crawlable content.
- Reuse established components and tokens. Do not introduce a second design system.
- Avoid unnecessary global state, dependencies, and abstractions.
- Do not assume a backend exists or invent API endpoints.
- Do not add a package manager, Node version, CSS framework, or hosting adapter without confirming project decisions.

## Validation
Run the checks defined by the repository. At minimum, use the available type, lint, and production build checks when applicable. Report checks that are unavailable.

## Completion
Summarize changed routes/components, user-visible behavior, validation, and any remaining issues. Follow the repository PR workflow; never merge.

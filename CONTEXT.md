# AIVT Website Context

## Repository purpose
This repository is intended for the official public website for AIVT. It is separate from the AIVT desktop application's source repository.

## Product in brief
AIVT is a local-first desktop application for creating short films with generative AI video models. Its documented workflow is:

**Cast → Story → Generate → Edit → Export**

The product is intended to help creators organize the filmmaking process rather than act as a one-click text-to-video generator.

## Website direction
The website is expected to explain the product, communicate its differentiators, help visitors understand the workflow, and provide relevant product resources. A marketing website with a documentation/help area has been discussed as an initial direction; the final sitemap and content scope remain open.

## Frontend direction
- Static [Astro](https://astro.build/) site; no backend.
- TypeScript (strict), plain CSS with custom properties, Markdown content collections for docs.
- Vue is approved for interactive islands but not installed, because no current page needs it.

## Product facts and confidence
Use `docs/PROJECT_OVERVIEW.md` as the documented product baseline. It contains facts shared during planning, not a substitute for checking the current desktop application source. In particular, real provider integrations and some platform capabilities require validation before being represented as production-ready public claims.

## Working rules
Read `AGENTS.md` and `CLAUDE.md` before starting. Use `docs/OPEN_DECISIONS.md` to track unknowns. Follow issue → branch → implementation → commit → PR. The repository owner performs review and merge.

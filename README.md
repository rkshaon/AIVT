# AIVT Official Website

This repository is for the official AIVT website.

AIVT (working name) is a local-first desktop application for creating short films with generative AI video models. This static website explains it. There is no backend.

## Current status
Version 1 of the site is implemented. It is not deployed: domain, hosting and product-claim review are still open.

## Development

Requires Node.js 22.23.4 or later (`.nvmrc` pins 24.18.0) and pnpm (`package.json` pins 10.30.3; `corepack enable` provides it if it is missing).

```sh
nvm use
pnpm install
pnpm dev          # local development server
pnpm verify       # type check, production build, link and metadata checks
pnpm preview      # serve the built site from dist/
pnpm dev:host     # development server, reachable from your local network
pnpm preview:host # built site, reachable from your local network
```

For the `:host` commands, open the "Network" address printed in the terminal on another device on the same network. Anyone on that network can reach the server, so use them only on networks you trust.

Set `SITE_URL` (for example in the hosting platform's build settings) once the domain is confirmed. Canonical URLs, the sitemap and the robots `Sitemap:` line are generated only when it is set.

The product name lives in `src/config/site.ts`.

## Docker

The site can be built and served as a container: static files behind nginx, no Node in the runtime image.

```sh
docker compose up --build   # serves the site at http://localhost:8080
```

Or without compose:

```sh
docker build -t aivt-website .
docker run --rm -p 8080:80 aivt-website
```

`SITE_URL` is an optional build arg; when set, the sitemap and canonical URLs are generated:

```sh
SITE_URL=https://example.com docker compose up --build
# or: docker build --build-arg SITE_URL=https://example.com -t aivt-website .
```

The image is what the deploy workflow runs on the server ([Deployment and release](docs/DEPLOYMENT_AND_RELEASE.md)).

## Deployment

GitHub Actions (`.github/workflows/deploy.yml`) verifies pull requests with `pnpm verify` and deploys the Docker container to the owner's server over SSH on every push to `dev` (manual runs and rollbacks via `workflow_dispatch`). Server prerequisites and deploy behavior are in [Deployment and release](docs/DEPLOYMENT_AND_RELEASE.md); the workflow's variables and secret are documented in [GitHub Actions configuration](docs/GITHUB_ACTIONS.md).

## Landing pages
Campaign pages live at `/launch/waitlist/`, `/launch/contact/` and `/launch/how-it-works/`. Set `waitlistUrl` and `contactEmail` in `src/config/landing.ts`; a page with an empty value appears in `pnpm dev` but is left out of production builds. The pages are not linked from the site and are hidden from search engines. Social preview images need `SITE_URL`.

## Technology
See [Technical direction](docs/TECHNICAL_DIRECTION.md). Check [Open Decisions](docs/OPEN_DECISIONS.md) before integrating any external service.

## Start here

1. [Agent workflow](AGENTS.md)
2. [Claude Code instructions](CLAUDE.md)
3. [Project context](CONTEXT.md)
4. [Product overview](docs/PROJECT_OVERVIEW.md)
5. [Website requirements](docs/WEBSITE_REQUIREMENTS.md)
6. [Information architecture](docs/INFORMATION_ARCHITECTURE.md)
7. [Technical direction](docs/TECHNICAL_DIRECTION.md)
8. [Content and SEO guidelines](docs/CONTENT_AND_SEO.md)
9. [Design direction](docs/DESIGN_DIRECTION.md)
10. [Deployment and release](docs/DEPLOYMENT_AND_RELEASE.md)
11. [GitHub Actions configuration](docs/GITHUB_ACTIONS.md)
12. [Open decisions](docs/OPEN_DECISIONS.md)
13. [Roadmap](docs/ROADMAP.md)
14. [Claims to verify before launch](docs/CLAIMS_TO_VERIFY.md)

## Contribution workflow

Every bounded task should be tracked in a GitHub issue, implemented on a feature branch, committed, and submitted as a pull request. Do not merge pull requests; the repository owner reviews and merges them.

# Deployment and Website Release

## Status
The build is `pnpm build`, producing static files in `dist/`, served from the root of a domain.

Confirmed 2026-12-28: the site runs as a Docker container (`Dockerfile`, `docker-compose.yml`) on the owner's own server and is deployed by GitHub Actions over SSH (see [CI/CD](#cicd-github-actions)). The production domain exists; its value is supplied at build time through the `SITE_URL` repository variable and is intentionally not recorded in this repository.

Still unsettled: production DNS records, TLS termination on the server, deployment approval, analytics, and error monitoring.

## CI/CD (GitHub Actions)
The pipeline mirrors the `bestcomputerhub.com` setup. `.github/workflows/deploy.yml` runs three jobs:

- **test** — `pnpm verify` (type check, production build, link and metadata checks) on pull requests and pushes.
- **docker-release** — parallel with test: builds the Docker image and pushes it to GHCR (`ghcr.io/rkshaon/aivt:latest`, plus branch and short-SHA tags). Pull requests build and validate the image but do not push.
- **deploy** — pushes to `dev` only: over SSH it writes a `docker-compose.yml` into `/var/www/aivt.rkshaon.info` on the server, logs into GHCR, and runs `docker compose pull && up -d --remove-orphans`. The deploy creates the directory itself; nothing needs to exist beforehand.

Pull requests run checks and a test build only; there are no preview deployments.

### GitHub configuration
Repository secrets (**Settings → Secrets and variables → Actions → Secrets**):

| Secret | Example | Purpose |
|---|---|---|
| `SITE_URL` | `https://aivt.rkshaon.info` | Production domain, baked into the image at build time (sitemap, canonical URLs) |
| `SSH_HOST` | `103.25.122.117` | Server address |
| `SSH_USER` | `shaon` | SSH user; must be able to run `docker` |
| `SSH_PRIVATE_KEY` | — | Private key authorized for `SSH_USER` on the server |
| `SSH_PORT` | `22` | Optional; defaults to `22` |

### Server prerequisites
- Docker Engine with the Docker Compose plugin.
- A TLS-terminating reverse proxy pointing the production domain at `127.0.0.1:8080` (where the compose file publishes the container); the container serves plain HTTP only.
- DNS pointing the production domain at the server.

### Rollback
On the server: `cd /var/www/aivt.rkshaon.info`, change the image tag in `docker-compose.yml` to a previous `ghcr.io/rkshaon/aivt:<short-sha>`, then `docker compose up -d`. Or re-run the deploy from the last good commit.

## Requirements to settle
- Production DNS records and TLS termination on the server.
- Production deployment approval process (GitHub `production` environment rules).
- Analytics and privacy requirements, if any.
- Sitemap, robots, canonical URL, and redirect configuration.
- Error monitoring and uptime expectations.

## Release content
If the website links to desktop installers or release notes:
- Link only to official, verified release assets.
- State supported operating systems and requirements accurately.
- Make version numbers and release dates match the actual release.
- Explain known platform limitations where they affect installation or updates.
- Do not imply that an integration or platform is supported until it has been tested.

## Security
- Never commit API keys, tokens, credentials, or private environment files.
- Prefer no secrets at all for a static marketing site. The accepted secrets are the deployment ones (`SITE_URL`, `SSH_HOST`, `SSH_USER`, `SSH_PRIVATE_KEY`, optional `SSH_PORT`); the key grants deploy access to the server — keep them only in the GitHub Actions secret store and rotate the key if it leaks.
- If a future integration requires secrets, document the data flow and store secrets only in the deployment platform's secret manager.
- Do not expose private provider credentials in browser-delivered code.

## Launch checklist
Complete [Claims to verify](CLAIMS_TO_VERIFY.md) first. Publish a privacy notice before promoting the waitlist or contact pages.

The final checklist depends on the selected hosting and domain. At minimum, verify production build, responsive layouts, accessibility, links, metadata, redirects, sitemap, robots rules, download links, and support links.

# Deployment and Website Release

## Status
The build is `pnpm build`, producing static files in `dist/`, served from the root of a domain.

Confirmed 2026-12-28: the site runs as a Docker container (`Dockerfile`, `docker-compose.yml`) on the owner's own server and is deployed by GitHub Actions over SSH (see [CI/CD](#cicd-github-actions)). The production domain exists; its value is supplied at build time through the `SITE_URL` repository variable and is intentionally not recorded in this repository.

Still unsettled: production DNS records, TLS termination on the server, deployment approval, analytics, and error monitoring.

## CI/CD (GitHub Actions)
`.github/workflows/deploy.yml` runs two jobs:

- **verify** — `pnpm verify` (type check, production build, link and metadata checks) for every pull request targeting `dev` and every push to `dev`.
- **deploy** — pushes to `dev` and manual runs only: builds the Docker image with `SITE_URL`, copies it to the server over SSH, health-checks it on a temporary container, then swaps it in as the `aivt-website` container. SHA-tagged images stay on the server for rollbacks.

Pull requests run checks only; there are no preview deployments.

### GitHub configuration
Repository variables:

| Variable | Required | Default | Purpose |
|---|---|---|---|
| `SITE_URL` | yes | — | Production domain, baked into the build (sitemap, canonical URLs) |
| `SSH_HOST` | yes | — | SSH target, e.g. `deploy@203.0.113.10` |
| `SSH_KNOWN_HOSTS` | yes | — | Pinned host key(s): output of `ssh-keyscan -t ed25519,rsa your-server` |
| `SSH_PORT` | no | `22` | SSH port |
| `DEPLOY_BIND` | no | `127.0.0.1` | Interface the container publishes on (`0.0.0.0` only if nothing else fronts it) |
| `DEPLOY_PORT` | no | `8080` | Port the container publishes on |

Repository secret:

| Secret | Purpose |
|---|---|
| `SSH_PRIVATE_KEY` | Private key whose public half is in `~/.ssh/authorized_keys` on the server |

### Server prerequisites
- Docker Engine and `curl`.
- A TLS-terminating reverse proxy or load balancer pointing at `DEPLOY_BIND:DEPLOY_PORT`; the container serves plain HTTP only.
- DNS pointing the production domain at the server.

### Rollback
Every deploy leaves previous SHA-tagged images on the server. Either:
- Run the workflow manually (Actions → CI and deploy → Run workflow) from the last good commit, or
- On the server: `docker rm -f aivt-website && docker run -d --name aivt-website --restart unless-stopped -p 127.0.0.1:8080:80 aivt-website:<good-sha>`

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
- Prefer no secrets at all for a static marketing site. The one accepted secret is `SSH_PRIVATE_KEY`, which grants deploy access to the server; keep it only in the GitHub Actions secret store and rotate it if it leaks.
- If a future integration requires secrets, document the data flow and store secrets only in the deployment platform's secret manager.
- Do not expose private provider credentials in browser-delivered code.

## Launch checklist
Complete [Claims to verify](CLAIMS_TO_VERIFY.md) first. Publish a privacy notice before promoting the waitlist or contact pages.

The final checklist depends on the selected hosting and domain. At minimum, verify production build, responsive layouts, accessibility, links, metadata, redirects, sitemap, robots rules, download links, and support links.

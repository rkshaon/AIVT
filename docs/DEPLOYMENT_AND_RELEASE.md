# Deployment and Website Release

## Status
The build is `pnpm build`, producing static files in `dist/`, served from the root of a domain. No hosting provider, domain, CI/CD workflow or deployment target has been confirmed.

A `Dockerfile` and `docker-compose.yml` can build and serve the site as a container (nginx serving `dist/`). This is a serving option only; it does not settle the hosting decision below.

## Requirements to settle
- Production domain and DNS ownership.
- Hosting platform.
- Preview deployment strategy for pull requests.
- Production deployment approval and rollback process.
- Setting `SITE_URL` in the build environment (the only variable).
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
- Prefer no secrets at all for a static marketing site.
- If a future integration requires secrets, document the data flow and store secrets only in the deployment platform's secret manager.
- Do not expose private provider credentials in browser-delivered code.

## Launch checklist
Complete [Claims to verify](CLAIMS_TO_VERIFY.md) first. Publish a privacy notice before promoting the waitlist or contact pages.

The final checklist depends on the selected hosting and domain. At minimum, verify production build, responsive layouts, accessibility, links, metadata, redirects, sitemap, robots rules, download links, and support links.

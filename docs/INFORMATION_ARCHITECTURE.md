# Website Information Architecture

## Status
Draft proposal. This structure is not a final sitemap.

## Proposed primary navigation
- Product
- Features
- How it works
- Resources
- Download

"Resources" is proposed as a navigation group, not a page of its own. It would link to Documentation and Updates / Changelog, each only once it has real content.

## Proposed pages

| Page | Purpose | Notes |
|---|---|---|
| Home | Explain AIVT and direct visitors to the main product journey | Lead with a clear, verified value proposition |
| Product / Overview | Explain what AIVT is and who it serves | Avoid describing it as one-click generation |
| Features | Explain capabilities by workflow and differentiator | Publish only verified capabilities |
| How it works | Walk through Cast → Story → Generate → Edit → Export | Use the actual product workflow |
| Character consistency | Explain the character workflow and its current limits | Avoid implying perfect consistency |
| Local-first & BYOK | Explain local storage and provider-key model | Security/privacy wording requires verification |
| Downloads | Provide supported installers and version information | Only list current, tested builds |
| Documentation | Setup, provider configuration, workflow guides, troubleshooting | Decide whether this lives in Astro content or a separate docs system |
| Updates / Changelog | Communicate releases and meaningful changes | Publish only confirmed release notes |
| About / Contact | Explain the project and provide a support path | Owner to confirm contact channel |

## Navigation principles
- Keep the primary navigation short.
- Use one clear primary call to action, likely a download action when a stable public release exists.
- Do not show download CTAs that lead to unavailable or unverified builds.
- Make documentation discoverable from product and download pages.
- Keep legal, privacy, and support links in the footer when their content is ready.

## Decisions required
See `OPEN_DECISIONS.md` for audience priority, final sitemap, documentation approach, calls to action, contact channel, and launch scope.

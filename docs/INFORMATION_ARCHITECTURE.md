# Website Information Architecture

## Status
Version 1 sitemap, adopted so the site could be built in one pass. The owner may change it.

## Proposed primary navigation
- Features
- How it works
- Characters
- Local-first & BYOK
- Docs
- Download

## Proposed pages
| Page | Route | Purpose |
|---|---|---|
| Home | `/` | Explain the product and who it is for |
| Features | `/features/` | Capabilities by workflow step, and product boundaries |
| How it works | `/how-it-works/` | Cast → Story → Generate → Edit → Export |
| Character consistency | `/character-consistency/` | Character workflow and its limits |
| Local-first & BYOK | `/local-first-byok/` | Local storage and the provider-key model |
| Docs | `/docs/` | Conceptual getting-started guides |
| Download | `/download/` | Release availability |
| About | `/about/` | What the project is |
| Not found | `/404.html` | Recovery links |

Campaign landing pages (`/launch/waitlist/`, `/launch/contact/`, `/launch/how-it-works/`) share one template and copy, with one call to action each. They are deliberately unlinked, without main navigation, and `noindex`.

Not in version 1, because there is no real content or channel yet: Updates / Changelog, Contact / Support, Privacy, Terms.

## Navigation principles
- Keep the primary navigation short.
- The primary call to action is "See how it works" until a public build exists; then it becomes the download.
- Do not show download CTAs that lead to unavailable or unverified builds.
- Make documentation discoverable from product and download pages.
- Keep legal, privacy, and support links in the footer when their content is ready.

## Decisions required
See `OPEN_DECISIONS.md` for what is still open.

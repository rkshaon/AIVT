# Open Decisions

This is the source of truth for unresolved website decisions. Do not silently choose values for these items during implementation.

| Area | Decision needed | Current status |
|---|---|---|
| Audience | Which audience is the primary visitor: solo filmmakers, creators, studios/agencies, or a defined subset? | Open; all three addressed meanwhile |
| Conversion | What is the main action: download, join a waitlist, request access, contact, or another action? | Open for the main site ("See how it works" meanwhile); campaign pages test three actions |
| Product status | What is the current public release status and which builds may be linked? | Must verify |
| Brand | What logo, colors, fonts, and visual references should guide the site? | Open; provisional tokens in use |
| Domain | What is the official website domain? | Open |
| Hosting | Which hosting/deployment platform should be used? | Open |
| Contact | What official support/contact channels should be published? Also needed: waitlist form link and contact email for the campaign pages. | Open |
| Analytics | Is analytics required? If yes, which provider and privacy policy? | Open |
| Legal | Who supplies and approves privacy, terms, and other legal content? | Open |
| Downloads | Where will official installers and release notes be hosted? | Open |
| Product claims | Which provider integrations, OS support, security statements, and feature limits are verified for the current release? | Must verify |

## Decision rule
Resolve only the decisions needed for the current milestone. Record the decision, date, and rationale here when the owner confirms it. Do not block unrelated documentation work on decisions that can safely remain open.

## Resolved decisions

Confirmed decisions, plus defaults adopted to get version 1 built. The Rationale column says which is which.

| Area | Decision | Date | Rationale |
|---|---|---|---|
| Scope | Build the entire website now | 2026-12-27 | Owner request |
| Backend | None; fully static, frontend only | 2026-12-27 | Owner request |
| Product name | "AIVT" as a working name | 2026-12-27 | Owner: for the time being |
| Sitemap | See `INFORMATION_ARCHITECTURE.md` | 2026-12-27 | Default adopted; owner may change |
| Documentation | In this Astro site | 2026-12-27 | Default adopted; owner may change |
| Content editing | Markdown in Git, no CMS | 2026-12-27 | Default adopted; owner may change |
| Site language | English only | 2026-12-27 | Default adopted; owner may change |
| Toolchain | pnpm 10.30.3; Node.js 22.23.4 or later, 24.18.0 pinned | 2026-12-27 | pnpm: owner request. Node: Astro 7 minimum |
| TypeScript | Strict | 2026-12-27 | Default adopted; owner may change |
| Styling | Plain CSS with custom properties | 2026-12-27 | Default adopted; no extra dependency |
| Landing pages | Three campaign pages: waitlist, contact, how it works | 2026-12-27 | Owner request |

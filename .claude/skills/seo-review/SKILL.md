---
name: seo-review
description: Use when auditing or improving technical SEO, page metadata, crawlability, internal linking, structured data, or launch SEO readiness for the AIVT website.
---

# SEO Review

## Audit first
- Read `AGENTS.md`, `CLAUDE.md`, and `docs/CONTENT_AND_SEO.md`.
- Inspect the actual routes, rendered output, metadata implementation, sitemap, robots rules, canonical URLs, and deployment configuration.
- Report findings with exact file/route references and severity.
- If asked to audit only, do not modify files.

## Review checklist
- Unique, accurate title and meta description per indexable page.
- Logical headings and semantic HTML.
- Crawlable internal links and meaningful URL structure.
- Canonical URLs consistent with the confirmed production domain.
- Appropriate Open Graph metadata.
- Correct image alt text.
- Sitemap and robots directives appropriate to the deployed environment.
- No accidental noindex, broken redirects, duplicate content, or orphaned key pages.
- Structured data only when supported by visible page content.
- No unsupported product claims in titles, descriptions, or social previews.

## Fixing
When implementation is authorized, make the smallest changes needed to address verified issues. Do not add SEO libraries or structured data speculatively.

## Report
Separate confirmed defects from recommendations. Include routes/files inspected, changes made (if any), and validation performed.

# Technical Direction

## Selected direction
- **Astro** is the selected framework direction for the website.
- **Vue** may be used for interactive UI components where client-side behavior provides clear value.
- Prefer Astro-rendered pages and content-first delivery by default.

## Architectural principles
- Use Astro pages/layouts for the majority of the site.
- Use Vue islands selectively for genuinely interactive components.
- Avoid converting static content into client-rendered applications.
- Keep components small and focused; do not introduce global state unless a real cross-component need exists.
- Keep content separate from presentation where it improves editing and reuse.
- Build accessible semantic HTML first.
- Optimize images and fonts; avoid unnecessary third-party scripts.
- Preserve crawlability and meaningful metadata.

## Not yet decided
- Whether TypeScript is mandatory for all website source.
- Node.js and package-manager versions.
- Astro version and project structure.
- CSS framework or styling approach.
- Content storage: Astro Content Collections / Markdown, external CMS, or another approach.
- Whether documentation belongs in this Astro app or a separate docs platform.
- Whether the website needs a backend API at all.
- Hosting, build, preview, and deployment platform.

## Backend caution
The desktop product's backend technology and API contract have not been verified for this website. Do not assume it should be integrated. A marketing and documentation website may not need a backend initially.

## Dependency policy
Do not add integrations or dependencies speculatively. For each dependency, document the requirement it satisfies and consider whether Astro's built-in capabilities are sufficient.

## Scaffold gate
Do not initialize the Astro application until the owner confirms the open decisions that materially affect the initial scaffold. See `OPEN_DECISIONS.md`.

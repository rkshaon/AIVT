# Technical Direction

## Selected direction
- **Astro**, static output, no backend.
- **TypeScript** (strict) and plain CSS with custom properties.
- **pnpm**; Node.js 22.23.4 or later.
- Docs are Markdown files in `src/content/docs/`, loaded with Astro content collections.
- **Vue** may be added for interactive components where client-side behavior provides clear value. It is not installed today.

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
- Hosting, preview and deployment platform.
- Production domain.

## Backend caution
The website needs no backend. Do not integrate the desktop product's backend without a new, confirmed requirement.

## Dependency policy
Do not add integrations or dependencies speculatively. For each dependency, document the requirement it satisfies and consider whether Astro's built-in capabilities are sufficient.

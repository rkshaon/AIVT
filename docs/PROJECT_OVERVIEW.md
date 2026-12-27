# AIVT Product Overview

## Product summary
AIVT is a local-first desktop application for creating short films using generative AI video models. It organizes the filmmaking workflow into Cast, Story, Generate, Edit, and Export.

It is not positioned as a one-click text-to-video tool or a replacement for a full long-form professional editing suite.

## Core workflow

1. **Cast** — Create and manage characters, descriptions, appearance details, reference images, and character views.
2. **Story** — Develop a logline, synopsis, script, and scenes.
3. **Generate** — Generate video takes, explore alternatives, refine results, and select preferred takes.
4. **Edit** — Arrange material on a timeline, use transitions and text, manage music and dialogue ducking, and preview the result.
5. **Export** — Export the assembled short film.

The exact feature set and supported formats must be checked against the current desktop application before publication.

## Differentiators discussed
- Character consistency as a central filmmaking concern.
- Organization of projects, scenes, characters, and generated takes.
- User ownership and local storage of project assets.
- Bring Your Own Key (BYOK) provider access.
- A timeline-based editing workflow rather than a single prompt-and-render interaction.

These are positioning themes. Avoid quantitative or comparative superiority claims unless independently substantiated.

## Local-first and provider model
The documented architecture and product intent are:
- Projects, characters, generated takes, and final videos remain on the user's computer.
- Provider requests are made directly from the user's machine using the user's provider account.
- Provider credentials are encrypted locally.
- Project data is not stored on AIVT servers.

Before publishing security or privacy statements, verify the current implementation and wording with the product owner. Do not turn these notes into absolute security guarantees.

## Intended audience
The discussed audience includes:
- Solo filmmakers and independent creators.
- Content creators.
- Small studios and creative agencies.

The product is oriented toward short-form work, from brief clips to short films of a few minutes. Validate current product limits before publishing exact duration or format claims.

## Product boundaries
Do not describe AIVT as:
- A one-click text-to-video generator.
- A real-time collaborative editing platform.
- A long-form professional editing suite.

## Known validation gaps
- Real provider integrations had not yet been validated with real provider accounts in the product context shared during planning.
- macOS signing and update limitations had been noted.
- Cross-device settings synchronization was not implemented, despite being mentioned in an earlier welcome-screen context.
- Preview/mock mode can use real playable files without a provider account.

These are historical planning notes and may have changed. Verify the current desktop release before publishing status, compatibility, or integration claims.

## Website content rule
The website must clearly separate:
- Verified current capabilities.
- Planned or experimental capabilities.
- Unsupported capabilities.

Do not publish roadmap items as available features.

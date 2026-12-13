# 01Resolved Docs — agent guide

This repository is the documentation site for the 01Resolved API. It is a **Fumadocs** (Next.js) app migrated from Mintlify. Fumadocs conventions may differ from your training data — check its docs when unsure:

- Writing pages: https://fumadocs.dev/docs/next/markdown.md
- Organizing pages and folders: https://fumadocs.dev/docs/next/page-conventions.md
- Customizing the UI: https://fumadocs.dev/docs/next/guides/customize-ui.md
- Everything else: https://fumadocs.dev/llms.txt

## Layout

- `content/docs/**` — all documentation content (MDX + `meta.json` navigation)
- `components/mdx.tsx` — Mintlify-compatible component shims (Note/Warning/Card/Accordion/Steps) mapped to fumadocs-ui; use these component names in MDX
- `app/[[...slug]]/` — docs pages served at the site root (URLs like `/essentials/authentication`, preserved from Mintlify — do not move them under `/docs`)
- `app/llms.txt`, `app/llms-full.txt`, `app/llms.mdx/` — machine-readable markdown exports (generated, do not hand-edit)
- `app/api/mcp/route.ts` — MCP server exposing the docs to AI agents
- `proxy.ts` — content negotiation (Accept: text/markdown) and `.md` URL rewrites
- `scripts/update_project_slugs.py` — regenerates the project slugs page from the live API

## Rules

- Docs pages must stay at root-level URLs. External consumers link to them.
- Page frontmatter icons are PascalCase lucide icon names (`icon: "Rocket"`); they are converted by `lucideIconsPlugin` in `lib/source.ts`.
- Verify changes with `npm run build` — it typechecks and prerenders every page.
- The markdown export (`lib/source.ts` `jsxToMarkdown`) converts component JSX to plain markdown; if you add new components to MDX pages, extend it.

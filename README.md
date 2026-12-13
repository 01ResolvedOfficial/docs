# 01Resolved Docs

Documentation for the [01Resolved API](https://www.01resolved.com), built with [Fumadocs](https://fumadocs.dev) on Next.js.

## Develop

```bash
npm install
npm run dev   # http://localhost:3000
```

```bash
npm run build && npm start   # production
```

Content lives in `content/docs` as MDX. Navigation order and section titles are controlled by `meta.json` files next to the pages. Pages keep their original Mintlify URLs — the docs tree is served at the site root.

## Writing pages

Mintlify-flavored components still work in MDX — they are shimmed to fumadocs-ui in `components/mdx.tsx`:

- `<Note>`, `<Tip>`, `<Warning>`, `<Info>` → callouts
- `<Card>` / `<CardGroup>` / `<Columns>` → cards
- `<Accordion>`, `<Steps>` / `<Step>` → accordions and steps

Frontmatter: `title`, `description`, and optionally `icon` (a PascalCase [lucide](https://lucide.dev) icon name, e.g. `icon: "Rocket"`).

## For AI agents

The docs are built agent-first:

- **`/llms.txt`** — index of every page with links to markdown versions
- **`/llms-full.txt`** — the entire documentation in one markdown document
- **`<page>.md`** — every page is also served as markdown (e.g. `/essentials/authentication.md`)
- **Content negotiation** — request any page URL with `Accept: text/markdown` and get markdown instead of HTML
- **MCP server** — `/api/mcp` exposes `list_pages`, `get_page`, and `search_docs` tools to MCP clients:

```json
{
  "mcpServers": {
    "01resolved-docs": {
      "url": "https://docs.01resolved.com/api/mcp"
    }
  }
}
```

## Automation

`.github/workflows/update-project-slugs.yml` regenerates `content/docs/guides/project-slugs.mdx` from the live API every 6 hours and commits changes. Requires the `RESOLVED_API_KEY_LAUNCHES` secret.

## Deploy

A standard Next.js app — deploys cleanly to Vercel or any Node host (`npm run build && npm start`). Set `NEXT_PUBLIC_SITE_URL` to the public origin so OG images and the sitemap resolve correctly.

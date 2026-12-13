import { createMcpHandler } from 'mcp-handler';
import { z } from 'zod';
import { source, jsxToMarkdown } from '@/lib/source';

const handler = createMcpHandler(
  (server) => {
    server.registerTool(
      'list_pages',
      {
        description:
          'List every documentation page with its URL, title, and description. Use this to orient yourself in the 01Resolved docs before fetching a page.',
      },
      async () => {
        const pages = source.getPages().map((page) => ({
          url: page.url,
          markdown: `${page.url}.md`,
          title: page.data.title,
          description: page.data.description ?? null,
        }));
        return {
          content: [{ type: 'text', text: JSON.stringify(pages, null, 2) }],
        };
      },
    );

    server.registerTool(
      'get_page',
      {
        description:
          'Fetch the full markdown content of a documentation page by its path (e.g. "essentials/authentication" or "/api-reference/project/overview").',
        inputSchema: {
          path: z.string().describe('Page path, with or without leading slash, e.g. "guides/use-cases"'),
        },
      },
      async ({ path }) => {
        const slug = path.replace(/^\//, '').replace(/\.md$/, '');
        const page = source.getPage(slug === '' || slug === 'index' ? [] : slug.split('/'));
        if (!page) {
          return {
            content: [{ type: 'text', text: `Page not found: ${path}. Use list_pages to see valid paths.` }],
            isError: true,
          };
        }
        const text = jsxToMarkdown(await page.data.getText('processed'));
        return {
          content: [{ type: 'text', text: `# ${page.data.title}\n\n${text}` }],
        };
      },
    );

    server.registerTool(
      'search_docs',
      {
        description:
          'Full-text search across all documentation pages. Returns matching pages with titles, URLs, and text snippets.',
        inputSchema: {
          query: z.string().describe('Search query, e.g. "NAV premium discount" or "rate limit"'),
        },
      },
      async ({ query }) => {
        const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
        const results: { url: string; title: string; score: number; snippet: string }[] = [];

        for (const page of source.getPages()) {
          const text = jsxToMarkdown(await page.data.getText('processed'));
          const haystack = `${page.data.title}\n${page.data.description ?? ''}\n${text}`.toLowerCase();
          const hits = terms.filter((t) => haystack.includes(t));
          if (hits.length === 0) continue;

          const titleBoost = terms.some((t) => (page.data.title ?? '').toLowerCase().includes(t)) ? 3 : 0;
          const score = hits.length + titleBoost;

          const idx = haystack.indexOf(hits[0]);
          const snippet = text
            .slice(Math.max(0, idx - 80), idx + 160)
            .replace(/\s+/g, ' ')
            .trim();

          results.push({ url: page.url, title: page.data.title, score, snippet });
        }

        results.sort((a, b) => b.score - a.score);
        return {
          content: [
            {
              type: 'text',
              text: results.length
                ? JSON.stringify(results.slice(0, 10), null, 2)
                : `No pages matched "${query}". Try list_pages to browse the docs.`,
            },
          ],
        };
      },
    );
  },
  {
    serverInfo: {
      name: '01resolved-docs',
      version: '1.0.0',
    },
    instructions:
      'Docs server for the 01Resolved API: ownership coins, treasuries, NAV, decision markets. Use list_pages to orient, search_docs to find topics, get_page to read full content.',
  },
);

export { handler as GET, handler as POST, handler as DELETE };

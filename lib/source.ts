import { llms, loader } from 'fumadocs-core/source';
import { lucideIconsPlugin } from 'fumadocs-core/source/plugins/lucide-icons';
import { docsRoute } from './shared';
import { defineDocs } from 'fumadocs-mdx/macro';
import { metaSchema, pageSchema } from 'fumadocs-core/source/schema';

const docs = defineDocs({
  dir: 'content/docs',
  docs: {
    schema: pageSchema,
  },
  meta: {
    schema: metaSchema,
  },
});

// See https://fumadocs.dev/docs/headless/source-api for more info
export const source = loader({
  baseUrl: docsRoute,
  source: docs.toFumadocsSource(),
  plugins: [lucideIconsPlugin()],
});

// Convert Mintlify-flavored JSX components in the processed markdown to
// plain markdown so agents get clean text instead of raw JSX tags.
export function jsxToMarkdown(text: string): string {
  return text
    // <Card title="X" icon="..." href="Y">body</Card> -> markdown link
    .replace(/<Card\s+title="([^"]*)"[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/Card>/g,
      (_m, title, href, body) => `\n- [${title}](${href}): ${(body as string).trim().replace(/\s+/g, ' ')}\n`)
    // accordion -> bolded title + content
    .replace(/<Accordion\s+title="([^"]*)"[^>]*>([\s\S]*?)<\/Accordion>/g,
      (_m, title, body) => `\n**${title}**\n\n${(body as string).trim()}\n`)
    // callouts -> labeled content
    .replace(/<(Note|Warning|Tip|Info)>\s*/g, '\n**$1:** ')
    .replace(/<\/(Note|Warning|Tip|Info)>/g, '\n')
    // steps: keep the step titles as headings
    .replace(/<Step\s+title="([^"]*)"[^>]*>/g, '\n#### $1\n')
    .replace(/<\/Step>/g, '\n')
    // containers: strip entirely
    .replace(/<\/?(CardGroup|Columns|Steps)[^>]*>/g, '')
    // collapse excess blank lines
    .replace(/\n{3,}/g, '\n\n');
}

export const docsLlms = llms(source, {
  renderPage: async (page) => `# ${page.data.title} (${page.url})

${jsxToMarkdown(await page.data.getText('processed'))}`,
});

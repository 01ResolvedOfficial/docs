import { createGetUrl } from 'fumadocs-core/source';

export const appName = '01Resolved Docs';
export const docsRoute = '/';
export const docsImageRoute = '/og/docs';

export const gitConfig = {
  user: '01ResolvedOfficial',
  repo: 'docs',
  branch: 'main',
};

const getImageUrl = createGetUrl(docsImageRoute);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'image.png'];

  return { segments, url: getImageUrl(segments, page.locale) };
}

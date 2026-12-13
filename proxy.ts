import { NextRequest, NextResponse } from 'next/server';
import { isMarkdownPreferred } from 'fumadocs-core/negotiation';

// paths that never serve docs markdown
const RESERVED = /^\/(api\/|og\/|llms\.txt|llms-full\.txt|llms\.mdx|_next|favicon|logo\/|robots|sitemap)/;
const STATIC_FILE = /\.(svg|png|ico|css|js|json|xml|woff2?)$/;

export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (RESERVED.test(pathname) || STATIC_FILE.test(pathname)) {
    return NextResponse.next();
  }

  // `<page>.md` / `<page>.txt` URLs serve the markdown/plaintext representation
  if (/\.(md|txt)$/.test(pathname)) {
    return NextResponse.rewrite(new URL(`/llms.mdx${pathname}`, request.nextUrl));
  }

  // content negotiation: agents asking for markdown get markdown
  if (isMarkdownPreferred(request)) {
    const slug = pathname === '/' ? '/index' : pathname.replace(/\/$/, '');
    return NextResponse.rewrite(new URL(`/llms.mdx${slug}.md`, request.nextUrl), {
      headers: { Vary: 'Accept' },
    });
  }

  return NextResponse.next();
}

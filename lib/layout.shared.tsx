import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { gitConfig } from './shared';
import Image from 'next/image';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <span className="flex items-center gap-2">
          <Image src="/logo/dark.svg" alt="01Resolved" width={90} height={22} className="hidden dark:block h-5 w-auto" />
          <Image src="/logo/light.svg" alt="01Resolved" width={90} height={22} className="dark:hidden h-5 w-auto" />
          <span className="text-xs font-medium text-fd-muted-foreground border border-fd-border rounded-full px-2 py-0.5">Docs</span>
        </span>
      ),
      url: '/',
    },
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
    links: [
      {
        text: '01resolved.com',
        url: 'https://www.01resolved.com',
        external: true,
      },
    ],
  };
}

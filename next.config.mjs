import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  async redirects() {
    // fumadocs collapses `foo/index.mdx` to `/foo`; the Mintlify URLs used `/foo/index`
    return [
      { source: '/api-reference/decision-markets/index', destination: '/api-reference/decision-markets', permanent: true },
      { source: '/api-reference/ownership-coin-market/index', destination: '/api-reference/ownership-coin-market', permanent: true },
    ];
  },
};

export default withMDX(config);

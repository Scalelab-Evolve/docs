import { createMDX } from 'fumadocs-mdx/next';
import { mkdirSync, copyFileSync } from 'node:fs';

mkdirSync('public', { recursive: true });
copyFileSync('node_modules/mermaid/dist/mermaid.min.js', 'public/mermaid.min.js');
const pages = process.env.BUILD_PAGES === '1';
const withMDX = createMDX();

export default withMDX({
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? '',
  ...(pages ? { output: 'export', trailingSlash: true } : {}),
  reactStrictMode: true,
  devIndicators: false,
  experimental: { cpus: 4 },
  ...(!pages && { async redirects() {
    return [
      {source: '/', destination: '/zh/docs/roborsibench', permanent: false},
      {source: '/docs/:path*', destination: '/zh/docs/:path*', permanent: false},
      {source: '/:lang(zh|en)', destination: '/:lang/docs/roborsibench', permanent: false},
      {source: '/:lang(zh|en)/docs', destination: '/:lang/docs/roborsibench', permanent: false},
    ];
  } }),
});

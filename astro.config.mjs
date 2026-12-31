// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import preact from '@astrojs/preact';
import rehypeMermaid from 'rehype-mermaid';

export default defineConfig({
  site: 'https://naim-kim.github.io',
  base: '/cs-study',
  trailingSlash: 'always',
  integrations: [mdx(), preact()],
  markdown: {
    syntaxHighlight: { type: 'shiki', excludeLangs: ['mermaid'] },
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
    rehypePlugins: [[rehypeMermaid, { strategy: 'img-svg', dark: true }]],
  },
});

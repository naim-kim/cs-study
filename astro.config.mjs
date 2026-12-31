// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import preact from '@astrojs/preact';
import rehypeMermaid from 'rehype-mermaid';
import { unified } from '@astrojs/markdown-remark';

export default defineConfig({
  site: 'https://naim-kim.github.io',
  base: '/cs-study',
  trailingSlash: 'always',
  integrations: [mdx(), preact()],
  markdown: {
    syntaxHighlight: { type: 'shiki', excludeLangs: ['mermaid'] },
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
    // Mermaid is rendered to light + dark SVG at build time (needs Playwright Chromium).
    processor: unified({ rehypePlugins: [[rehypeMermaid, { strategy: 'img-svg', dark: true }]] }),
  },
});

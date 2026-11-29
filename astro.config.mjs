import { defineConfig } from 'astro/config';
import svelte from '@astrojs/svelte';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { makeLastmod } from './scripts/sitemap-lastmod.mjs';

const root = path.dirname(fileURLToPath(import.meta.url));
const lastmod = makeLastmod(root);

/** 建置好的頁面有 <meta name="robots" content="noindex">：頁面自己決定，sitemap 跟著排除 */
const isNoindex = (pathname) => {
  const file = path.join(root, 'dist', pathname, 'index.html');
  return fs.existsSync(file) && /<meta name="robots" content="noindex"/.test(fs.readFileSync(file, 'utf8'));
};

export default defineConfig({
  site: 'https://step-through.cherites.org',
  integrations: [
    svelte(),
    mdx(),
    sitemap({
      // 根路徑 / 只是跳轉到 /zh-TW/ 的頁面，404 與還沒有內容的章節、科目都是 noindex，不放進 sitemap
      filter: (page) => !isNoindex(new URL(page).pathname),
      serialize: (item) => {
        const mod = lastmod(new URL(item.url).pathname);
        return mod ? { ...item, lastmod: mod } : item;
      },
    }),
  ],
  i18n: {
    defaultLocale: 'zh-TW',
    locales: ['zh-TW'],
    routing: { prefixDefaultLocale: true },
  },
  // 內容裡的程式碼區塊是偽代碼，不上色（避免深色主題的淺色字落在淺色紙面上），由 .prose-plate pre 統一排版
  markdown: { syntaxHighlight: false },
  vite: { plugins: [tailwindcss()] },
});

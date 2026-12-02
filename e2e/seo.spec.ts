import { expect, test, unitUrl } from './fixtures';
import type { Page } from '@playwright/test';

const SITE = 'https://step-through.cherites.org';
const topics = ['insertion-sort', 'bubble-sort', 'selection-sort', 'merge-sort', 'quick-sort', 'avl-insert'];
const meta = (page: Page, sel: string) => page.locator(sel).first().getAttribute('content');
const ldTypes = (page: Page) =>
  page
    .locator('script[type="application/ld+json"]')
    .evaluateAll((els: Element[]) => els.map((e) => JSON.parse(e.textContent ?? '{}')['@type']));

test('首頁有 title、description、canonical，沒有 hreflang', async ({ page }) => {
  await page.goto('/zh-TW/');
  await expect(page).toHaveTitle(/步步看懂/);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.+/);
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
  // 只有一個語系，不輸出 hreflang
  await expect(page.locator('link[rel="alternate"][hreflang]')).toHaveCount(0);
});

{
  const lang = 'zh-TW';

  for (const slug of ['', ...topics]) {
    const label = slug || 'home';
    const path = slug ? unitUrl(slug) : `/${lang}/`;
    test(`${lang}/${label}：Open Graph、Twitter card 與 OG 圖`, async ({ page, request }) => {
      await page.goto(path);
      const expectedImage = `${SITE}/og/${lang}/${slug || 'home'}.png`;

      expect(await meta(page, 'meta[property="og:image"]')).toBe(expectedImage);
      expect(await meta(page, 'meta[property="og:image:width"]')).toBe('1200');
      expect(await meta(page, 'meta[property="og:image:height"]')).toBe('630');
      expect(await meta(page, 'meta[property="og:image:alt"]')).toBeTruthy();
      expect(await meta(page, 'meta[property="og:type"]')).toBe(slug ? 'article' : 'website');
      expect(await meta(page, 'meta[property="og:site_name"]')).toBeTruthy();
      // og:locale 是 zh_TW（底線），不是 lang 的連字號
      expect(await meta(page, 'meta[property="og:locale"]')).toBe('zh_TW');
      await expect(page.locator('meta[property="og:locale:alternate"]')).toHaveCount(0);
      expect(await meta(page, 'meta[name="twitter:card"]')).toBe('summary_large_image');
      expect(await meta(page, 'meta[name="twitter:image"]')).toBe(expectedImage);
      expect(await meta(page, 'meta[name="theme-color"]')).toBe('#F5F4F6');
      expect(await meta(page, 'meta[property="og:url"]')).toBe(`${SITE}${path}`);

      // 圖真的存在且是 PNG（用站內路徑請求，因為測試伺服器不是正式網域）
      const res = await request.get(new URL(expectedImage).pathname);
      expect(res.status()).toBe(200);
      expect(res.headers()['content-type']).toContain('image/png');
    });
  }

  for (const slug of topics) {
    test(`${lang}/${slug}：結構化資料 LearningResource、FAQPage、BreadcrumbList`, async ({ page }) => {
      await page.goto(unitUrl(slug));
      expect(await ldTypes(page)).toEqual(['LearningResource', 'BreadcrumbList', 'FAQPage']);

      const lr = await page.locator('script[type="application/ld+json"]').first().evaluate((e) => JSON.parse(e.textContent!));
      expect(lr.inLanguage).toBe(lang);
      expect(lr.image).toBe(`${SITE}/og/${lang}/${slug}.png`);
      expect(lr.isAccessibleForFree).toBe(true);
      expect(lr.url).toBe(`${SITE}${unitUrl(slug)}`);

      const bc = await page.locator('script[type="application/ld+json"]').nth(1).evaluate((e) => JSON.parse(e.textContent!));
      // 首頁 → 科目 → 章節 → 單元
      expect(bc.itemListElement.map((i: { position: number }) => i.position)).toEqual([1, 2, 3, 4]);
      expect(bc.itemListElement[1].item).toBe(`${SITE}/${lang}/data-structures/`);
      expect(bc.itemListElement[2].item).toBe(`${SITE}${unitUrl(slug).replace(/[^/]+\/$/, '')}`);
      expect(bc.itemListElement[3].item).toBe(`${SITE}${unitUrl(slug)}`);
    });
  }
}

test('站內沒有設定分析時，不載入任何分析腳本', async ({ page }) => {
  await page.goto('/zh-TW/data-structures/sorting/quick-sort/');
  const html = await page.content();
  expect(html).not.toContain('cloudflareinsights');
  expect(html).not.toContain('umami');
});

test('sitemap：只有有內容、可索引的 zh-TW 網址，每個都有 lastmod', async ({ request }) => {
  const index = await (await request.get('/sitemap-index.xml')).text();
  expect(index).toContain('sitemap-0.xml');
  const xml = await (await request.get('/sitemap-0.xml')).text();
  const entries = [...xml.matchAll(/<url><loc>([^<]+)<\/loc>(?:<lastmod>([^<]+)<\/lastmod>)?/g)].map((m) => ({ loc: m[1], lastmod: m[2] }));
  const locs = entries.map((e) => e.loc);

  expect(locs).not.toContain(`${SITE}/`);
  expect(locs.some((l) => l.includes('404'))).toBe(false);
  expect(locs).toContain(`${SITE}/zh-TW/`);
  for (const t of topics) expect(locs).toContain(`${SITE}${unitUrl(t)}`);
  // 有內容的章節與科目在；還沒有內容的不在
  for (const path of ['data-structures/basics/', 'data-structures/sorting/', 'databases/', 'databases/intro/', 'computer-organization/isa/', 'computer-organization/cache/'])
    expect(locs).toContain(`${SITE}/zh-TW/${path}`);
  for (const path of ['algorithms/', 'algorithms/analysis/', 'data-structures/graphs/', 'discrete-math/logic/'])
    expect(locs).not.toContain(`${SITE}/zh-TW/${path}`);
  expect(xml).not.toContain('/en/');
  expect(xml).not.toContain('hreflang');

  // 每個網址都可索引（沒有 noindex），而且有內容檔的 commit 時間
  for (const { loc, lastmod } of entries) {
    const html = await (await request.get(new URL(loc).pathname)).text();
    expect(html, loc).not.toContain('name="robots" content="noindex"');
    expect(lastmod, `${loc} 缺少 lastmod`).toMatch(/^\d{4}-\d{2}-\d{2}T/);
  }
});

test('還沒有內容的章節與科目：noindex、沒有 canonical；有內容的章節正常', async ({ request }) => {
  for (const path of ['/zh-TW/algorithms/analysis/', '/zh-TW/algorithms/', '/zh-TW/discrete-math/logic/']) {
    const html = await (await request.get(path)).text();
    expect(html, path).toContain('name="robots" content="noindex"');
    expect(html, path).not.toContain('rel="canonical"');
  }
  for (const path of ['/zh-TW/databases/intro/', '/zh-TW/computer-organization/', '/zh-TW/data-structures/']) {
    const html = await (await request.get(path)).text();
    expect(html, path).not.toContain('name="robots" content="noindex"');
    expect(html, path).toContain(`rel="canonical" href="${SITE}${path}"`);
  }
});

test('_headers：pages.dev 的正式與預覽網址都回應 X-Robots-Tag: noindex', async ({ request }) => {
  // 本機預覽不處理 _headers，只檢查檔案內容；正式環境由 Cloudflare Pages 執行
  const txt = await (await request.get('/_headers')).text();
  for (const host of ['https://:project.pages.dev/*', 'https://:version.:project.pages.dev/*']) {
    expect(txt).toMatch(new RegExp(`${host.replace(/[.*:/]/g, '\\$&')}\\n\\s+X-Robots-Tag: noindex`));
  }
});

test('英文頁已移除：/en/ 不存在，_redirects 把舊網址 301 到對應的中文頁', async ({ request }) => {
  for (const url of ['/en/', ...topics.map((t) => `/en/${t}/`)]) {
    expect((await request.get(url)).status()).toBe(404);
  }
  // 本機預覽不處理 _redirects，只檢查檔案內容；正式環境由 Cloudflare Pages 執行
  const rules = (await (await request.get('/_redirects')).text())
    .split('\n')
    .filter((l) => l.trim() && !l.startsWith('#'))
    .map((l) => l.trim().split(/\s+/));
  expect(rules).toContainEqual(['/', '/zh-TW/', '301']);
  expect(rules).toContainEqual(['/en', '/zh-TW/', '301']);
  expect(rules).toContainEqual(['/en/*', '/zh-TW/:splat', '301']);
});

test('robots.txt 指向 sitemap', async ({ request }) => {
  const txt = await (await request.get('/robots.txt')).text();
  expect(txt).toContain(`Sitemap: ${SITE}/sitemap-index.xml`);
});

test('404：回傳 404 狀態、noindex、沒有 canonical，並提供回首頁連結', async ({ page, request }) => {
  const res = await request.get('/zh-TW/no-such-topic/');
  expect(res.status()).toBe(404);
  await page.goto('/404.html');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('找不到這一頁');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
  await expect(page.locator('link[rel="alternate"][hreflang]')).toHaveCount(0);
  await expect(page.getByRole('link', { name: '回到首頁' })).toHaveAttribute('href', '/zh-TW/');
});

test('根路徑 / 是 noindex 的跳轉頁，canonical 指向 zh-TW', async ({ request }) => {
  const html = await (await request.get('/')).text();
  expect(html).toContain('name="robots" content="noindex"');
  expect(html).toContain(`rel="canonical" href="${SITE}/zh-TW/"`);
  expect(html).not.toContain('hreflang');
});

test.describe('上一個／下一個主題', () => {
  test('依章節編號與章內順序（08 平衡搜尋樹在 10 排序之前），頭尾各缺一邊', async ({ page }) => {
    const nav = () => page.getByRole('navigation', { name: '上一個與下一個主題' });
    await page.goto('/zh-TW/data-structures/balanced-trees/avl-insert/');
    await expect(nav().getByRole('link')).toHaveCount(1);
    await expect(nav().getByRole('link', { name: /插入排序/ })).toHaveAttribute('href', '/zh-TW/data-structures/sorting/insertion-sort/');

    await page.goto('/zh-TW/data-structures/sorting/insertion-sort/');
    await expect(nav().getByRole('link', { name: /AVL 樹插入/ })).toHaveAttribute('href', '/zh-TW/data-structures/balanced-trees/avl-insert/');
    await expect(nav().getByRole('link', { name: /氣泡排序/ })).toHaveAttribute('href', '/zh-TW/data-structures/sorting/bubble-sort/');

    await page.goto('/zh-TW/data-structures/sorting/quick-sort/');
    await expect(nav().getByRole('link')).toHaveCount(1);
    await expect(nav().getByRole('link', { name: /合併排序/ })).toHaveAttribute('href', '/zh-TW/data-structures/sorting/merge-sort/');
  });
});

test('Google Search Console 驗證檔：根目錄可取得，內容與檔名一致', async ({ request }) => {
  const res = await request.get('/google61a314138f530891.html');
  expect(res.status()).toBe(200);
  expect((await res.text()).trim()).toBe('google-site-verification: google61a314138f530891.html');
});

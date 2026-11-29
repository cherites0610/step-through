/**
 * 建置前：如果是淺層 clone（Cloudflare Pages 可能只抓最近的 commit），補抓完整的 git 歷史，
 * sitemap 才算得出每頁的 lastmod（scripts/sitemap-lastmod.mjs）。補抓失敗不影響建置，只是沒有 lastmod。
 */
import { execFileSync } from 'node:child_process';

const git = (...args) => execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
try {
  if (git('rev-parse', '--is-shallow-repository') === 'true') {
    git('fetch', '--unshallow', '--quiet');
    console.log('git-history：已補抓完整的 git 歷史');
  }
} catch (e) {
  console.log('git-history：無法補抓 git 歷史，sitemap 將不含 lastmod', String(e.message ?? e).split('\n')[0]);
}

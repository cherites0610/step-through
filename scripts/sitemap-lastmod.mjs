/**
 * sitemap 的 lastmod：每個網址對應的內容檔最後一次 commit 的時間。
 *
 * - 章節頁：觀念說明（src/content/chapters/<科目>/<章節>.mdx）、考題（src/content/questions/<科目>/<章節>/），
 *   以及它連到的單元頁的主題內容（從建置好的 HTML 找出單元連結）
 * - 單元頁：主題內容（src/content/topics/<主題>/）
 * - 科目頁：該科所有章節的內容；首頁：所有內容
 *
 * 淺層 clone（只有最近一個 commit）時算出來的時間都是同一個，會誤導搜尋引擎，所以不輸出 lastmod。
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const git = (...args) => execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();

function usable() {
  try {
    return git('rev-parse', '--is-shallow-repository') === 'false';
  } catch {
    return false;
  }
}

export function makeLastmod(root) {
  if (!usable()) return () => undefined;
  const cache = new Map();
  const lastCommit = (paths) => {
    const existing = paths.filter((p) => fs.existsSync(path.join(root, p)));
    if (!existing.length) return undefined;
    const key = existing.join('|');
    if (!cache.has(key)) cache.set(key, git('log', '-1', '--format=%cI', '--', ...existing) || undefined);
    return cache.get(key);
  };
  /** 章節頁連到的單元（/語系/科目/章節/單元/）＝主題 */
  const unitsOf = (pathname) => {
    const file = path.join(root, 'dist', pathname, 'index.html');
    if (!fs.existsSync(file)) return [];
    const html = fs.readFileSync(file, 'utf8');
    const re = new RegExp(`href="${pathname.replace(/[/\\-]/g, '\\$&')}([a-z0-9-]+)/"`, 'g');
    return [...new Set([...html.matchAll(re)].map((m) => m[1]))];
  };
  /** 網址路徑 → ISO 時間（或 undefined） */
  return (pathname) => {
    // /zh-TW/科目/章節/單元/ → ['zh-TW', 科目, 章節, 單元]
    const [, subject, chapter, unit] = pathname.split('/').filter(Boolean);
    if (unit) return lastCommit([`src/content/topics/${unit}`]);
    if (chapter)
      return lastCommit([
        `src/content/chapters/${subject}/${chapter}.mdx`,
        `src/content/questions/${subject}/${chapter}`,
        ...unitsOf(pathname).map((u) => `src/content/topics/${u}`),
      ]);
    if (subject) return lastCommit([`src/content/chapters/${subject}`, `src/content/questions/${subject}`]);
    return lastCommit(['src/content']);
  };
}

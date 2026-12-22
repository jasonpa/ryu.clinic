// 빌드한 dist/sitemap.xml 의 주소가 모두 색인될 수 있는 페이지인지 확인한다.
// 하나라도 이동 페이지(meta refresh), noindex, 다른 canonical, 없는 파일이면 실패한다.
// 사용: npm run build && npm run check:sitemap
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const dist = "dist";
const xml = readFileSync(join(dist, "sitemap.xml"), "utf8");
const locs = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
const problems = [];

for (const loc of locs) {
  const path = new URL(loc).pathname;
  const file = join(dist, path, path.endsWith("/") ? "index.html" : "");
  if (!existsSync(file)) {
    problems.push(`${loc}: no file at ${file}`);
    continue;
  }
  const html = readFileSync(file, "utf8");
  if (/<meta[^>]+name="robots"[^>]+noindex/i.test(html)) problems.push(`${loc}: noindex`);
  if (/<meta[^>]+http-equiv="refresh"/i.test(html)) problems.push(`${loc}: redirect page`);
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (canonical && canonical !== loc) problems.push(`${loc}: canonical is ${canonical}`);
}

if (problems.length) {
  console.error(`sitemap.xml has ${problems.length} URL(s) that should not be there:\n` + problems.join("\n"));
  process.exit(1);
}
console.log(`sitemap.xml OK: ${locs.length} URLs, all indexable`);

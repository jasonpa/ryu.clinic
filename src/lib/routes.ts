// 사이트의 모든 페이지 목록 (sitemap.xml 용). 마크다운 컬렉션 + src/pages 의 .astro 페이지.
import { getCollection } from "astro:content";
import { getGuides, getPosts, guideUrl, postUrl } from "./content";
import type { PageMeta } from "./seo";

export interface RouteInfo {
  url: string;
  lastmod?: Date;
  /** false 면 sitemap 에서 뺌 */
  sitemap: boolean;
}

// .astro 페이지는 frontmatter 에서 `export const page: PageMeta` 로 메타 정보를 내보낸다.
const astroPages = import.meta.glob<{ page?: PageMeta; sitemap?: boolean }>("../pages/**/*.astro", { eager: true });

export async function allRoutes(): Promise<RouteInfo[]> {
  const routes: RouteInfo[] = [];
  for (const g of await getGuides()) {
    routes.push({ url: guideUrl(g), lastmod: g.data.last_modified_at ?? g.data.date, sitemap: (g.data as { sitemap?: boolean }).sitemap !== false });
  }
  for (const p of await getPosts()) {
    routes.push({ url: postUrl(p), lastmod: p.data.last_modified_at ?? p.data.date, sitemap: (p.data as { sitemap?: boolean }).sitemap !== false });
  }
  for (const p of await getCollection("pages")) {
    routes.push({ url: p.data.permalink, sitemap: p.data.sitemap !== false });
  }
  for (const [file, mod] of Object.entries(astroPages)) {
    if (!mod.page || file.includes("[")) continue;
    routes.push({ url: mod.page.url, lastmod: mod.page.last_modified_at, sitemap: mod.sitemap !== false && !mod.page.noindex });
  }
  return routes;
}

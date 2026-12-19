// /sitemap.xml — 예전 jekyll-sitemap 과 같은 모양.
// 빠지는 것: 404, 옛 주소 이동 페이지, front matter 에 sitemap: false 인 페이지(대표 주소가 다른 글).
import type { APIRoute } from "astro";
import { site } from "../data/site";
import { allRoutes } from "../lib/routes";
import { xmlschema } from "../lib/dates";

export const GET: APIRoute = async () => {
  const routes = (await allRoutes()).filter((r) => r.sitemap && r.url !== "/404.html");
  const urls = routes
    .map((r) => `<url>\n<loc>${site.url}${r.url}</loc>\n${r.lastmod ? `<lastmod>${xmlschema(r.lastmod)}</lastmod>\n` : ""}</url>`)
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9 http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd" xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
  return new Response(xml, { headers: { "Content-Type": "application/xml" } });
};

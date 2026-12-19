// /redirects.json — 예전 jekyll-redirect-from 이 만들던 옛 주소 → 새 주소 목록. 원본: src/data/redirects.mjs
import type { APIRoute } from "astro";
import { site } from "../data/site";
import { redirects } from "../data/redirects.mjs";

export const GET: APIRoute = () =>
  new Response(JSON.stringify(Object.fromEntries(Object.entries(redirects).map(([from, to]) => [from, site.url + to]))), {
    headers: { "Content-Type": "application/json" },
  });

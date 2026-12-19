// /feed.xml — 최근 글 10개의 Atom 피드. 예전 jekyll-feed 와 같은 모양.
import type { APIRoute } from "astro";
import { site } from "../data/site";
import { getPosts, postUrl } from "../lib/content";
import { xmlschema } from "../lib/dates";
import { escapeHtml, excerptHtml, normalizeWhitespace, stripHtml } from "../lib/markdown";
import { absoluteUrl } from "../lib/seo";

const cdata = (s: string) => `<![CDATA[${s.replace(/\]\]>/g, "]]]]><![CDATA[>")}]]>`;
const esc = (s: string) => escapeHtml(s).replace(/&#39;/g, "'");

export const GET: APIRoute = async () => {
  const posts = (await getPosts()).slice(0, 10);
  const entries = await Promise.all(
    posts.map(async (p) => {
      const url = site.url + postUrl(p);
      const image = absoluteUrl(p.data.image ?? site.defaultImage);
      const terms = [...p.data.categories, ...p.data.tags].map((t) => `<category term="${esc(t)}" />`).join("");
      const summary = normalizeWhitespace(stripHtml(p.data.description ?? (await excerptHtml(p))));
      return (
        `<entry><title type="html">${esc(p.data.title)}</title>` +
        `<link href="${url}" rel="alternate" type="text/html" title="${esc(p.data.title)}" />` +
        `<published>${xmlschema(p.data.date)}</published>` +
        `<updated>${xmlschema(p.data.last_modified_at ?? p.data.date)}</updated>` +
        `<id>${url.replace(/\/$/, "")}</id>` +
        `<content type="html" xml:base="${url}">${cdata(p.rendered?.html ?? "")}</content>` +
        `<author><name>${esc(site.authorName)}</name></author>` +
        terms +
        `<summary type="html">${cdata(summary)}</summary>` +
        `<media:thumbnail xmlns:media="http://search.yahoo.com/mrss/" url="${image}" />` +
        `<media:content medium="image" url="${image}" xmlns:media="http://search.yahoo.com/mrss/" />` +
        `</entry>`
      );
    }),
  );
  const updated = xmlschema(new Date(Date.now() - 8 * 3600 * 1000));
  const xml =
    `<?xml version="1.0" encoding="utf-8"?><feed xmlns="http://www.w3.org/2005/Atom" >` +
    `<generator uri="https://astro.build/">Astro</generator>` +
    `<link href="${site.url}/feed.xml" rel="self" type="application/atom+xml" />` +
    `<link href="${site.url}/" rel="alternate" type="text/html" />` +
    `<updated>${updated}</updated><id>${site.url}/feed.xml</id>` +
    `<title type="html">${esc(site.title)}</title><subtitle>${esc(site.description)}</subtitle>` +
    `<author><name>${esc(site.authorName)}</name></author>` +
    entries.join("") +
    `</feed>`;
  return new Response(xml, { headers: { "Content-Type": "application/atom+xml" } });
};

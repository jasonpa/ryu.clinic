// 페이지 메타 정보와 jekyll-seo-tag(v2.9.1)와 같은 규칙으로 SEO 값을 계산한다.
// 이전 전후로 title, description, canonical, OG, JSON-LD 가 같도록 맞춘 것이므로 규칙을 바꿀 때는
// docs/astro-migration/url-seo-comparison.md 의 비교를 다시 돌려 보세요.
import { site } from "../data/site";
import { xmlschema } from "./dates";
import { decodeEntities, renderMarkdown, stripHtml } from "./markdown";

export interface PageMeta {
  /** 사이트 안 주소. 예: "/about/" */
  url: string;
  title?: string;
  /** 있으면 <title> 을 이것으로 통째로 씀 (가이드) */
  meta_title?: string;
  description?: string;
  /** description 이 없을 때 쓰는 요약 (HTML 가능) */
  excerpt?: string;
  lang?: string;
  /** 다른 언어 페이지 주소 (hreflang, 언어 전환 메뉴) */
  lang_alt?: string;
  noindex?: boolean;
  date?: Date;
  last_modified_at?: Date;
  /** JSON-LD @type (가이드: MedicalWebPage) */
  seoType?: string;
  image?: string;
  canonical_url?: string;
  /** 글쓴이 이름 (없으면 사이트 기본 작성자) */
  author?: string;
}

export const absoluteUrl = (path: string) =>
  /^https?:\/\//.test(path) ? path : site.url + (path.startsWith("/") ? path : "/" + path);

// Ruby 의 \s (줄바꿈 없는 공백 U+00A0 은 포함하지 않음)
const RUBY_WS = /[ \t\r\n\f\v]+/g;

/** Liquid escape_once: 이미 있는 HTML entity 는 그대로 두고 나머지만 escape */
export const escapeOnce = (s: string) =>
  s.replace(/["'<>]|&(?!(?:[a-zA-Z][a-zA-Z0-9]*|#\d+|#x[0-9a-fA-F]+);)/g, (c) =>
    c === "&" ? "&amp;" : c === "<" ? "&lt;" : c === ">" ? "&gt;" : c === '"' ? "&quot;" : "&#39;",
  );

/** kramdown 은 | 가 있는 한 줄을 표의 한 행으로 읽어서, 제목의 " | " 가 공백 하나로 바뀌었다 */
function kramdownTableQuirk(s: string): string {
  if (!s.includes("|") || s.includes("\n")) return s;
  return s
    .split("|")
    .map((c) => c.trim())
    .filter(Boolean)
    .join(" ");
}

/**
 * jekyll-seo-tag format_string: markdownify → strip_html → normalize_whitespace → escape_once.
 * 결과는 HTML escape 된 문자열이다 (JSON-LD 에는 이 값이 그대로 들어갔다). meta 태그에는 decodeEntities 한 값을 쓴다.
 */
export async function formatString(s: string | undefined | null): Promise<string | undefined> {
  if (s === undefined || s === null) return undefined;
  const html = await renderMarkdown(kramdownTableQuirk(String(s)));
  const text = decodeEntities(stripHtml(html))
    .replace(RUBY_WS, " ")
    .replace(/^[ \t\r\n\f\v\0]+|[ \t\r\n\f\v\0]+$/g, "");
  // kramdown 은 각주 되돌아가기 화살표를 &#8617; 로 썼다
  const out = escapeOnce(text).replace(/\u21a9/g, "&#8617;");
  return out === "" ? undefined : out;
}

function snippet(s: string, maxWords = 100): string {
  const words = s.split(RUBY_WS);
  if (words.length <= maxWords) return s;
  return words.slice(0, maxWords).join(" ") + "…";
}

/** 기본 레이아웃의 <title> */
export function titleTag(page: PageMeta): string {
  if (page.meta_title) return page.meta_title;
  if (page.title && page.title !== site.title) return `${page.title} ${site.titleSeparator} ${site.title}`;
  return `${site.title} ${site.titleSeparator} ${site.tagline}`;
}

export interface SeoValues {
  /** meta 태그용 (entity 를 푼 글자) */
  pageTitle: string;
  description: string;
  author: string;
  canonical: string;
  image: string;
  published?: string;
  modified?: string;
  jsonLd: Record<string, unknown>;
}

export async function seoValues(page: PageMeta): Promise<SeoValues> {
  const siteTitle = site.title;
  const siteDescription = (await formatString(site.description))!;
  const pageTitle = (await formatString(page.title)) ?? siteTitle;
  const description = snippet((await formatString(page.description ?? page.excerpt)) ?? siteDescription);
  const author = page.author ?? site.authorName;
  const canonical = page.canonical_url || absoluteUrl(page.url).replace(/\/index\.html$/, "/");
  const image = absoluteUrl(page.image ?? site.defaultImage);
  const published = page.date ? xmlschema(page.date) : undefined;
  const modifiedDate = page.last_modified_at ?? page.date;
  const modified = modifiedDate ? xmlschema(modifiedDate) : undefined;
  const homepageOrAbout = /^\/(about\/)?(index\.html?)?$/.test(page.url);
  const type = page.seoType ?? (homepageOrAbout ? "WebSite" : page.date ? "BlogPosting" : "WebPage");

  const ld: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": type,
    author: { "@type": "Person", name: author },
    dateModified: modified,
    datePublished: published,
    description,
    headline: pageTitle,
    image,
    mainEntityOfPage: ["BlogPosting", "CreativeWork"].includes(type) ? { "@type": "WebPage", "@id": canonical } : undefined,
    name: homepageOrAbout ? siteTitle : undefined,
    url: canonical,
  };
  const jsonLd = Object.fromEntries(Object.entries(ld).filter(([, v]) => v !== undefined));
  return {
    pageTitle: decodeEntities(pageTitle),
    description: decodeEntities(description),
    author,
    canonical,
    image,
    published,
    modified,
    jsonLd,
  };
}

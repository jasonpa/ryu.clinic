// 사이트 본문과 같은 마크다운 파이프라인으로 짧은 문자열을 렌더링한다.
// - 제목·설명을 jekyll-seo-tag 처럼 다듬을 때 (markdownify → strip_html)
// - 글 목록 카드와 SEO 설명에 쓰는 요약(excerpt)을 만들 때
import { createMarkdownProcessor } from "@astrojs/markdown-remark";
import { markdownOptions } from "./markdown/pipeline.mjs";

let processor: ReturnType<typeof createMarkdownProcessor> | undefined;

export async function renderMarkdown(src: string): Promise<string> {
  processor ??= createMarkdownProcessor(markdownOptions as Parameters<typeof createMarkdownProcessor>[0]);
  const { code } = await (await processor).render(src);
  return code;
}

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: "\u00a0" };

export function decodeEntities(s: string): string {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e: string) => {
    if (e[0] === "#") return String.fromCodePoint(e[1].toLowerCase() === "x" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10));
    return ENTITIES[e.toLowerCase()] ?? m;
  });
}

/** Liquid strip_html: 태그·주석·script/style 제거 (공백은 그대로) */
export function stripHtml(html: string): string {
  return html
    .replace(/<script.*?<\/script>/gis, "")
    .replace(/<!--.*?-->/gs, "")
    .replace(/<style.*?<\/style>/gis, "")
    .replace(/<.*?>/gs, "");
}

export const normalizeWhitespace = (s: string) => s.replace(/\s+/g, " ").trim();

/** Liquid truncatewords */
export function truncateWords(s: string, n: number, ellipsis = "..."): string {
  const words = s.split(/\s+/).filter(Boolean);
  if (words.length <= n) return words.join(" ");
  return words.slice(0, n).join(" ") + ellipsis;
}

// Jekyll Excerpt 의 MKDWN_LINK_REF_REGEX: 참조 링크·각주 정의 줄
const LINK_REF = /^ {0,3}(?:(\[[^\]]+\])(:.+))$/gm;

/**
 * Jekyll 문서(글·가이드)의 자동 요약(excerpt)과 같은 HTML.
 * 본문을 처음 나오는 빈 줄("\n\n")에서 자르고, 나머지 본문의 참조 링크·각주 정의를 붙여 렌더링한다.
 * front matter 에 excerpt 가 있으면 그 값을 그대로 쓴다.
 */
export async function excerptHtml(entry: { body?: string; data: object }): Promise<string> {
  const fixed = (entry.data as { excerpt?: unknown }).excerpt;
  if (typeof fixed === "string") return fixed;
  const body = entry.body ?? "";
  const i = body.indexOf("\n\n");
  if (i === -1) return renderMarkdown(body);
  const head = body.slice(0, i);
  const refs = [...body.slice(i + 2).matchAll(LINK_REF)].map((m) => m[0]);
  return renderMarkdown(refs.length ? `${head}\n\n${refs.join("\n")}` : head);
}

/** Liquid escape */
export const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

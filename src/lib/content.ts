// 글·가이드 목록과 주소. Jekyll 의 site.posts / site.guides 와 같은 순서·주소를 만든다.
import fs from "node:fs";
import path from "node:path";
import { getCollection, type CollectionEntry } from "astro:content";
import { jekyllDate } from "./dates";

export type Post = CollectionEntry<"posts">;
export type Guide = CollectionEntry<"guides">;

/** 파일 이름 (확장자 제외) */
export const fileStem = (e: { id: string; filePath?: string }) =>
  (e.filePath ?? e.id).split("/").pop()!.replace(/\.md$/, "");
const slugOf = (e: Post) => fileStem(e).replace(/^\d{4}-\d{2}-\d{2}-/, "");

/** Jekyll permalink: /:categories/:title/ (분류는 소문자, "/" 로 이음) */
export function postUrl(post: Post): string {
  const cats = post.data.categories.map((c) => encodeURIComponent(c.toLowerCase()));
  return "/" + [...cats, slugOf(post)].join("/") + "/";
}

export function guideUrl(guide: Guide): string {
  return guide.data.permalink ?? `/guides/${fileStem(guide)}/`;
}

const normalized = new WeakSet<object>();

/** front matter 의 date / last_modified_at 을 Jekyll 이 읽던 값으로 바꾼다 (src/lib/dates.ts 의 jekyllDate) */
function withJekyllDates<T extends Post | Guide>(entry: T): T {
  if (normalized.has(entry)) return entry;
  const file = path.resolve(process.cwd(), entry.filePath!);
  const fm = fs.readFileSync(file, "utf8").split(/^---\s*$/m)[1] ?? "";
  for (const key of ["date", "last_modified_at"] as const) {
    const m = fm.match(new RegExp(`^${key}:[ \\t]*(.+?)\\s*$`, "m"));
    if (m) (entry.data as Record<string, unknown>)[key] = jekyllDate(m[1]);
  }
  normalized.add(entry);
  return entry;
}

/** 최신 글이 먼저 (날짜가 같으면 파일 이름 역순) — Jekyll site.posts 와 같음 */
export async function getPosts(): Promise<Post[]> {
  const posts = (await getCollection("posts")).map(withJekyllDates);
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime() || (fileStem(a) < fileStem(b) ? 1 : fileStem(a) > fileStem(b) ? -1 : 0));
}

/** 은퇴(retired)하지 않은 가이드, order 순 (같으면 파일 이름 순) */
export async function getGuides(): Promise<Guide[]> {
  const guides = (await getCollection("guides", (g) => g.data.retired !== true)).map(withJekyllDates);
  return guides.sort((a, b) => a.data.order - b.data.order || (fileStem(a) < fileStem(b) ? -1 : fileStem(a) > fileStem(b) ? 1 : 0));
}

/** Liquid sort 처럼 안정 정렬 */
export function sortBy<T>(items: T[], key: (t: T) => number): T[] {
  return items
    .map((item, i) => ({ item, i }))
    .sort((a, b) => key(a.item) - key(b.item) || a.i - b.i)
    .map((x) => x.item);
}

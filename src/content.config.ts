import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Jekyll 시절 front matter(header, toc, share 등)는 그대로 두어도 되도록 loose (모르는 키 허용).
// 날짜는 YAML 이 UTC 로 읽지만, 사이트는 밴쿠버 시각으로 쓴다 (src/lib/dates.ts 참고).

/** 블로그 글. 주소: /:categories/:slug/ (예: /news/newsletter/new-year-greetings-2025/) */
const posts = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/posts" }),
  schema: z
    .object({
      title: z.string(),
      date: z.coerce.date(),
      last_modified_at: z.coerce.date().optional(),
      categories: z.array(z.string()).nullish().transform((v) => v ?? []),
      tags: z.array(z.string()).nullish().transform((v) => v ?? []),
      description: z.string().optional(),
      excerpt: z.string().optional(),
      image: z.string().optional(),
      header: z.object({ overlay_image: z.string().optional() }).loose().nullish(),
      cover: z.string().nullish(),
    })
    .loose(),
});

/** 환자 가이드. 주소: front matter 의 permalink (/guides/:name/) */
const guides = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/guides" }),
  schema: z
    .object({
      title: z.string(),
      date: z.coerce.date(),
      last_modified_at: z.coerce.date().optional(),
      permalink: z.string().optional(),
      description: z.string().optional(),
      meta_title: z.string().default(""),
      meta_description: z.string().default(""),
      nav_title: z.string().optional(),
      short_description: z.string().optional(),
      order: z.number().default(100),
      retired: z.boolean().optional(),
      lang: z.string().default("en"),
      categories: z.array(z.string()).nullish().transform((v) => v ?? []),
      tags: z.array(z.string()).nullish().transform((v) => v ?? []),
      seo: z.object({ type: z.string() }).default({ type: "MedicalWebPage" }),
      image: z.string().optional(),
    })
    .loose(),
});

/** 마크다운으로 쓴 고정 페이지 (FAQ, 팀, 후기, 영업시간·요금, 404). 주소: front matter 의 permalink */
const pages = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/pages" }),
  schema: z
    .object({
      title: z.string(),
      permalink: z.string(),
      description: z.string().optional(),
      excerpt: z.string().optional(),
      sitemap: z.boolean().optional(),
    })
    .loose(),
});

export const collections = { posts, guides, pages };

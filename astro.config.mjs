// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import { unified } from "@astrojs/markdown-remark";
import { markdownOptions } from "./src/lib/markdown/pipeline.mjs";

// GitHub Pages(Actions 배포) + 커스텀 도메인 ryu.clinic. base 경로는 없음.
// 주소 규칙과 이전 결정은 docs/astro-migration/ 를 보세요.
export default defineConfig({
  site: "https://ryu.clinic",
  trailingSlash: "always",
  // CSS 는 파일로 두어 브라우저가 캐시하게 한다 (작아도 페이지마다 넣지 않음)
  build: { format: "directory", inlineStylesheets: "never" },
  markdown: {
    // Jekyll(kramdown) 시절 출력과 맞추려고 remark/rehype 파이프라인을 씀. 자세한 것은 pipeline.mjs.
    syntaxHighlight: false,
    processor: unified({
      smartypants: markdownOptions.smartypants,
      remarkPlugins: markdownOptions.remarkPlugins,
      rehypePlugins: markdownOptions.rehypePlugins,
    }),
  },
  vite: {
    plugins: [tailwindcss()],
  },
});

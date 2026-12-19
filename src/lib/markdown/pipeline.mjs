// 마크다운 처리 순서. astro.config.mjs 와 src/lib/markdown.ts 가 같은 설정을 쓴다.
//
// Jekyll(GitHub Pages)은 kramdown(GFM 입력)으로 마크다운을 HTML 로 만들었다. 이전 후에도 글의 HTML 이
// 바뀌지 않도록 remark/rehype 위에 kramdown 과 다른 부분만 맞춰 주는 플러그인을 얹었다.
//   1. remark-liquid-includes   영업시간 태그 ({% include hours-phrase.html %}, hours-table)
//   2. remark-kramdown-compat    {: .class} 속성 줄, {:toc} 목차 자리
//   3. remark-smartypants        따옴표·대시·말줄임 (kramdown 과 같게: -- 는 en dash, --- 는 em dash)
//   4. rehype-kramdown-compat    제목 id, 목차, 각주, 표 정렬, 코드 블록 모양을 kramdown 출력과 같게
import remarkSmartypants from "remark-smartypants";
import remarkLiquidIncludes from "./remark-liquid-includes.mjs";
import remarkKramdownCompat from "./remark-kramdown-compat.mjs";
import rehypeKramdownCompat from "./rehype-kramdown-compat.mjs";

/** @type {import("@astrojs/markdown-remark").RemarkPlugins} */
export const remarkPlugins = [
  remarkLiquidIncludes,
  remarkKramdownCompat,
  [remarkSmartypants, { dashes: "oldschool", backticks: false }],
];
/** @type {import("@astrojs/markdown-remark").RehypePlugins} */
export const rehypePlugins = [rehypeKramdownCompat];

/** unified() / createMarkdownProcessor() 에 그대로 넘기는 옵션 */
export const markdownOptions = {
  smartypants: false, // 위 목록에서 순서를 정해 직접 넣음
  syntaxHighlight: false, // kramdown 처럼 색 없는 <pre><code> (모양은 main.css)
  remarkPlugins,
  rehypePlugins,
};

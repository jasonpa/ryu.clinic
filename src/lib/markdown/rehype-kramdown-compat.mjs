// remark-rehype 결과를 Jekyll(kramdown GFM 입력)이 만들던 HTML 모양에 맞춘다.
//   - 제목 id: kramdown-parser-gfm 규칙 (소문자, 글자·숫자·_·-·공백만 남기고 공백은 -, 겹치면 -1, -2)
//   - 목차: {:toc} 자리에 <ul id="markdown-toc"> (no_toc class 제목은 뺌)
//   - 각주: id="fn:1" / "fnref:1", class footnote / reversefootnote, <div class="footnotes">
//   - 표 정렬: align 속성 → style="text-align: …" (main.css 의 정렬 규칙보다 우선하던 방식 그대로)
//   - 코드 블록: <div class="language-x highlighter-rouge"><div class="highlight"><pre class="highlight"><code>
import { visit, SKIP } from "unist-util-visit";

const HEADING = /^h[1-6]$/;
const NON_WORD = /[^\p{L}\p{M}\p{N}\p{Pc}\- \t]/gu;

const el = (tagName, properties = {}, children = []) => ({ type: "element", tagName, properties, children });
const text = (value) => ({ type: "text", value });
const hasClass = (node, c) => [].concat(node.properties?.className ?? []).includes(c);
const isFootnoteRef = (node) =>
  node.type === "element" &&
  node.tagName === "sup" &&
  (node.properties?.role === "doc-noteref" || node.children.some((c) => c.properties?.dataFootnoteRef !== undefined));
// GFM 은 같은 각주의 두 번째 참조를 "-2" 로, kramdown 은 ":1" 로 표시한다
const refSuffix = (id) => id.replace(/-(\d+)$/, (_, n) => `:${Number(n) - 1}`);

function rawText(node) {
  if (node.type === "text") return node.value;
  if (node.type !== "element" && node.type !== "root") return "";
  if (isFootnoteRef(node)) return "";
  return node.children.map(rawText).join("");
}

/** 목차 항목용: 각주 번호는 빼고, 링크는 글자만 남긴다 (kramdown 목차와 같음) */
function tocChildren(children) {
  return children
    .filter((c) => !isFootnoteRef(c))
    .flatMap((c) => {
      if (c.type !== "element") return [{ ...c }];
      if (c.tagName === "a") return tocChildren(c.children);
      return [{ ...c, properties: { ...c.properties }, children: tocChildren(c.children) }];
    });
}

function gfmHeaderIds(tree) {
  const counter = new Map();
  const headings = [];
  visit(tree, "element", (node) => {
    if (!HEADING.test(node.tagName)) return;
    if (node.properties.id === "footnote-label") return; // GFM 각주 묶음의 숨은 제목 (곧 지움)
    headings.push(node);
    if (typeof node.properties.id === "string") return;
    let id = rawText(node).toLowerCase().replace(NON_WORD, "").replace(/[ \t]/g, "-");
    const n = (counter.get(id) ?? -1) + 1;
    counter.set(id, n);
    if (n > 0) id += `-${n}`;
    node.properties.id = id;
  });
  return headings;
}

function buildToc(headings) {
  const root = el("ul", { id: "markdown-toc" });
  const stack = [{ level: 0, list: root, item: null }];
  for (const h of headings) {
    if (hasClass(h, "no_toc")) continue;
    const level = Number(h.tagName[1]);
    while (stack.length > 1 && stack.at(-1).level >= level) stack.pop();
    let parent = stack.at(-1);
    if (parent.item && parent.level < level) {
      // 앞 항목 아래에 하위 목록
      let sub = parent.item.children.find((c) => c.tagName === "ul");
      if (!sub) {
        sub = el("ul");
        parent.item.children.push(text(" "), sub);
      }
      parent = { level: parent.level, list: sub, item: null };
    }
    const id = h.properties.id;
    const item = el("li", {}, [el("a", { href: `#${id}`, id: `markdown-toc-${id}` }, tocChildren(h.children))]);
    parent.list.children.push(item);
    stack.push({ level, list: parent.list, item });
  }
  return root;
}

function footnotes(tree) {
  let section;
  visit(tree, "element", (node, index, parent) => {
    if (node.tagName === "section" && node.properties.dataFootnotes !== undefined) {
      section = { node, index, parent };
      return SKIP;
    }
    if (isFootnoteRef(node)) {
      const a = node.children.find((c) => c.properties?.dataFootnoteRef !== undefined);
      const label = String(a.properties.href).replace(/^#user-content-fn-/, "");
      const refId = String(a.properties.id).replace(/^user-content-fnref-/, "");
      node.properties = { id: `fnref:${refSuffix(refId)}`, role: "doc-noteref" };
      node.children = [el("a", { href: `#fn:${label}`, className: ["footnote"], rel: ["footnote"] }, a.children)];
    }
  });
  if (!section) return;
  const ol = section.node.children.find((c) => c.tagName === "ol");
  for (const li of ol.children.filter((c) => c.type === "element")) {
    const label = String(li.properties.id).replace(/^user-content-fn-/, "");
    li.properties = { id: `fn:${label}`, role: "doc-endnote" };
    visit(li, "element", (node, i, parent) => {
      if (node.properties.dataFootnoteBackref === undefined) return;
      const ref = String(node.properties.href).replace(/^#user-content-fnref-/, "");
      // 두 번째 참조로 돌아가는 링크는 ↩<sup>2</sup> (kramdown 과 같음)
      const sup = node.children.filter((c) => c.type === "element" && c.tagName === "sup");
      const back = el("a", { href: `#fnref:${refSuffix(ref)}`, className: ["reversefootnote"], role: "doc-backlink" }, [text("↩"), ...sup]);
      // kramdown 은 되돌아가기 링크 앞에 줄바꿈 없는 공백을 둔다
      const prev = parent.children[i - 1];
      if (prev?.type === "text") prev.value = prev.value.replace(/\s+$/, "") + "\u00a0";
      parent.children[i] = back;
    });
  }
  section.parent.children[section.index] = el("div", { className: ["footnotes"], role: "doc-endnotes" }, [text("\n"), ol, text("\n")]);
}

export default function rehypeKramdownCompat() {
  return (tree) => {
    const headings = gfmHeaderIds(tree);
    footnotes(tree);

    visit(tree, "element", (node, index, parent) => {
      if (node.tagName === "kramdown-toc") {
        parent.children[index] = buildToc(headings);
        return SKIP;
      }
      if ((node.tagName === "td" || node.tagName === "th") && node.properties.align) {
        node.properties.style = `text-align: ${node.properties.align}`;
        delete node.properties.align;
      }
      if (node.tagName === "pre" && node.children[0]?.tagName === "code" && parent?.tagName !== "div") {
        const code = node.children[0];
        const lang = [].concat(code.properties.className ?? []).find((c) => String(c).startsWith("language-"));
        const language = lang ? String(lang).slice("language-".length) : "plaintext";
        code.properties = {};
        node.properties = { className: ["highlight"] };
        parent.children[index] = el("div", { className: [`language-${language}`, "highlighter-rouge"] }, [
          el("div", { className: ["highlight"] }, [node]),
        ]);
        return SKIP;
      }
    });
  };
}

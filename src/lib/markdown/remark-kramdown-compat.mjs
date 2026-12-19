// kramdown 전용 문법 중 옛 글에 쓰인 것을 remark 에서 처리한다.
//   문단 바로 아래 줄의 {: .class} / {:.class}  → 그 문단에 class
//   블록 바로 아래 줄의 {:.no_toc}              → 그 블록에 class (제목이면 목차에서 빠짐)
//   빈 줄로 떨어진 {: … } 줄                    → 다음 블록에 class
//   * TOC\n{:toc}                               → 목차 자리 (rehype-kramdown-compat 이 채움)
//   | 로 시작하는 줄들 (머리줄 없는 표)          → 머리줄 없는 표 (<table><tbody>)
//   "1) …" 로 시작하는 줄                        → 목록이 아닌 문단 (kramdown 은 "1." 만 목록으로 읽었다)
//   이미지 대체 글(alt)                         → 원문 그대로 (kramdown 은 [..](..) 도 글자 그대로 두었다)
//   맨 주소(https://… , info@…)                  → 링크로 만들지 않음 (kramdown 은 <…> 로 감싼 주소만 링크로 만들었다)
import { visit, SKIP } from "unist-util-visit";

const IAL_LINE = /\n?\{:\s*([^}]*)\}\s*$/;
const IAL_ONLY = /^\s*\{:\s*([^}]*)\}\s*$/;

function parseIal(src) {
  const props = {};
  const classes = [];
  for (const tok of src.trim().split(/\s+/).filter(Boolean)) {
    if (tok.startsWith(".")) classes.push(tok.slice(1));
    else if (tok.startsWith("#")) props.id = tok.slice(1);
    else {
      const m = tok.match(/^([\w-]+)=["']?(.*?)["']?$/);
      if (m) props[m[1]] = m[2];
    }
  }
  if (classes.length) props.className = classes;
  return props;
}

function applyProps(node, props) {
  node.data ??= {};
  const hp = (node.data.hProperties ??= {});
  if (props.className) hp.className = [...(hp.className ?? []), ...props.className];
  for (const [k, v] of Object.entries(props)) if (k !== "className") hp[k] = v;
}

const isTocList = (node) =>
  node.type === "list" &&
  node.children.length === 1 &&
  node.children[0].children.length === 1 &&
  node.children[0].children[0].type === "paragraph" &&
  /^TOC\s*\n\s*\{:toc\}\s*$/.test(node.children[0].children[0].children.map((c) => c.value ?? "").join(""));


// ---- 머리줄 없는 표 ----------------------------------------------------------
function splitLines(children) {
  const lines = [[]];
  for (const child of children) {
    if (child.type === "text" && child.value.includes("\n")) {
      const parts = child.value.split("\n");
      parts.forEach((part, i) => {
        if (i > 0) lines.push([]);
        if (part) lines.at(-1).push({ type: "text", value: part });
      });
    } else if (child.type === "break") {
      lines.push([]);
    } else {
      lines.at(-1).push(child);
    }
  }
  return lines;
}

function splitCells(line) {
  const cells = [[]];
  for (const node of line) {
    if (node.type !== "text" || !node.value.includes("|")) {
      cells.at(-1).push(node);
      continue;
    }
    node.value.split("|").forEach((part, i) => {
      if (i > 0) cells.push([]);
      if (part) cells.at(-1).push({ type: "text", value: part });
    });
  }
  // 줄 앞뒤의 | 때문에 생긴 빈 칸 제거, 칸 앞뒤 공백 정리
  const trimmed = cells.map((c) => {
    if (c[0]?.type === "text") c[0] = { ...c[0], value: c[0].value.replace(/^\s+/, "") };
    if (c.at(-1)?.type === "text") c[c.length - 1] = { ...c.at(-1), value: c.at(-1).value.replace(/\s+$/, "") };
    return c.filter((n) => n.type !== "text" || n.value !== "");
  });
  if (trimmed.length && trimmed[0].length === 0) trimmed.shift();
  if (trimmed.length && trimmed.at(-1).length === 0) trimmed.pop();
  return trimmed;
}

function pipeTable(node, source) {
  if (node.type !== "paragraph" || !node.position || !source) return null;
  const raw = source.slice(node.position.start.offset, node.position.end.offset);
  const lines = raw.split("\n");
  if (!lines.every((l) => /^\s*\|/.test(l))) return null;
  const rows = splitLines(node.children).map((line) => ({
    type: "kramdownRow",
    data: { hName: "tr" },
    children: splitCells(line).map((cell) => ({ type: "kramdownCell", data: { hName: "td" }, children: cell })),
  }));
  return {
    type: "kramdownTable",
    data: { hName: "table" },
    position: node.position,
    children: [{ type: "kramdownBody", data: { hName: "tbody" }, children: rows }],
  };
}

// ---- "1)" 목록 → 문단 ----------------------------------------------------------
function parenListToParagraphs(list, index, parent, source) {
  if (list.type !== "list" || !list.ordered || !list.position || !source) return false;
  const first = list.children[0];
  const marker = source.slice(first.position.start.offset).match(/^(\d+)\)/);
  if (!marker) return false;
  const paragraphs = [];
  for (const item of list.children) {
    const m = source.slice(item.position.start.offset).match(/^(\d+)\)[ \t]*/);
    const blocks = item.children.map((b) => ({ ...b }));
    if (blocks[0]?.type === "paragraph") {
      blocks[0] = { ...blocks[0], children: [{ type: "text", value: `${m[1]}) ` }, ...blocks[0].children] };
    }
    paragraphs.push(...blocks);
  }
  const prev = parent.children[index - 1];
  if (prev?.type === "paragraph" && prev.position && prev.position.end.line + 1 === list.position.start.line && paragraphs[0]?.type === "paragraph") {
    // 문단 바로 다음 줄이면 kramdown 은 같은 문단으로 이어 읽었다
    const firstPara = paragraphs.shift();
    prev.children.push({ type: "text", value: "\n" }, ...firstPara.children);
  }
  parent.children.splice(index, 1, ...paragraphs);
  return true;
}

// remark-gfm 이 맨 주소를 링크로 바꾼 것인지: 원문이 [ 나 < 로 시작하지 않는 링크
function isAutolinkLiteral(node, source) {
  if (node.type !== "link" || !node.position || !source) return false;
  const raw = source.slice(node.position.start.offset, node.position.end.offset);
  return !raw.startsWith("[") && !raw.startsWith("<");
}

export default function remarkKramdownCompat() {
  return (tree, file) => {
    const source = String(file?.value ?? "");
    visit(tree, "link", (node, index, parent) => {
      if (!parent || index === undefined || !isAutolinkLiteral(node, source)) return;
      parent.children.splice(index, 1, ...node.children);
      return index;
    });

    visit(tree, "image", (node) => {
      if (!node.position || !source) return;
      const raw = source.slice(node.position.start.offset, node.position.end.offset);
      const m = raw.match(/^!\[([\s\S]*)\]\(/);
      if (m) node.alt = m[1];
    });

    // 머리줄 없는 표, "1)" 목록 (블록 단위)
    visit(tree, (node, index, parent) => {
      if (!parent || index === undefined) return;
      const table = pipeTable(node, source);
      if (table) {
        parent.children[index] = table;
        return SKIP;
      }
      if (parenListToParagraphs(node, index, parent, source)) return index;
    });

    visit(tree, (node, index, parent) => {
      if (!parent || index === undefined) return;

      if (isTocList(node)) {
        parent.children[index] = { type: "kramdownToc", data: { hName: "kramdown-toc" }, children: [] };
        return SKIP;
      }

      if (node.type !== "paragraph") return;
      const last = node.children.at(-1);
      if (!last || last.type !== "text") return;

      // 문단 전체가 {: ...} 한 줄 → 바로 위 블록에 붙어 있으면 그 블록, 빈 줄로 떨어져 있으면 다음 블록
      if (node.children.length === 1 && IAL_ONLY.test(last.value)) {
        const props = parseIal(last.value.match(IAL_ONLY)[1]);
        const prev = parent.children[index - 1];
        const next = parent.children[index + 1];
        const attached = prev?.position && node.position && prev.position.end.line + 1 === node.position.start.line;
        const target = attached ? prev : next ?? prev;
        if (target) applyProps(target, props);
        parent.children.splice(index, 1);
        return [SKIP, index];
      }

      // 문단 마지막 줄이 {: ...} → 이 문단에 적용
      const m = last.value.match(IAL_LINE);
      if (m && last.value.includes("\n")) {
        last.value = last.value.slice(0, m.index);
        applyProps(node, parseIal(m[1]));
      }
    });
  };
}

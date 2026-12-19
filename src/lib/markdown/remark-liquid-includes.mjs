// 마크다운 본문에서 쓸 수 있는 Jekyll 식 태그는 영업시간 두 가지뿐이다 (src/data/hours.yml 에서 만듦).
//   {% include hours-phrase.html format="list" %}  → 문장 (format: list, compact, days, closed, closed_parenthetical)
//   {% include hours-table.html %}                  → 요일·시간 표 (한 줄에 이것만 있을 때)
// 다른 Liquid 태그는 지원하지 않는다. .astro 페이지에서는 src/lib/hours.ts 의 hoursPhrase() 를 쓴다.
import fs from "node:fs";
import path from "node:path";
import { parse } from "yaml";
import { visit } from "unist-util-visit";

const TAG = /\{%-?\s*include\s+hours-phrase\.html\s+format=["'“”‘’]([a-z_]+)["'“”‘’]\s*-?%\}/g;

function loadHours() {
  const file = path.resolve(process.cwd(), "src/data/hours.yml");
  return parse(fs.readFileSync(file, "utf8"));
}

export function hoursPhraseFrom(hours, format) {
  const open = hours.open;
  switch (format) {
    case "list":
      return open.map((h) => `${h.day} ${h.display}`).join(", ");
    case "compact":
      return open.map((h) => `${h.short} ${h.display_short}`).join(", ");
    case "days": {
      const names = open.map((h) => h.day);
      return names.length <= 1 ? names.join("") : names.slice(0, -1).join(", ") + " and " + names.at(-1);
    }
    case "closed":
      return hours.closed_phrase;
    case "closed_parenthetical":
      return hours.closed_parenthetical;
    default:
      throw new Error(`hours-phrase: unknown format "${format}"`);
  }
}

const TABLE_TAG = /^\s*\{%-?\s*include\s+hours-table\.html\s*-?%\}\s*$/;

const cell = (value) => ({ type: "tableCell", children: [{ type: "text", value }] });
const row = (a, b) => ({ type: "tableRow", children: [cell(a), cell(b)] });

function hoursTable(hours) {
  return {
    type: "table",
    align: [null, null],
    children: [
      row("Day", "Time"),
      ...hours.open.map((h) => row(h.day, h.display)),
      ...hours.closed_rows.map((r) => row(r.days, r.time)),
    ],
  };
}

export default function remarkLiquidIncludes() {
  return (tree) => {
    let hours;
    visit(tree, "paragraph", (node, index, parent) => {
      if (node.children.length !== 1 || node.children[0].type !== "text") return;
      if (!TABLE_TAG.test(node.children[0].value)) return;
      hours ??= loadHours();
      parent.children[index] = hoursTable(hours);
    });
    visit(tree, "text", (node) => {
      if (!node.value.includes("{%")) return;
      hours ??= loadHours();
      node.value = node.value.replace(TAG, (_, format) => hoursPhraseFrom(hours, format));
    });
  };
}

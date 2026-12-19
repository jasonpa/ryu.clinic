// Jekyll 은 front matter 날짜를 사이트 시간대(Canada/Pacific)의 벽시계 시각으로 읽었다.
// Astro(YAML)는 같은 값을 UTC 로 읽으므로, 여기서 UTC 필드를 밴쿠버 벽시계 시각으로 다시 해석한다.
const TZ = "America/Vancouver";
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

const pad = (n: number) => String(n).padStart(2, "0");

function offsetFor(d: Date): string {
  // 벽시계 시각 근처의 실제 순간(+8h)으로 그 시점의 밴쿠버 UTC 오프셋을 구한다.
  const approx = new Date(d.getTime() + 8 * 3600 * 1000);
  const part = new Intl.DateTimeFormat("en-US", { timeZone: TZ, timeZoneName: "longOffset" })
    .formatToParts(approx)
    .find((p) => p.type === "timeZoneName")!.value; // "GMT-08:00"
  return part === "GMT" ? "+00:00" : part.replace("GMT", "");
}

/** Jekyll date_to_xmlschema 와 같은 모양: 2025-12-01T00:00:00-08:00 */
export function xmlschema(d: Date): string {
  return (
    `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}` +
    `T${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())}${offsetFor(d)}`
  );
}

/** "%B %d, %Y" → December 01, 2025 */
export function longDate(d: Date): string {
  return `${MONTHS[d.getUTCMonth()]} ${pad(d.getUTCDate())}, ${d.getUTCFullYear()}`;
}

/** "%b %d, %Y" → Dec 01, 2025 */
export function shortDate(d: Date): string {
  return `${MONTHS[d.getUTCMonth()].slice(0, 3)} ${pad(d.getUTCDate())}, ${d.getUTCFullYear()}`;
}

/** "%Y-%m-%d" */
export function isoDay(d: Date): string {
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
}

/**
 * Jekyll 이 front matter 날짜를 읽던 방식을 그대로 따라 "밴쿠버 벽시계 시각"(UTC 필드에 담은 Date)을 돌려준다.
 *   2025-12-01           → 그 날 00:00 (밴쿠버)
 *   2019-10-31 12:55     → 그 시각 (밴쿠버). YAML 에서는 문자열이라 Jekyll 이 사이트 시간대로 읽었다.
 *   2026-06-16 00:00:00  → YAML 시각값이라 UTC 로 읽힌 뒤 밴쿠버 시각으로 바뀌었다 (2026-06-15 17:00).
 * 그래서 옛 글 몇 개는 화면·피드·SEO 날짜가 파일 이름보다 하루 이르다. 이전 전과 같게 두려고 이 규칙을 지켰다.
 */
export function jekyllDate(raw: string): Date {
  const s = raw.trim().replace(/^["']|["']$/g, "");
  const dateOnly = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  if (dateOnly) return new Date(Date.UTC(+dateOnly[1], +dateOnly[2] - 1, +dateOnly[3]));
  const yamlTs = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})(?:[Tt]|[ \t]+)(\d{1,2}):(\d{2}):(\d{2})(\.\d+)?\s*(Z|[-+]\d{1,2}(?::?\d{2})?)?$/);
  if (yamlTs) {
    // YAML 시각값: 시간대가 없으면 UTC
    const [, y, mo, d, h, mi, se, , tz] = yamlTs;
    let ms = Date.UTC(+y, +mo - 1, +d, +h, +mi, +se);
    if (tz && tz !== "Z") {
      const m = tz.match(/([-+])(\d{1,2}):?(\d{2})?/)!;
      ms -= (m[1] === "-" ? -1 : 1) * ((+m[2]) * 60 + (+(m[3] ?? 0))) * 60000;
    }
    return toVancouverWall(new Date(ms));
  }
  const local = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})[ T](\d{1,2}):(\d{2})$/);
  if (local) return new Date(Date.UTC(+local[1], +local[2] - 1, +local[3], +local[4], +local[5]));
  throw new Error(`알 수 없는 날짜 형식: ${raw}`);
}

/** 실제 순간 → 밴쿠버 벽시계 시각 (UTC 필드에 담음) */
function toVancouverWall(instant: Date): Date {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone: TZ, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit",
    })
      .formatToParts(instant)
      .map((p) => [p.type, p.value]),
  );
  return new Date(Date.UTC(+parts.year, +parts.month - 1, +parts.day, +parts.hour, +parts.minute, +parts.second));
}

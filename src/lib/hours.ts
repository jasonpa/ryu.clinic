// 예전 _includes/hours-phrase.html 과 같은 문장을 만든다.
import { hours } from "./data";

export type HoursFormat = "list" | "compact" | "days" | "closed" | "closed_parenthetical";

export function hoursPhrase(format: HoursFormat = "list"): string {
  const open = hours.open;
  switch (format) {
    case "list":
      return open.map((h) => `${h.day} ${h.display}`).join(", ");
    case "compact":
      return open.map((h) => `${h.short} ${h.display_short}`).join(", ");
    case "days": {
      const names = open.map((h) => h.day);
      if (names.length <= 1) return names.join("");
      return names.slice(0, -1).join(", ") + " and " + names[names.length - 1];
    }
    case "closed":
      return hours.closed_phrase;
    case "closed_parenthetical":
      return hours.closed_parenthetical;
  }
}

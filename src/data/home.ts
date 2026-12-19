// 홈의 "Patient Guides" 칸은 날짜(date)가 가장 최근인 가이드 3개를 보인다.
// 날짜가 같은 가이드가 많아서(2025-12-01) Jekyll 시절에는 정렬 결과가 사실상 임의였다.
// 이전 후에도 같은 카드가 보이도록, 날짜가 같을 때 먼저 보일 가이드를 여기 적어 둔다 (파일 이름).
export const homeGuideTieOrder = [
  "womens-health-pms-sleep-fatigue",
  "why-patients-come-from-vancouver-burnaby-surrey",
];

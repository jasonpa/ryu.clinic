// /guides/ 페이지의 분류. 가이드 front matter 의 order 가 [from, to) 범위에 들면 그 분류에 들어간다.
// startHere: 분류 맨 앞에 고정하는 대표 페이지. alwaysShow: 가이드가 없어도 분류를 보인다.
// 새 증상 페이지 묶음 같은 분류를 더할 때 여기에 한 줄을 추가한다.
export interface GuideCategory {
  title: string;
  from: number;
  to: number;
  startHere?: { url: string; title: string };
  alwaysShow?: boolean;
}

export const guideCategories: GuideCategory[] = [
  {
    title: "ICBC & Car Accident Recovery",
    from: 10,
    to: 20,
    startHere: { url: "/icbc-acupuncture-coquitlam/", title: "ICBC Acupuncture: Start Here" },
  },
  {
    title: "Extended Health Benefits",
    from: 20,
    to: 30,
    startHere: { url: "/about/insurance-coverage/", title: "Is My Acupuncture Covered? Start Here" },
    alwaysShow: true,
  },
  { title: "Office & Workplace Pain", from: 30, to: 40 },
  { title: "Sports & Active Lifestyle", from: 40, to: 50 },
  { title: "Chronic Pain & Conditions", from: 50, to: 70 },
  { title: "Our Approach & First Visit", from: 70, to: 80 },
  { title: "Locations & Booking", from: 80, to: 90 },
];

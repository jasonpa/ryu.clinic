// 옛 주소 → 새 주소. Jekyll 시절 front matter 의 redirect_from 을 한곳에 모았다.
// src/pages/[...path].astro 가 각 옛 주소에 이동용 HTML(meta refresh + canonical + noindex)을 만들고,
// src/pages/redirects.json.ts 가 같은 목록을 /redirects.json 으로 내보낸다 (예전과 같은 파일).
// 주소를 바꾸거나 페이지를 없앨 때는 여기에 한 줄을 더한다.
export const redirects = {
  // 홈: jekyll-paginate 가 만들던 홈 복사본 (/page2/ ~ /page6/)
  "/page2/": "/",
  "/page3/": "/",
  "/page4/": "/",
  "/page5/": "/",
  "/page6/": "/",
  // /coquitlam-acupuncture/ 로 합친 옛 페이지
  "/underground-free-parking/": "/coquitlam-acupuncture/",
  "/google-maps/": "/coquitlam-acupuncture/",
  // /about/insurance-coverage/ 로 합친 옛 보험 가이드
  "/guides/extended-health-benefits-acupuncture/": "/about/insurance-coverage/",
  "/guides/extended-health-benefits-acupuncture-basics/": "/about/insurance-coverage/",
  "/guides/family-plan-benefits-acupuncture/": "/about/insurance-coverage/",
  "/guides/year-end-benefits-health-check/": "/about/insurance-coverage/",
};

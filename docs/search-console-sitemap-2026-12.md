# Search Console 사이트맵 알림 (2026-12-20)

## 알림

2026-12-20 Search Console 메일 세 통:

- "New reasons prevent pages in a sitemap from being indexed": Page with redirect, Excluded by 'noindex' tag
- "New reasons prevent pages from being indexed": Excluded by 'noindex' tag
- "Some fixes failed": 2026-12-15에 시작한 'Page with redirect' 수정 확인이 통과하지 못함

메일에는 주소 목록이 없습니다. 주소는 Search Console 페이지 색인 보고서에서 봅니다.

## 확인한 것 (2026-12-22)

- 지금 배포된 `/sitemap.xml`(커밋 7750440)은 76개 주소이고, 모두 200으로 열리는 실제 페이지입니다. 이동 페이지·noindex·다른 canonical 인 주소는 없습니다.
- 이동 페이지 11개(`src/data/redirects.mjs`)는 사이트맵에 없습니다. 모두 `meta refresh` + `canonical` + `noindex` 입니다.
- Astro 이전이 원인이 아닙니다. 이전 전후 사이트맵은 같습니다 (`docs/astro-migration/url-seo-comparison.md`).

## 원인 (추정)

11개 주소는 예전에는 실제 페이지였고 사이트맵에 있었습니다. 이동 페이지로 바뀐 날:

- 2026-12-11 (PR #13): `/underground-free-parking/`, `/google-maps/`, 보험 가이드 4개 → 이동
- 2026-12-14 (PR #14): `/page2/`~`/page6/` → 이동

구글은 예전 사이트맵에서 이 주소들을 알고 있다가, 다시 가 보니 이동·noindex 라서 알린 것으로 보입니다. 이동은 의도한 것이므로 이 주소들은 "Page with redirect"·"Excluded by 'noindex' tag"로 남는 것이 정상입니다. 그래서 'Page with redirect'에 대한 수정 확인은 앞으로도 통과하지 않습니다.

## 할 일

1. Search Console > Sitemaps 에서 `https://ryu.clinic/sitemap.xml`을 다시 제출합니다. 다른 사이트맵 주소(예전 것)가 목록에 있으면 그것은 삭제합니다.
2. 페이지 색인 보고서에서 "Page with redirect"·"Excluded by 'noindex' tag"의 예시 주소가 위 11개뿐인지 봅니다. 그렇다면 수정 확인(VALIDATE FIX)은 누르지 않습니다.
3. 11개 밖의 주소가 있으면 그 주소를 고치고, 그 항목에서만 VALIDATE FIX 를 누릅니다.

## 재발 방지

`npm run check:sitemap`(`scripts/check-sitemap.mjs`)이 빌드한 사이트맵의 모든 주소를 검사합니다. PR 빌드 검사(`build-check.yml`)에서 돌아갑니다.

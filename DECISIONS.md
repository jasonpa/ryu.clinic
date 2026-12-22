# DECISIONS

사이트 전체에 걸친 결정. 한 줄에 하나, 새 결정은 아래에 덧붙입니다. 바뀐 결정은 지우지 말고 "바뀜:"으로 남깁니다.

- Jekyll → Astro 이전 결정(A-001~A-015)은 [docs/astro-migration/DECISIONS.md](docs/astro-migration/DECISIONS.md)에 그대로 둡니다. 그중 사이트 전체에 계속 적용되는 것: 주소는 바꾸지 않음(A-003), 옛 주소 이동은 `src/data/redirects.mjs` 한곳(A-004), 영업시간은 `src/data/hours.yml` 하나(A-011), `CLAUDE.md`와 `/doc/`는 공개 저장소에 올리지 않음(A-015).

## 기록

- 2026-12-22: 사이트맵에는 색인될 페이지만 둔다. 이동 페이지·noindex·다른 canonical 은 넣지 않고, PR 빌드의 `npm run check:sitemap`으로 확인한다.

# STATUS

_마지막 갱신: 2026-12-22_

작업을 끝낸 에이전트는 "지금"·"다음"과 날짜를 고칩니다. 결정은 [DECISIONS.md](DECISIONS.md)에 씁니다.

## 지금

- **Astro + Tailwind 이전 완료**: PR #15, 2026-12-18 병합 (커밋 기록 기준). `master`에 push하면 GitHub Actions로 배포됩니다.
  - 계획·병합 순서: [docs/astro-migration/PLAN.md](docs/astro-migration/PLAN.md)
  - 이전 결정 A-001~A-015: [docs/astro-migration/DECISIONS.md](docs/astro-migration/DECISIONS.md)
  - 이전 전후 비교: [docs/astro-migration/url-seo-comparison.md](docs/astro-migration/url-seo-comparison.md)
  - 디자인 규칙: [DESIGN.md](DESIGN.md)

- **사이트맵 검사**: PR 빌드에서 `npm run check:sitemap`이 사이트맵에 이동·noindex·없는 페이지가 없는지 확인합니다. 12-20 Search Console 알림 정리: [docs/search-console-sitemap-2026-12.md](docs/search-console-sitemap-2026-12.md)

## 다음

- Search Console 에서 사이트맵 다시 제출 (사이트 주인이 할 일, 위 문서 "할 일")
- 증상 키워드 페이지 (목·어깨, 허리, 두통, 수면, 스트레스, 생리통, 소화, 스포츠 부상). 아직 시작 안 함. 넣는 방법은 DESIGN.md "새 화면".

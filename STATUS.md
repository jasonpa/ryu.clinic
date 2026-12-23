# STATUS

_마지막 갱신: 2026-12-23_

작업을 끝낸 에이전트는 "지금"·"다음"과 날짜를 고칩니다. 결정은 [DECISIONS.md](DECISIONS.md)에 씁니다.

## 지금

- **Astro + Tailwind 이전 완료**: PR #15, 2026-12-18 병합 (커밋 기록 기준). `master`에 push하면 GitHub Actions로 배포됩니다.
  - 계획·병합 순서: [docs/astro-migration/PLAN.md](docs/astro-migration/PLAN.md)
  - 이전 결정 A-001~A-015: [docs/astro-migration/DECISIONS.md](docs/astro-migration/DECISIONS.md)
  - 이전 전후 비교: [docs/astro-migration/url-seo-comparison.md](docs/astro-migration/url-seo-comparison.md)
  - 디자인 규칙: [DESIGN.md](DESIGN.md)

- **사이트맵 검사**: PR 빌드에서 `npm run check:sitemap`이 사이트맵에 이동·noindex·없는 페이지가 없는지 확인합니다. 12-20 Search Console 알림 정리: [docs/search-console-sitemap-2026-12.md](docs/search-console-sitemap-2026-12.md)

- **코퀴틀람 순위 회복 및 내부 링크 보강 반영 (2026-12-22)**: `/coquitlam-acupuncture/` 포괄적 로컬 클리닉 `<title>`(`Acupuncture in Coquitlam – Pain, ICBC & Herbs | Ryu Clinic`)·`description`·치료 영역 상단 재배치, 홈페이지(`/`) 및 `/services/` 본문 내부 링크 보강 배포 완료.

## 다음

- Cloudflare 호스팅 이전 검토 완료, 아직 시작 안 함: [docs/cloudflare-hosting/REVIEW.md](docs/cloudflare-hosting/REVIEW.md). 계정이 GitHub Free라 비공개로 하려면 이 이전이 필요. 권장은 1월 순위 확인 뒤 Workers + Static Assets로 이전, 저장소 비공개는 맨 마지막.
- 배포 4~6주 후(2027년 1월 중순) Search Console에서 `acupuncture coquitlam` 순위 회복 및 `/port-moody-acupuncture/`·편두통 가이드 클릭 전환 추이 재확인
- 증상 키워드 페이지 (목·어깨, 허리, 두통, 수면, 스트레스, 생리통, 소화, 스포츠 부상). 아직 시작 안 함. 넣는 방법은 DESIGN.md "새 화면".

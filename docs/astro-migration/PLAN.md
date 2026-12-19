# Astro + Tailwind 이전 계획

목표: ryu.clinic 을 Jekyll 에서 Astro + Tailwind 로 옮긴다. **주소·문구·SEO·모양은 그대로**, 바뀌는 것은 만드는 방식뿐이다.

## 단계

| # | 단계 | 상태 | 확인 방법 |
|---|---|---|---|
| 1 | 현재 사이트 기준선 빌드 (master dbfbbab, github-pages gem) | 완료 | 134개 파일, HTML 90, sitemap 76, 이동 11 |
| 2 | Astro 프로젝트 뼈대, 콘텐츠 이동 (`_posts`→`src/content/posts`, `_guides`→`src/content/guides`, `_data`→`src/data`, `assets`→`public/assets`) | 완료 | `git mv` 로 파일 이력 유지 |
| 3 | 레이아웃·컴포넌트 (BaseLayout, ArticleLayout, ArchiveLayout, Header, Footer, Booking, Seo, SiteSchema) | 완료 | |
| 4 | 페이지 옮기기 (.astro 20개, 마크다운 페이지 4개, 글 29, 가이드 25) | 완료 | |
| 5 | sitemap.xml, feed.xml, llms.txt, redirects.json, 이동 페이지 | 완료 | |
| 6 | 전후 비교 (주소, title, description, canonical, OG, JSON-LD, 본문, 구조) | 완료 | [url-seo-comparison.md](url-seo-comparison.md) |
| 7 | 타입 검사 + 빌드 (`npm run check`, `npm run build`) | 완료 | 오류 0 |
| 8 | 초안 PR, PR 빌드 검사 | 진행 | `build-check.yml` |
| 9 | Jiman 확인 후 병합 → `deploy.yml` 이 배포 | 대기 (Jiman 결정) | |
| 10 | 배포 뒤 실제 사이트 확인 | 대기 | 아래 체크리스트 |

## 병합·배포 순서 (Jiman 이 병합하라고 할 때)

Pages 설정(Source: GitHub Actions)과 DNS 는 그대로 둡니다. 바꿀 것이 없습니다.

1. PR 의 Build check 가 통과했는지 확인
2. PR 병합 → `Deploy to GitHub Pages` 워크플로가 자동으로 돌아감 (2~3분)
3. 배포 뒤 확인:
   - 주요 페이지: `/`, `/about/insurance-coverage/`, `/coquitlam-acupuncture/`, `/icbc-acupuncture-coquitlam/`, `/port-moody-acupuncture/`, `/booking/`, `/ko/services/`, `/guides/`, `/blog/`
   - 이동: `/guides/year-end-benefits-health-check/` → `/about/insurance-coverage/`, `/google-maps/` → `/coquitlam-acupuncture/`, `/page2/` → `/`
   - `/sitemap.xml`, `/robots.txt`, `/feed.xml`, `/llms.txt`
   - 구글 비즈니스 프로필의 Book 링크(ryu.clinic)가 열리는지
4. 문제가 있으면: master 에서 병합 커밋을 되돌리는 PR(revert)을 병합하면 Jekyll 사이트로 돌아감. 워크플로 파일도 함께 되돌아가므로 Pages 설정은 손댈 필요 없음.

## 이전 뒤 할 일 (이번 범위 아님)

- 증상 페이지(목·어깨, 허리, 두통, 수면, 스트레스, 생리통, 소화, 스포츠 부상): `src/content/guides/` 에 가이드로 쓰거나, 새 묶음이면 `src/data/guide-categories.ts` 에 분류를 하나 더하고 Tailwind 로 화면을 만든다. [DESIGN.md](../../DESIGN.md) 의 "새 화면" 참고.

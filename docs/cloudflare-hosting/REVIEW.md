# ryu.clinic 호스팅 검토: GitHub Pages → Cloudflare

_작성: 2026-12-22 · 고침: 2026-12-23 (GitHub 플랜 확인 반영) · 검토만 했고, 이전·DNS·저장소 공개 설정은 바꾸지 않았습니다._

## 결론

**옮기는 것을 권장합니다. 다만 2027년 1월 중순 Search Console 순위 확인(STATUS.md "다음") 뒤에 합니다.**

- 계정이 **GitHub Free**라서(2026-12-23 확인) 이 저장소를 비공개로 하려면 GitHub Pages를 떠나야 합니다. 비용 없이 비공개로 가는 길은 이 Cloudflare 이전입니다.
- 대상: **Cloudflare Workers + Static Assets** (Pages도 같은 결과를 내지만, Cloudflare가 GitHub Pages 이전 안내를 Workers 기준으로 쓰고 있어 그쪽으로 시작).
- 이 사이트에서 얻는 것: 저장소 비공개(지금 `.gitignore`로 빼 둔 `/doc/` 내부 문서와 `CLAUDE.md`를 저장소 안에 둘 수 있음), PR마다 미리보기 주소, 진짜 301 이동(`_redirects`), 캐시·보안 헤더(`_headers`).
- 얻지 못하는 것: "Astro·Tailwind가 더 잘 돈다"는 효과는 거의 없습니다. 지금도 GitHub Actions가 Astro를 빌드해 GitHub Pages에 올리고 있고, 정적 HTML을 내보내는 구조라 호스팅이 바뀌어도 결과물은 같습니다.
- 가장 큰 위험은 웹사이트가 아니라 **도메인 메일**입니다. 루트 도메인(ryu.clinic)을 붙이려면 네임서버를 Cloudflare로 옮겨야 하고, 그때 MX·SPF·DKIM·DMARC 레코드를 빠짐없이 옮겨야 합니다.
- 1월 확인 전에 옮기면 순위 변화가 SEO 수정 때문인지 호스팅 때문인지 구분하기 어려워집니다. 주소가 같으면 순위에 영향이 없어야 하지만(추정), 측정을 깨끗하게 하려고 미룹니다.

## 1. 지금 상태 (저장소 기준)

| 항목 | 지금 |
| --- | --- |
| 생성기 | Astro 7 정적 출력 + Tailwind 4 (PR #15, 2026-12-18 병합) |
| 배포 | `master` push → `.github/workflows/deploy.yml` → GitHub Pages. PR은 `build-check.yml`로 검사만 |
| 주소 규칙 | `trailingSlash: "always"`, `build.format: "directory"` (A-003) |
| 옛 주소 이동 | `src/data/redirects.mjs` 11개. **`_redirects` 파일이 아니라** 이동용 HTML(meta refresh + canonical + noindex)을 만들고 `/redirects.json`도 냄 (A-004) |
| 분석 | GA4 (`src/data/site.ts`, `Analytics.astro`) |
| 기타 | `public/robots.txt`, 네이버 소유 확인 파일, `src/pages/404.astro` |

이 세션은 사이트와 DNS 조회 주소에 접속할 수 없었고 GitHub Pages 설정 API도 막혀 있어, **현재 DNS가 어디서 관리되는지, DNSSEC·CAA 레코드가 있는지는 확인하지 못했습니다.**

## 2. GitHub Pages에서 저장소를 비공개로 할 수 있나

- GitHub Free: Pages는 **공개 저장소에서만** 됩니다.
- GitHub Pro·Team·Enterprise: 비공개 저장소에서도 Pages를 쓸 수 있습니다. 사이트 자체는 계속 누구나 볼 수 있습니다.
- 그래서 비공개로 가는 길은 둘입니다.
  - **A. GitHub Pro로 올리고 그대로 둠**: DNS·호스팅 변경 없음, 위험 가장 낮음. 유료(월 구독, 가격은 GitHub 가격 페이지 확인).
  - **B. Cloudflare로 옮김**: 무료, 미리보기·헤더·301 같은 기능이 따라옴. 대신 네임서버 이전 작업이 한 번 있음.
- **2026-12-23 확인: 계정은 GitHub Free입니다.** A는 유료 구독을 새로 시작해야 하므로, 기본안은 B(Cloudflare)입니다. A는 DNS를 전혀 건드리고 싶지 않을 때의 대안으로만 남깁니다.
- 주의: 무료 플랜에서 저장소를 비공개로 바꾸면 Pages 사이트가 내려갑니다. **비공개 전환은 Cloudflare로 넘어간 뒤 맨 마지막**에 합니다.

## 3. Cloudflare 무료 한도 (2026-12 문서 기준)

| 항목 | Workers + Static Assets | Pages |
| --- | --- | --- |
| 정적 파일 요청 | 무료·무제한 | 무료·무제한 |
| 빌드 | Workers Builds 월 3,000분, 동시 1개, 20분 제한 | 월 500회, 동시 1개, 20분 제한 |
| 파일 | 사이트당 수 제한 있음(이 사이트 규모에는 충분) | 사이트당 20,000개, 파일당 25 MiB |
| `_redirects` | 지원 | 정적 2,000 + 동적 100 |
| `_headers` | 지원 | 규칙 100개 |
| 루트 도메인 연결 | Cloudflare 네임서버 필수 | Cloudflare 네임서버 필수 (서브도메인만 외부 CNAME 가능) |

이 사이트 빌드는 1분 안팎이고 하루 몇 번 배포하므로 어느 쪽 한도에도 한참 못 미칩니다.

비공개 저장소의 GitHub Actions는 무료 플랜에서 월 사용 시간 한도가 생깁니다. 빌드를 Cloudflare가 하고 Actions에는 PR 검사(`build-check.yml`)만 남기면 문제없을 것으로 봅니다(추정).

## 4. 빌드와 미리보기

- 기본안: Cloudflare GitHub 앱을 이 저장소에 연결(Workers Builds). 빌드 명령 `npm run build`, 출력 `dist`, Node 22.
- 저장소에 `wrangler.jsonc` 하나 추가: `assets.directory: "./dist"`, `not_found_handling: "404-page"` (지금 `404.astro`가 `dist/404.html`을 만듦).
- `deploy.yml`은 전환이 끝나고 안정된 뒤 지웁니다. 그 전까지는 두 곳에 동시에 배포되어도 문제없습니다.
- `build-check.yml`(타입 검사·빌드·사이트맵 검사)은 그대로 둡니다. Cloudflare 미리보기와 역할이 다릅니다.
- PR마다 미리보기 주소가 생깁니다. Pages 미리보기는 기본으로 `X-Robots-Tag: noindex`가 붙습니다. Workers 미리보기에도 같은 헤더가 붙는지는 문서에서 확인하지 못했으므로, 이전 첫날 `curl -I`로 확인하고 없으면 `_headers`로 붙입니다.
- 기본 `*.workers.dev`(또는 `*.pages.dev`) 주소가 검색에 잡히지 않게: 모든 페이지에 이미 canonical이 있지만, 그 호스트에는 `X-Robots-Tag: noindex`를 붙이거나 workers.dev 주소를 꺼 둡니다.

## 5. 이동(redirect)·헤더·SEO

- **1단계(전환할 때): 출력 그대로.** 지금처럼 이동용 HTML 11개를 그대로 냅니다. 화면·주소·사이트맵이 GitHub Pages와 똑같아야 합니다.
- **2단계(전환이 안정된 뒤, 따로 결정): 진짜 301로 바꿈.** `redirects.mjs`에서 `dist/_redirects`를 만들어 서버 301로 보냅니다. 검색엔진이 더 확실하게 이해하는 방식입니다. A-004를 바꾸는 결정이라 DECISIONS에 "바뀜"으로 남깁니다. 정적 파일과 이동 규칙 중 무엇이 먼저 적용되는지 확인한 뒤, 이동용 HTML을 계속 둘지 정합니다.
- 끝 슬래시: Cloudflare 기본 동작(`/foo` → `/foo/`)이 지금 `trailingSlash: "always"`와 맞을 것으로 보지만, 전환 전에 주소 목록으로 확인합니다(아래 점검표).
- `_headers` 후보: `/assets/*` 장기 캐시, 기본 보안 헤더(`X-Content-Type-Options`, `Referrer-Policy`). 지금 사이트에 없는 동작이라 2단계에서.
- Search Console: 도메인과 주소가 같으므로 주소 변경 신고는 필요 없습니다. 다만 **도메인 속성을 DNS TXT로 인증했다면 그 TXT를 반드시 옮겨야** 합니다. 사이트맵·robots는 그대로.
- 네이버 소유 확인은 파일 방식이라 그대로 따라옵니다.

## 6. 도메인·DNS 전환 절차 (다운타임 최소화)

웹사이트 다운타임은 순서만 지키면 거의 없습니다(분 단위, 인증서 발급 동안). 위험은 메일과 DNSSEC입니다.

1. **현재 DNS 레코드 전부 기록**: 등록기관(또는 현재 DNS 업체) 화면에서 A/AAAA/CNAME/MX/TXT/CAA 전부. 특히 메일(MX, SPF, DKIM, DMARC), Google·Search Console 인증 TXT.
2. **Cloudflare에 사이트(zone) 추가**: 자동으로 레코드를 읽어 오지만 빠지는 게 있으니 1번 목록과 한 줄씩 대조. 웹 레코드(GitHub Pages IP)는 처음엔 **DNS only(회색 구름)**로 둠.
3. **DNSSEC 확인**: 켜져 있으면 네임서버 변경 **전에** 등록기관에서 끔. 켠 채로 바꾸면 사이트와 메일이 같이 끊길 수 있음.
4. **네임서버를 Cloudflare로 변경**: 이 시점엔 여전히 GitHub Pages가 사이트를 냄. 전파(보통 몇 시간, 최대 48시간) 동안 메일 송수신 테스트.
5. **Worker 배포 후 workers.dev 주소로 점검**: 아래 점검표.
6. **커스텀 도메인 연결**: Workers 설정에서 `ryu.clinic`과 `www.ryu.clinic`을 붙이면 기존 GitHub Pages 레코드를 대신함. CAA 레코드가 있으면 Cloudflare 인증서 발급을 허용하는지 먼저 확인.
7. **안정 기간 1~2주**: GA4 트래픽, Search Console 오류, 예약 링크 클릭 확인.
8. GitHub Pages 설정에서 커스텀 도메인 제거, `deploy.yml` 삭제, 그다음 **저장소 비공개 전환**.
9. 필요하면 DNSSEC를 Cloudflare 쪽에서 다시 켬.

### 전환 전 점검표 (workers.dev 주소에서)

- 사이트맵의 모든 주소가 200, 이동 11개가 예전과 같은 곳으로 감
- `/foo`(슬래시 없음) → `/foo/` 동작이 GitHub Pages와 같음
- `/robots.txt`, `/sitemap.xml`, `/feed.xml`, `/redirects.json`, `/llms.txt`, 네이버 확인 파일 응답
- 없는 주소가 404 상태로 `404.html` 내용
- 홈·서비스·ICBC·코퀴틀람 페이지의 title·description·canonical이 지금과 같음
- GA4 실시간 보고서에 방문이 잡힘

## 7. 분석

- **GA4는 그대로** 둡니다. 코드가 페이지에 있으므로 호스팅과 무관합니다.
- Cloudflare Web Analytics(무료, 쿠키 없음)는 선택. 켜면 GA4와 숫자가 다르게 나오는 게 정상입니다. 굳이 둘 다 볼 필요가 없으면 끄고 시작해도 됩니다.

## 8. 되돌리기

- **8번(비공개 전환) 전까지**: Cloudflare DNS에서 커스텀 도메인을 떼고 GitHub Pages 레코드(A 4개, www CNAME)를 다시 넣으면 몇 분 안에 원래대로. `deploy.yml`을 남겨 두는 이유입니다.
- **네임서버까지 되돌리기**: 등록기관에서 예전 네임서버로 변경(1번 기록 필요). 전파 시간만큼 걸림.
- **비공개 전환 뒤**: GitHub Pages로 돌아가려면 저장소를 다시 공개하거나 Pro가 필요. 그래서 안정 기간을 둡니다.

## 9. 할 일 순서 (Jiman 결정 후)

1. ~~GitHub 플랜 확인~~ 끝: Free (2026-12-23). 비공개는 Cloudflare 이전으로
2. 1월 중순 순위 확인 끝
3. 저장소에 `wrangler.jsonc` 추가하는 draft PR (코드 변경 작음)
4. 6장 1~4번 (DNS 기록, zone 추가, DNSSEC, 네임서버) — 계정·등록기관 작업이라 Jiman이 직접
5. 6장 5~9번

## 출처

- GitHub Pages 플랜: https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages
- Cloudflare Pages 한도: https://developers.cloudflare.com/pages/platform/limits/
- Pages 커스텀 도메인(루트 도메인은 zone 필요): https://developers.cloudflare.com/pages/configuration/custom-domains/
- Pages 미리보기 noindex: https://developers.cloudflare.com/pages/configuration/preview-deployments/
- GitHub Pages → Workers 이전 안내: https://developers.cloudflare.com/workers/static-assets/migration-guides/github-pages-to-workers/
- Pages → Workers 비교(외부 네임서버 도메인 미지원, `_redirects`·`_headers` 지원): https://developers.cloudflare.com/workers/static-assets/migrate-from-pages/
- Static Assets 요금(요청 무료·무제한): https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/
- Workers Builds 한도: https://developers.cloudflare.com/workers/ci-cd/builds/limits-and-pricing/

# 결정 기록 — Astro + Tailwind 이전

새 결정은 아래에 번호를 이어서 붙입니다. 바뀐 결정은 지우지 말고 "바뀜: A-0xx" 로 남깁니다.

| # | 날짜 | 결정 | 이유 |
|---|---|---|---|
| A-001 | 2026-12-19 | Jekyll → **Astro 7 (정적 출력) + Tailwind CSS 4** 로 이전. 구조는 komaa.org 저장소(Astro+Tailwind, DESIGN.md, 데이터 파일 분리, Actions 배포)를 따름 | Jiman 요청: 협회 사이트에 쓴 구조로 통일 |
| A-002 | 2026-12-19 | 호스팅은 그대로 **GitHub Pages + GitHub Actions**. 워크플로만 `jekyll-gh-pages.yml` → `deploy.yml`(master push 시 배포) + `build-check.yml`(PR 검사) | 지금도 Actions(`deploy-pages`)로 배포 중이라 Pages 설정·DNS 변경이 필요 없음 |
| A-003 | 2026-12-19 | **주소는 하나도 바꾸지 않음.** `trailingSlash: "always"`, `build.format: "directory"`. 글은 `/:categories/:slug/`, 가이드·페이지는 front matter `permalink` | SEO·구글 비즈니스 프로필 링크 보존 |
| A-004 | 2026-12-19 | 옛 주소 이동(`redirect_from`)은 `src/data/redirects.mjs` 한곳에 모으고, jekyll-redirect-from 과 같은 HTML(canonical + meta refresh + noindex)과 `/redirects.json` 을 만듦. Astro 기본 `redirects` 설정은 쓰지 않음 | Astro 기본 이동 페이지는 HTML 이 달라서 (제목·절대주소) 이전과 같게 맞추려고 |
| A-005 | 2026-12-19 | **보이는 모양은 그대로.** 지금 디자인(kami, 일반 CSS)인 `main.css` 를 `public/assets/css/main.css` 로 같은 주소에 둠. Tailwind 는 preflight(기본 초기화) 없이 theme + utilities 만 레이어로 넣음 | preflight 를 넣으면 기본 여백·목록 모양이 바뀜. main.css 가 레이어 밖이라 같은 요소에서는 main.css 가 이김 |
| A-006 | 2026-12-19 | 효과 없던 Tailwind 클래스(옛 archive 레이아웃 body/main, 옛 글 figure)는 지움 | Tailwind 가 켜지면 갑자기 적용되어 모양이 바뀌기 때문 |
| A-007 | 2026-12-19 | 큰 HTML 페이지(홈, 서비스, ICBC, 보험, 지역 페이지 등)는 `src/pages/*.astro` 로, 글·가이드·마크다운 페이지는 content collection(`src/content/`)으로 | HTML 이 대부분인 페이지는 CommonMark 로 읽으면 깨짐 (빈 줄 뒤 들여쓴 줄이 코드가 됨). 글은 마크다운 그대로 유지 |
| A-008 | 2026-12-19 | 마크다운은 Astro 7 기본(Sätteri) 대신 `@astrojs/markdown-remark` 의 **unified(remark/rehype)** 처리기 + kramdown 호환 플러그인 3개(`src/lib/markdown/`) | 옛 글의 kramdown 출력(제목 id, `{:toc}`, `{: .class}`, 각주, 표 정렬, 머리줄 없는 표, `1)` 문단, 맨 주소 비링크, 코드 블록 모양)을 그대로 맞추려면 remark/rehype 플러그인이 필요 |
| A-009 | 2026-12-19 | SEO 태그는 jekyll-seo-tag 2.9.1 규칙을 `src/lib/seo.ts` 로 옮겨 계산 (제목 markdownify, 설명 100단어, JSON-LD 의 escape, 홈·about 은 WebSite 등) | title·description·OG·JSON-LD 를 이전과 같게. 규칙을 바꾸면 검색 결과가 바뀌므로 바꿀 때는 비교 도구로 확인 |
| A-010 | 2026-12-19 | 날짜는 Jekyll 이 읽던 방식 그대로 (`src/lib/dates.ts` 의 `jekyllDate`): 날짜만 있으면 밴쿠버 자정, `YYYY-MM-DD HH:MM:SS` 는 UTC 로 읽어 밴쿠버 시각으로 | 옛 글 일부가 하루 이른 날짜로 보이는 것도 이전과 같게. 고치려면 그 글 front matter 를 날짜만(`2026-06-16`) 쓰면 됨 |
| A-011 | 2026-12-19 | 영업시간은 계속 `src/data/hours.yml` 하나. `.astro` 에서는 `hoursPhrase()`, 마크다운에서는 `{% include hours-phrase.html format="…" %}` 와 `{% include hours-table.html %}` 만 지원 | 기존 단일 소스 유지. 다른 Liquid 태그는 지원하지 않음 |
| A-012 | 2026-12-19 | 홈의 최신 가이드 3개: 날짜순, 날짜가 같으면 `src/data/home.ts` 의 순서 | 가이드 24개가 같은 날짜라 Jekyll 정렬 결과가 사실상 임의였음. 지금 보이는 카드를 그대로 두려고 |
| A-013 | 2026-12-19 | 내용 파일 손질은 출력이 같아지는 범위만: 중복 `tags` 키 1개 삭제, 제목 없는 글 1개에 파일 이름에서 나오던 제목을 적음, Liquid `figure`/`comment` 를 HTML 로, 실수로 들여쓴 줄 1개를 코드 블록으로, 하위 목록 들여쓰기 1개 글 | Astro 의 YAML·CommonMark 가 Jekyll 보다 엄격해서. 화면 글자는 같음 |
| A-014 | 2026-12-19 | kramdown 이 잘못 그리던 2곳은 Astro 에서 원래 의도대로 나오게 둠: 요금 페이지의 주석이 글자로 보이던 것, 채용 글의 제목이 목록 안에 들어가던 것 | CommonMark 로는 자연히 고쳐지고, 원래 의도(주석·제목)에 맞음. 비교표에 적어 둠 |
| A-015 | 2026-12-19 | `CLAUDE.md`, `/doc/` 는 계속 `.gitignore` (공개 저장소). 이전 문서는 공개해도 되는 기술 문서만 `docs/astro-migration/` 에 | 기존 규칙 유지 |

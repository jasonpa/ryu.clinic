# 이전 전후 URL·SEO 비교 (Jekyll → Astro)

- 비교 날짜: 2026-12-19
- 이전(기준선): `master` 의 dbfbbab (PR #14 병합 시점)을 GitHub Pages 와 같은 `github-pages` gem 으로 로컬 빌드한 `_site`
- 이후: 이 브랜치의 `npm run build` 결과 `dist`
- 도구: [`tools/`](tools/) 의 `extract.py`(페이지별 값 추출), `compare.py`(값 비교), `domdiff.py`(본문 태그·class·style 비교). 다시 돌리는 방법은 [tools/README.md](tools/README.md).

## 요약

| 항목 | 이전 | 이후 | 결과 |
|---|---|---|---|
| HTML 페이지 수 (이동 페이지 포함) | 90 | 90 | 주소 모두 같음 |
| 옛 주소 이동 페이지 (`redirect_from`) | 11 | 11 | 같음: canonical, `meta refresh`, `noindex`, `/redirects.json` |
| `<title>` | 90 | 90 | 모두 같음 |
| meta description, author, robots, google-site-verification | 90 | 90 | 모두 같음 |
| canonical, hreflang (EN↔KO), favicon·manifest 링크 | 90 | 90 | 모두 같음 |
| Open Graph, Twitter card (title, description, url, image, type, 날짜) | 90 | 90 | 모두 같음 |
| JSON-LD (MedicalClinic·Person·SoftwareApplication 묶음, 페이지별 WebPage/BlogPosting/MedicalWebPage, BreadcrumbList, FAQPage, MedicalOrganization, JobPosting) | 90 | 90 | 파싱한 값이 모두 같음 |
| `<h1>`, 제목 id(앵커), 본문 링크, 본문 이미지 | 90 | 90 | 모두 같음 |
| 본문 글자 | 90 | 90 | 89개 같음, 1개 다름 (아래 1) |
| 본문 구조 (태그·class·style) | 90 | 90 | 84개 같음, 6개 다름 (아래 1~4) |
| `/sitemap.xml` | 76 URL | 76 URL | URL 과 `lastmod` 모두 같음 |
| `/robots.txt`, `/llms.txt` | | | 바이트까지 같음 |
| `/feed.xml` | 10개 글 | 10개 글 | 제목·주소·날짜·분류·본문 같음 (생성기 이름만 Astro) |
| `/redirects.json` | 11 | 11 | 내용 같음 (키 순서만 다름) |
| CSS | `/assets/css/main.css` | 같은 파일·같은 주소 | 같음. Tailwind 파일 하나가 더해졌지만 지금 어떤 요소에도 적용되지 않음 (아래 5) |

보험 커버리지 페이지(`/about/insurance-coverage/`)와 옛 보험 가이드 4개 주소의 이동은 제목·설명·본문·구조화 데이터까지 모두 이전과 같습니다.

## 다른 점 (모두 의도한 것)

1. **`/about/service-hours-fees/`**: ICBC 요금표 아래에 주석(`<!-- … -->`)으로 숨겨 둔 옛 RMT 두 줄을 kramdown 이 표의 행으로 읽어서, 실제 사이트에 `<!– Initial RMT Massage Therapy … $27.3 User Fee –>` 가 글자로 보였습니다. Astro 에서는 주석이라 보이지 않습니다. 다시 보이게 하려면 그 두 줄을 주석 밖으로 꺼내면 됩니다.
2. **`/news/job-posting-rmt/`**: 줄 끝의 줄바꿈 없는 공백 때문에 kramdown 이 "Qualifications", "Job Types" 같은 제목을 목록 안에 넣었습니다. Astro 에서는 보통 제목과 목록으로 나옵니다. 글자는 같습니다.
3. **`/posts/`, `/categories/`, `/tags/`** (본문 없는 옛 목록 페이지): `<html lang=" en">` 의 앞 공백을 고쳤고, 그때 CSS 가 없어 효과가 없던 Tailwind 클래스(`flex-grow` 등)를 `body`/`main` 에서 뺐습니다. 모양은 같습니다.
4. **`/you-deserve-it/`**: 그림에 붙어 있던, 효과 없던 Tailwind 클래스(`my-6` 등)를 뺐습니다. 모양은 같습니다.
5. **새 CSS 파일** `/_astro/*.css`: Tailwind 유틸리티. 지금 어떤 HTML 요소도 이 클래스를 쓰지 않는 것을 확인했습니다 (`domdiff.py` 와 별도 검사). 새 화면을 만들 때부터 쓰입니다.
6. **`<meta name="generator">`**: `Jekyll v3.10.0` → `Astro v7.5.2`.
7. **더 이상 나오지 않는 파일**: `/README.md`(저장소 설명이 그대로 공개되던 것), `/assets/css/style.css`(GitHub Pages 기본 테마 CSS, 아무 페이지도 쓰지 않음), `/assets/css/tailwind.css`(쓰이지 않던 Tailwind 원본). 링크하는 곳이 없습니다.

## 일부러 그대로 둔 옛 동작

검색 결과·공유 미리보기가 바뀌지 않도록, 고치고 싶어도 이전 출력과 같게 맞춘 것들입니다. 바꾸려면 [DECISIONS.md](DECISIONS.md) 의 해당 항목을 보세요.

- 시각이 적힌 글 날짜(`2026-06-16 00:00:00`)는 Jekyll 이 UTC 로 읽어 밴쿠버 시각으로 바꿨기 때문에 화면·SEO·피드 날짜가 하루 이릅니다 (예: June 15). 같은 규칙을 따랐습니다.
- JSON-LD 의 설명·제목 안 `&` 는 `&amp;` 로 들어갑니다 (jekyll-seo-tag 동작).
- 설명이 없는 옛 글의 SEO 설명은 Jekyll 의 자동 요약(첫 문단 + 각주)과 같습니다.
- 제목 id, 목차(`{:toc}`), 각주 번호·주소(`#fn:1`)는 kramdown 과 같습니다.

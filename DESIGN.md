# Ryu Clinic 사이트 디자인 규칙

사람이든 코딩 에이전트든 이 사이트의 화면을 만들거나 고칠 때 이 문서를 먼저 읽습니다.

## 두 겹의 스타일

| 겹 | 파일 | 쓰는 곳 |
|---|---|---|
| **kami 디자인 시스템** (일반 CSS) | `public/assets/css/main.css` | 지금 있는 모든 화면. 모양의 기준 |
| **Tailwind CSS 4** (유틸리티만) | `src/styles/global.css` | 새로 만드는 화면, 새 컴포넌트 |

- `main.css` 는 빌드를 거치지 않고 `/assets/css/main.css` 로 그대로 나갑니다. 고치면 바로 사이트 전체에 반영됩니다.
- Tailwind 는 기본 초기화(preflight) 없이 `theme` 와 `utilities` 레이어만 씁니다. 그래서 Tailwind 를 켜도 지금 화면은 바뀌지 않습니다.
- `main.css` 는 레이어 밖이라, **같은 요소에 main.css 규칙과 Tailwind 유틸리티가 겹치면 main.css 가 이깁니다.** 새 화면은 kami 클래스(`.page`, `.content-card` …) 대신 Tailwind 로 만들고, 둘을 한 요소에 섞지 않습니다.
- 지금 HTML 에는 Tailwind 클래스가 하나도 없습니다. 옛 글에 남아 있던 효과 없는 Tailwind 클래스는 이전 때 지웠습니다 (`docs/astro-migration/DECISIONS.md` A-006).

## 토큰

값의 정의는 `main.css` 맨 위 `:root` 에 있고, `global.css` 의 `@theme inline` 이 같은 값을 Tailwind 이름으로 연결합니다. 색을 바꿀 때는 `main.css` 의 `:root` 만 고칩니다.

| 토큰 (main.css) | Tailwind | 값 | 쓰는 곳 |
|---|---|---|---|
| `--parchment` | `bg-parchment` | `#f5f4ed` | 페이지 바탕 |
| `--ivory` | `bg-ivory` | `#faf9f5` | 카드·패널 바탕 |
| `--warm-sand` | `bg-warm-sand` | `#e8e6dc` | 칩, 보조 면 |
| `--brand` | `text-brand`, `bg-brand` | `#1B365D` | 브랜드 남색: 버튼, 강조, 링크 |
| `--brand-light` | `text-brand-light` | `#2D5A8A` | 링크 hover |
| `--brand-tint` | `bg-brand-tint` | `#EEF2F7` | 아이콘 바탕, 옅은 강조 |
| `--near-black` | `text-near-black` | `#141413` | 제목 |
| `--dark-warm` | `text-dark-warm` | `#3d3d3a` | 본문 |
| `--olive` | `text-olive` | `#504e49` | 보조 본문 |
| `--stone` | `text-stone` | `#6b6a64` | 날짜·설명 |
| `--border`, `--border-soft`, `--line` | `border-border`, `border-border-soft`, `border-line` | `#e8e6dc`, `#e5e3d8`, `#d8d5c8` | 테두리, 구분선 |
| `--serif` | `font-serif` | Charter, Georgia … Pretendard | 제목, 본문 |
| `--latin-ui` | `font-sans` | Pretendard Variable … | 메뉴, 버튼, 라벨 |

- 글꼴은 `HeadExtras.astro` 에서 Pretendard 하나만 불러옵니다. 글마다 다른 글꼴을 더하지 않습니다.
- 아이콘은 Font Awesome 6 (CDN, `BaseLayout.astro`).

## 레이아웃과 컴포넌트

| 파일 | 하는 일 |
|---|---|
| `src/layouts/BaseLayout.astro` | 모든 페이지의 틀: 머리(SEO, 구조화 데이터, 분석), 헤더, 푸터, 메뉴 스크립트 |
| `src/layouts/ArticleLayout.astro` | 블로그 글과 가이드: 날짜 줄, 제목, 표지, `.prose-content` 본문, 태그, BreadcrumbList |
| `src/layouts/ArchiveLayout.astro` | 본문 없는 옛 목록(`/posts/` 등)만 |
| `src/components/Header.astro` | 메뉴. `lang: ko` 면 한국어, `lang_alt` 가 있으면 언어 전환 |
| `src/components/Footer.astro` | 주소·링크·소셜 (`src/data/site.ts`) |
| `src/components/Booking.astro` | "60분 첫 방문 예약" 블록. 영업시간은 `hours.yml` |
| `src/components/Seo.astro` | title 외 SEO 태그 (규칙은 `src/lib/seo.ts`) |
| `src/components/SiteSchema.astro` | 사이트 공통 JSON-LD (MedicalClinic, Person, SoftwareApplication) |

## 데이터는 한곳에

| 바꾸고 싶은 것 | 고칠 파일 |
|---|---|
| 영업시간 (페이지, 예약 블록, JSON-LD, llms.txt 모두) | `src/data/hours.yml` |
| 서비스 목록 (EN / KO) | `src/data/services.yml`, `src/data/services_ko.yml` |
| R-Lab 프로젝트 | `src/data/projects.yml` |
| 가이드 분류 (/guides/) | `src/data/guide-categories.ts` |
| 옛 주소 → 새 주소 | `src/data/redirects.mjs` |
| 사이트 이름·설명·분석 ID·소셜 링크 | `src/data/site.ts` |

`src/pages/coquitlam-acupuncture.astro` 의 description 에도 영업시간이 글자로 들어 있습니다. 시간이 바뀌면 함께 고칩니다.

## 새 화면 (예: 증상 페이지)

- **글 하나짜리 증상 안내**는 가이드로 씁니다: `src/content/guides/<이름>.md`, front matter 에 `title`, `description`, `permalink: /guides/<이름>/`, `date`, `order`(분류 범위). 화면은 기존 가이드와 같습니다.
- **증상 묶음 목록이나 새 모양의 화면**은 `src/pages/` 에 `.astro` 로 만들고 Tailwind 로 꾸밉니다. `BaseLayout` 에 `page`(url, title, description)를 넘기면 SEO 태그가 자동으로 붙습니다. 페이지 파일 frontmatter 에서 `export const page: PageMeta = {...}` 로 내보내면 sitemap 에도 들어갑니다.
- 새 분류를 `/guides/` 에 보이려면 `src/data/guide-categories.ts` 에 한 줄 더합니다.

## 지켜야 할 것

- **주소를 바꾸지 않습니다.** 바꿔야 하면 `src/data/redirects.mjs` 에 옛 주소를 남깁니다.
- 의료 광고 문구(CCHPBC 광고 지침)는 구조 작업 중에 바꾸지 않습니다. 문구 수정은 따로 합니다.
- 마크다운 글에서 쓸 수 있는 Jekyll 식 태그는 영업시간 두 가지뿐입니다 (`{% include hours-phrase.html format="list" %}`, `{% include hours-table.html %}`).
- SEO 규칙(`src/lib/seo.ts`)이나 마크다운 플러그인(`src/lib/markdown/`)을 바꾸면 `docs/astro-migration/tools/` 로 전후를 비교합니다.
- 환자 정보는 이 저장소에 넣지 않습니다 (공개 저장소).

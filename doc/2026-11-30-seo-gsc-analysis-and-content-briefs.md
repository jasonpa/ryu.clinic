# Ryu Clinic (`https://ryu.clinic/`) SEO 전략 분석 및 콘텐츠 브리프

- **작성일**: 2026-11-30
- **보관 위치**: `doc/2026-11-30-seo-gsc-analysis-and-content-briefs.md`
- **데이터 소스**: Google Search Console (`https://ryu.clinic/`, 최근 90일: 2026-08-29 ~ 2026-11-28), 실제 Google 검색 결과(SERP) 비교, 웹사이트 코드베이스 감사
- **확정된 클리닉 정책 및 라이브 기준 동기화 (2026-11-30 확인)**:
  1. **ICBC 침치료 본인부담금(User Fee)**: **`$0`** (사전승인 12회 추가 본인부담금 없음)
  2. **난임·IVF 침치료**: 현재 **적극 프로모션 대상 아님** → 전용 프로모션 페이지 제작 보류
  3. **공식 대표 전화번호(NAP)**: **`604-469-2000`** 으로 통일
  4. **BC MSP 클레임**: Momentum Therapeutics 합류 이후 **현재 MSP 클레임 미지원** → 보험 페이지에서 MSP 직접청구 안내 제외(미지원 안내만 명확히 표기)
  5. **포트무디 페이지 톤**: `"포트무디에서 7년간"` 등 과거 연수 강조 문구 제외, 코퀴틀람 Glen Dr 접근성(차량 8–10분, 스카이트레인 2–3정거장) 중심으로 간결하게 구성
  6. **최신 `origin/master` 동기화 확인 (PR #3~#10 반영 완료 항목)**:
     - `/icbc-acupuncture-coquitlam/` 허브(`last_modified_at: 2026-11-27`, `$0`, 12회, `FAQPage` JSON-LD) 및 구 ICBC 4개 URL의 Cloudflare 301 리디렉션 이미 라이브 배포 완료
     - `/coquitlam-acupuncture/` 초진 안내(`$140`/60분, 재진 `$120`/45분, `_data/hours.yml` 화 10–6 / 목 11–7 / 토 10–5, Glen Park·인근 노상주차) 이미 개편 완료
     - `sitemap.xml`의 `site.guides` 포함 및 `_layouts/default.html`의 `hreflang`/`lang` 이미 반영 완료
     - *(참고: 최근 90일 GSC 데이터에는 11월 9일·27일 개편 이전의 누적 노출/구 URL 이력이 함께 집계됨)*
  5. **발행 원칙**: 모든 콘텐츠 초안은 자동 발행하지 않고, 사실 확인 · 임상 정확성(CCHPBC/ICBC/BC MSP 기준) · 현지화(영문/국문) · 브랜드 톤 검토 후 수동 발행

---

## 0. 데이터 범위, 현황 요약 및 한계

### 0-1. 확인된 Search Console 데이터 범위
- **사이트 속성**: `https://ryu.clinic/` (URL 접두어 속성, `jiman.ryu@gmail.com` 인증)
  - 참고: 도메인 속성 `sc-domain:ryu.clinic`은 현재 계정에서 소유권 미인증/접근 불가 상태
- **분석 기간**: 최근 3개월 / 92일 (**2026년 8월 29일 ~ 2026년 11월 28일**)
- **색인 및 사이트맵 현황**: 색인 생성됨 **86페이지**, 색인 미생성 **16페이지**(리디렉션 6, 크롤링됨-현재 색인되지 않음 5, 404 Not found 4, 리디렉션 오류 1). 제출 사이트맵 `/sitemap.xml`(성공, 2026-11-28 읽음)

#### 검색 유형별 성과 (최근 90일)
| 검색 유형 | 클릭 | 노출 | 평균 CTR | 평균 위치 | 비고 |
|---|---:|---:|---:|---:|---|
| **웹(Web, 텍스트)** | **248** | **17,358** | **1.43%** (UI: 1.4%) | **15.5** | 핵심 분석 대상 |
| 이미지(Image) | 1 | 151 | 0.7% | 20.3 | 저노출·보조 |
| 뉴스(News) | 0 | 7 | 0% | 14.0 | 통계적 불안정 |
| 동영상(Video) | 0 | 0 | 0% | 0 | 데이터 없음 |

#### 디바이스별 성과 (웹 검색)
| 디바이스 | 클릭 | 클릭 비중 | 노출 | 노출 비중 | CTR | 평균 위치 |
|---|---:|---:|---:|---:|---:|---:|
| **모바일(Mobile)** | 167 | 67.3% | 8,329 | 48.0% | **2.01%** | **9.20** |
| **데스크톱(Desktop)** | 80 | 32.3% | 8,845 | 51.0% | **0.90%** | **21.48** |
| 태블릿(Tablet) | 1 | 0.4% | 184 | 1.1% | 0.54% | 9.00 |

- **관찰**: 데스크톱이 모바일보다 노출이 더 많으나 CTR은 절반 이하(0.90% vs 2.01%), 평균 위치도 크게 밀림(21.48 vs 9.20). 이는 글로벌 정보성 검색(`prolotherapy`, `tingling hands`, `common cold`)의 데스크톱 노출 비중이 높고, 로컬 예약 의도 검색은 모바일 중심으로 발생하기 때문입니다.

#### 주요 국가별 성과 (웹 검색)
| 국가 | 클릭 | 클릭 비중 | 노출 | 노출 비중 | CTR | 평균 위치 | 리드 전환 연관성 |
|---|---:|---:|---:|---:|---:|---:|---|
| **캐나다(Canada)** | **180** | **72.6%** | **9,563** | **55.1%** | **1.88%** | **10.83** | **핵심(BC 로컬 예약)** |
| 미국(United States) | 30 | 12.1% | 3,796 | 21.9% | 0.79% | 19.31 | 비전환(교육 정보성) |
| 호주(Australia) | 6 | 2.4% | 511 | 2.9% | 1.17% | 50.10 | 비전환 |
| 영국(United Kingdom) | 5 | 2.0% | 644 | 3.7% | 0.78% | 29.87 | 비전환 |
| 대한민국(South Korea) | 2 | 0.8% | 107 | 0.6% | 1.87% | 8.91 | 보조(이민/방문자) |

- **검색 노출 형태(Search appearance)**: `Translated results` 4클릭 / 163노출 / CTR 2.45% / 평균 위치 10.28. **리치 결과(FAQ 등) 별도 집계 없음.**

### 0-2. 데이터 한계 및 추가 필요 데이터 (추정 금지 원칙)
1. **익명화 쿼리 비중이 매우 큼**: 전체 웹 검색(248클릭 / 17,358노출) 중 GSC 쿼리 보고서(`Queries.csv`, 811개 쿼리)에 노출된 합계는 **79클릭 / 7,476노출**입니다. 즉 **클릭의 68.1%(169건), 노출의 56.9%(9,882건)가 개인정보 보호 기준에 의해 익명화**되었습니다. (예: `/guides/tingling-hands-arms-acupuncture/`는 전체 3,183노출·47클릭이나, 캐나다 노출은 54회·0클릭에 불과해 대부분 해외 롱테일 익명 쿼리임)
2. **URL 접두어 속성 한계**: `sc-domain:ryu.clinic`이 미인증 상태이므로 `http://` 또는 `www.` 트래픽이 별도로 존재할 경우 본 데이터에 누락됩니다.
3. **Google Business Profile(로컬 팩) / Reserve with Google 노출 혼재**: `acupuncture near me` 조회 시 `https://ryu.clinic/booking/?rwg_token=...&source=cat` URL이 집계되었고, 위치 1.0~2.0인데 CTR이 0%에 가까운 로컬 쿼리가 다수 존재합니다. 이는 일반 오가닉 1위가 아니라 **Google 지도/로컬 팩에 연결된 웹사이트 링크 노출**이 포함되었을 가능성이 높습니다.
4. **저노출 쿼리의 통계적 불안정성**: 노출 50회 미만 쿼리(`does msp cover acupuncture` 15회, `acupuncture headaches vancouver` 31회, `acupuncture family health insurance` 43회, `best acupuncture coquitlam` 15회 등)는 소수 검색으로 평균 위치와 CTR이 크게 흔들리므로 **단일 쿼리 수치보다 클러스터 합산 기준으로 판단**해야 합니다.
5. **전환·리드 데이터 부재**: GA4(`G-TF9TS8YTKR`) 및 JaneApp 예약 전환 퍼널 데이터가 연동되지 않아 클릭→예약 전환율은 추정하지 않습니다.
6. **노이즈/경쟁사/비프로모션 쿼리 분리**:
   - `site:ryu.clinic` (270노출, 0클릭): 내부 점검성 검색으로 기회 분석에서 제외.
   - `려한의원`(226노출, 1클릭, 위치 3.38) 및 `려 한의원`(144노출, 1클릭, 위치 2.94): Google 검색 확인 결과 코퀴틀람 North Rd에 위치한 **경쟁 클리닉(`려 한의원 / Ryo Acupuncture`, `ryoclinic.com`)의 브랜드명**입니다. 자사 국문 브랜드(`류한의원`: 5노출, 2클릭, CTR 40%, 위치 1.0)와 혼동해 CTR 최적화를 시도해서는 안 됩니다.
   - `ivf acupuncture coquitlam`(60)·`fertility acupuncture port coquitlam`(49)·`fertility acupuncture coquitlam`(45) 합산 154노출: 원장님 확인 결과 **현재 적극 프로모션 대상이 아니므로** 전용 프로모션 페이지 제작 대상에서 제외(추후 진료 확대 시 재검토).
   - `prolotherapy` 계열(합산 900+노출, 평균 위치 74~86): 대부분 글로벌·초하위 노출로 우선순위 제외.

---

## 1. Executive Summary

현재 `ryu.clinic`의 검색 트래픽 정체는 콘텐츠 부족보다 **① 구조적 기술 SEO 결함(전 가이드 메타 태그 미반영·사이트맵 누락)**과 **② 핵심 상업 쿼리의 내부 카니발라이제이션(키워드 분산) 및 404 손실**에서 비롯됩니다.

### 선행 기술 SEO 패치 (2026-11-30 `origin/master` 기준 적용 완료)
- **해결 1 — 가이드 메타 태그 무시 버그**: `_layouts/default.html`에서 `page.meta_title` 우선 출력 및 `{% seo title=false %}` 적용, 라이브 29개 `_guides/*.md`에 `description:` 동기화로 `<title>`, `<meta name="description">`, `og:description`, `MedicalWebPage` JSON-LD 정상화.
- **해결 2 — 블로그 Breadcrumb 오류 수정**: `_layouts/post.html`의 깨진 `/posts/` → `/blog/`로 수정.
- *(이미 `origin/master`에서 완료 확인됨: `sitemap.xml`의 `site.guides` 포함, `/icbc-acupuncture-coquitlam/` 신규 구축 및 구 ICBC 4개 페이지 제거·Cloudflare 301 적용, `_layouts/default.html` `lang`/`hreflang`)*

### 가장 큰 기회 Top 5 (클리닉 정책 반영 확정안)

| 순위 | 핵심 기회 | 규모 (GSC 90일 근거) | 예상 효과 | 실행 난이도 |
|---:|---|---|---|---|
| **1** | **`acupuncture coquitlam` 3중 카니발 해소 + `/coquitlam-acupuncture/` 전면 강화** | 클러스터 **1,100+ 노출**(캐나다 99%), 현재 2페이지 경계(10.1~11.2위), CTR 0.83% | **매우 높음** (최고 예약 전환 핵심 지역 쿼리 1페이지 안착) | **중간** (기존 페이지 보강 + 내부 링크/내비게이션 추가) |
| **2** | **ICBC 침치료 허브 복원(`/icbc-acupuncture-coquitlam/`, 본인부담금 `$0` 명시) 및 분산 통합** | ICBC 클러스터 **450+ 노출**(캐나다 98%), 2~3페이지 분산(13.6~33.2위), 404 손실 포함 | **매우 높음** (`$0` 본인부담금 + 12회 사전승인 강력한 전환 소구) | **중간** (허브 페이지 복원·구축 + FAQ 스키마) |
| **3** | **편두통·두통 밴쿠버/코퀴틀람 가이드(`/guides/chronic-headache-migraine-acupuncture/`) 최적화** | 클러스터 **163 노출**(캐나다 95%), 7.8~18.7위, **0클릭** | **높음** (제목·메타·내부링크·CTA 보강으로 빠른 1페이지 돌파) | **낮음** (기존 페이지 수정) |
| **4** | **포트무디·트라이시티 전용 로컬 랜딩(`/port-moody-acupuncture/`) 신규 구축** | `acupuncture port moody`(81)·`port moody acupuncture`(12)·`port coquitlam`(11) = **104 노출**, 0클릭 | **중상** (구 포트무디 7년 운영 자산 + 코퀴틀람 8분 거리 강점 활용) | **중간** (신규 지역 페이지 제작) |
| **5** | **BC MSP & 가족 보험 허브(`/about/insurance-coverage/`) 개편 + 만성 통증 가이드 보강** | 보험 클러스터 **58 노출**(9.9~11.2위, 0클릭) + `pain management acupuncture` **75 노출**(19.7위) | **중상** (연말 보험 한도 소진 수요 직결 + 통증 Pillar 강화) | **낮음** (기존 페이지 개편) |

---

## 2. Opportunity Table

> **표기 안내**: 노출 50회 미만 쿼리는 `[저노출·통계 주의]`를 병기했습니다. 모든 수치는 GSC `https://ryu.clinic/` 최근 90일 웹 검색 실제 데이터입니다.

| 우선순위 | 기회 유형 | 검색 쿼리 | 현재 페이지 | 노출 | 클릭 | CTR | 평균 위치 | 권장 조치 | 예상 효과 |
|---|---|---|---|---:|---:|---:|---:|---|---|
| **P1** | 2페이지 기회 + 카니발 해소 | `acupuncture coquitlam` (+ `coquitlam acupuncture` 99, `acupuncture coquitlam bc` 31) | `/coquitlam-acupuncture/` (558imp, 11.1위) / `/` (260imp, 6.4위) / `/guides/choose-acupuncture-clinic-coquitlam/` (204imp, 14.8위) | 962 | 8 | 0.83% | 10.31 | `/coquitlam-acupuncture/`를 메인 지역 허브로 집중(1,200+단어·CCHPBC 신뢰신호·내비/내부링크 강화), 가이드 페이지는 정보성·비교 의도로 역할 분리 | 1페이지 상위(Top 5) 안착 시 월간 로컬 예약 리드 최다 증가 |
| **P1** | 2페이지 기회 + 공백/통합 | `icbc acupuncture coquitlam` | `/guides/choose-acupuncture-clinic-coquitlam/` (38imp, 19.2위) / `/coquitlam-acupuncture/` (29imp, 13.6위) / `/icbc-acupuncture-coquitlam/` **404** (17imp, 23.5위) | 81 | 0 | 0.00% | 17.32 | 삭제된 `/icbc-acupuncture-coquitlam/`을 정식 상업 허브로 복원(**본인부담금 `$0`**, 12주 내 12회 사전승인, `604-469-2000` 통일), FAQ에서 허브로 링크 집중 | 404 손실 회복 및 ICBC 코퀴틀람 1페이지 진입으로 고가치 환자 유입 |
| **P1** | 2페이지 기회 + 통합 | `icbc acupuncture` (+ `acupuncture vancouver icbc` 58, `icbc acupuncture vancouver` 75) | `/guides/icbc-acupuncture-faq/` (108imp, 19.7위) / `/icbc-acupuncture-coquitlam/` **404** (86imp, 33.2위) | 197 | 1 | 0.51% | 26.02 | FAQ 페이지 정확한 ICBC 규정(12주 내 12회 사전승인, `$0` 본인부담금)·`FAQPage` 스키마·클릭 가능 예약 CTA 보강 및 신규 허브와 연결 | ICBC 클러스터 전체(450+ 노출) 순위 10~15계단 상승 및 CTR 개선 |
| **P2** | 2페이지 기회 + 저CTR | `acupuncture treatment migraines vancouver` (+ `acupuncture for migraines vancouver` 45) | `/guides/chronic-headache-migraine-acupuncture/` | 87 | 0 | 0.00% | 12.83 | 제목·메타에 `Acupuncture`·`Migraines`·`Coquitlam & Greater Vancouver` 전면 배치, 임상 근거·타임라인·FAQ 스키마·내부 링크(1→6+개) 보강 | 빠른 1페이지 진입(Top 7) 및 두통·편두통 상담 리드 확보 |
| **P2** | 저CTR 기회 (1페이지) | `acupuncture headaches vancouver` `[저노출·통계 주의]` | `/guides/chronic-headache-migraine-acupuncture/` | 31 | 0 | 0.00% | 7.81 | 위와 동일 페이지 `<title>`·`<meta description>` 전면 재작성 | 동일 노출 대비 CTR 0% → 3~5%대 전환 |
| **P2** | 저CTR + 콘텐츠 공백 | `acupuncture port moody` (+ `port moody acupuncture` 12 `[저노출]`, `acupuncture port coquitlam` 11 `[저노출]`) | `/` (홈페이지 단일 노출) | 81 | 0 | 0.00% | 7.63 | 신규 지역 랜딩 `/port-moody-acupuncture/` 제작(구 포트무디 7년 진료 이력 + 코퀴틀람 센터 8분 거리/무료주차 안내) + 홈페이지 메타 보완 | 포트무디·트라이시티 검색 의도 직접 충족 및 0% CTR 탈피 |
| **P2** | 저CTR 기회 (1페이지) | `acupuncture near me` | `/` (266imp, 4clk, 1.5%, 1.9위) / `/coquitlam-acupuncture/` (33imp, 0clk, 5.5위) | 286 | 6 | 2.10% | 2.22 | 홈페이지 `<title>`·`<meta description>`에 지역(Coquitlam/Tri-Cities)·ICBC `$0` Direct Billing·CCHPBC 신뢰요소 압축(155자 이내) + GBP 동기화 | 로컬 팩·오가닉 클릭률 2.1% → 4%+ 개선 |
| **P3** | 2페이지 기회 + 저CTR | `acupuncture family health insurance` `[저노출·통계 주의]` & `does msp cover acupuncture` `[저노출·통계 주의]` | `/guides/family-plan-benefits-acupuncture/` (43imp, 11.2위) / `/about/insurance-coverage/` (15imp, 9.9위) | 43 / 15 | 0 | 0.00% | 11.19 / 9.93 | `/about/insurance-coverage/`에 H1/H2 복원, 최신 BC MSP Supplementary Benefits(`$23`×연10회)·Canada Life·ICBC `$0` 반영 및 오타 수정; 가족 보험 가이드 386→900+단어 확장 | 연말(11~12월) 보험 한도 소진 검색 수요의 예약 전환율 극대화 |
| **P3** | 2페이지 기회 | `pain management acupuncture` | `/guides/chronic-pain-natural-relief/` | 75 | 0 | 0.00% | 19.67 | 제목·메타 최적화, 부위별(허리·목·어깨·좌골신경통) 내부 링크 허브화 및 치료 타임라인·비용/보험·CTA 보강 | 2페이지 하단(19.7위) → 1페이지 진입 기반 마련 |
| **P4** | 2페이지 기회 | `whiplash treatment vancouver` `[저노출·통계 주의]` | `/guides/whiplash-neck-pain-headache/` (26imp, 20.7위) | 35 | 0 | 0.00% | 21.91 | ICBC 허브와 양방향 내부 링크, 경추 염좌 증상·초기 12주 치료 프로토콜·적색신호(red flag) 강화 | ICBC 교통사고 보조 유입 및 권위 강화 |
| **P4** | 저CTR 기회 (1페이지) | `acupuncture for numbness in hands` `[저노출·통계 주의]` | `/guides/tingling-hands-arms-acupuncture/` | 40 | 0 | 0.00% | 7.55 | 제목·메타에 `Numbness` 키워드 명시(현재 `Tingling`만 존재), 손목터널/경추신경병증 근거 보강 *(캐나다 노출 54회로 수익 기여는 제한적)* | 교육 트래픽 CTR 개선 및 캐나다 내 신경병증 환자 일부 전환 |
| **보류** | 콘텐츠 공백 (비프로모션) | `ivf acupuncture coquitlam` (+ `fertility acupuncture port coquitlam` 49, `fertility acupuncture coquitlam` 45) | `/` | 60 (합 154) | 0 | 0.00% | 1.00 | **적극 프로모션 대상 제외 (원장님 확정)** — 신규 프로모션 페이지 제작 보류, 기존 여성건강 안내 수준 유지 | 핵심 주력 영역(통증·ICBC·로컬)에 리소스 집중 |

---

## 3. 각 기회별 상세 분석

### 기회 1. [2페이지 기회 + 카니발 해소] `acupuncture coquitlam` 클러스터
- **근거(GSC 지표)**: `acupuncture coquitlam`(962노출, 8클릭, 0.83%, 10.31위 — `/coquitlam-acupuncture/` 558노출 11.1위 / `/` 260노출 6.4위 / `/guides/choose-acupuncture-clinic-coquitlam/` 204노출 14.8위), `coquitlam acupuncture`(99노출, 1클릭, 10.10위), `acupuncture coquitlam bc`(31노출, 0클릭, 11.19위).
- **현재 상태와 문제**: 3개 URL이 키워드를 분산. `/coquitlam-acupuncture/`는 462단어에 본문 내부 링크가 2개뿐이며 헤더/푸터에 링크가 없음. CCHPBC 등록·진료시간·수가·질환별 세부 링크 누락.
- **Google 상위 결과와의 차이 (SERP 관찰)**: `Coquitlam Integrated Health`(Glen Dr), `painPRO`(Glen Dr), `Inspine Therapy`, `Indigo Wellness`, `Optimal Health Collective`, `Gloria Acupuncture`는 CCHPBC 등록 자격, 질환별 상세 안내, 초진 절차·비용/직접청구, 무료주차·스카이트레인 접근성, 다학제 협진을 한 페이지에 완비.
- **검색 의도**: 상업적·로컬 예약 의도.
- **권장 메타 & 구조 (`/coquitlam-acupuncture/`)**:
  - **Title** (58자): `Acupuncture in Coquitlam | ICBC & Direct Billing | Ryu Clinic`
  - **Meta Description** (155자): `CCHPBC-registered acupuncture & herbal medicine on Glen Dr, Coquitlam. $0 user fee ICBC direct billing, pain relief & sports care. Free parking. Book online.`
  - **H1**: `Acupuncture & Herbal Medicine in Coquitlam, BC`
  - **H2 구조**: `Evidence-Informed Acupuncture Near Coquitlam Centre (Glen Dr)` → `Conditions & Concerns We Commonly Support` → `What Happens at Your First 60-Minute Visit` → `Meet Jiman Ryu, R.Ac., R.TCM.P. (CCHPBC Registered)` → `ICBC ($0 User Fee), Extended Health & Transparent Fees` → `Location, Free Underground Parking & SkyTrain Access` → `Frequently Asked Questions About Acupuncture in Coquitlam`
- **내부 링크 전략**: 헤더/푸터·홈페이지·모든 주요 가이드에서 `/coquitlam-acupuncture/`로 10개+ 인바운드 연결; 본문에서 `/icbc-acupuncture-coquitlam/`, 편두통/만성통증 가이드, `/about/insurance-coverage/`, `/about/service-hours-fees/`, `/booking/`으로 연결. `/guides/choose-acupuncture-clinic-coquitlam/`은 순수 비교 체크리스트로 역할 분리.

---

### 기회 2. [2페이지 기회 + 공백/통합] ICBC Acupuncture 클러스터
- **근거(GSC 지표)**: `icbc acupuncture`(197노출, 1클릭, 26.02위), `icbc acupuncture coquitlam`(81노출, 0클릭, 17.32위), `icbc acupuncture vancouver`(75노출, 0클릭, 29.67위), `acupuncture vancouver icbc`(58노출, 0클릭, 17.22위), 404 상태인 `/icbc-acupuncture-coquitlam/`에 224노출 분산, 레거시 `-copy` URL 183노출(이번 기술 패치로 `noindex`·`canonical` 처리 완료).
- **현재 상태와 문제**: `/icbc-acupuncture-coquitlam/` 404 상태; `/guides/icbc-acupuncture-faq/`에 `FAQPage` 스키마 누락, 클릭 불가 예약 텍스트, `"Vancouver location"` 오기, `"12-25 sessions"` 부정확 표현(침치료 초기 사전승인은 12주 내 **12회**), 본인부담금 `$0` 장점 미표기.
- **Google 상위 결과와의 차이 (SERP 관찰)**: `PainPRO`, `Capria Care`, `Inspine Therapy`, `Motion Pro Health`, `Coast Therapy`, `icbc.com`은 12주 내 12회 사전승인, 의사 의뢰서 불필요, 준비물 4종(Claim #, 사고일, DOB, PHN), 직접청구 및 User Fee 유무, 다학제 협진, 즉시 예약 버튼을 상단에 배치.
- **권장 메타 & 구조 (`/icbc-acupuncture-coquitlam/`)**:
  - **Title** (58자): `ICBC Acupuncture in Coquitlam | $0 User Fee | Ryu Clinic`
  - **Meta Description** (156자): `Injured in a car accident? Get 12 pre-approved ICBC acupuncture sessions within 12 weeks—no referral & $0 user fee. Direct billing on Glen Dr. Book online.`
  - **H1**: `ICBC Acupuncture in Coquitlam — Direct Billing with $0 User Fee`
  - **H2 구조**: 아래 Content Brief #1 참조.

---

### 기회 3. [2페이지 + 저CTR 결합 기회] 편두통·두통 클러스터 (`/guides/chronic-headache-migraine-acupuncture/`)
- **근거(GSC 지표)**: `acupuncture treatment migraines vancouver`(87노출, 0클릭, 12.83위), `acupuncture for migraines vancouver`(45노출, 0클릭, 18.71위 `[저노출]`), `acupuncture headaches vancouver`(31노출, 0클릭, 7.81위 `[저노출]`).
- **현재 상태와 문제**: 1,475단어의 좋은 본문이 있으나 기존 `<title>`에 `Acupuncture`와 지역 키워드가 빠졌고 본문 내부 링크가 1개뿐이며, `"Coquitlam and Vancouver"` 위치 혼동 표현과 `FAQPage` 스키마 부재가 존재.
- **저CTR 개선용 제목·메타 후보 3종**:
  - **Title 후보**:
    1. `Acupuncture for Migraines & Headaches | Coquitlam & Greater Vancouver`
    2. `Migraine & Headache Acupuncture Near Vancouver | Ryu Clinic Coquitlam`
    3. `Acupuncture for Chronic Headaches & Migraines | CCHPBC R.Ac.`
  - **Meta Description 후보**:
    1. `Looking for acupuncture for migraines or tension headaches near Vancouver? Learn how CCHPBC-registered care in Coquitlam targets triggers, neck tension & relief.`
    2. `Explore evidence-informed acupuncture for migraines, tension & cervicogenic headaches. Clear treatment timelines, red-flag safety & direct billing in Coquitlam.`
    3. `Complement your migraine care with acupuncture at Ryu Clinic (Coquitlam, serving Greater Vancouver). Understand headache types, realistic sessions & insurance.`

---

### 기회 4. [저CTR 기회 — 1페이지 주요 쿼리] 제목·메타·스니펫 개선 후보 3종

#### 4-A. `acupuncture near me` (286노출, 6클릭, 2.10% CTR, 2.22위) — `/`
- **Title 후보**:
  1. `Ryu Clinic | Acupuncture & Herbal Medicine in Coquitlam, BC`
  2. `Ryu Clinic Coquitlam | Registered Acupuncture, Herbs & ICBC`
  3. `Acupuncture & TCM in Coquitlam | Direct Billing | Ryu Clinic`
- **Meta Description 후보**:
  1. `CCHPBC-registered acupuncture & custom herbal medicine in Coquitlam (near Port Moody). 13+ years experience, $0 user fee ICBC & EHC direct billing. Book online.`
  2. `Evidence-informed acupuncture and herbal medicine at 3056 Glen Dr, Coquitlam. Direct billing for ICBC ($0 user fee) & extended health, free parking. Call 604-469-2000.`
  3. `Trusted acupuncture clinic in Coquitlam serving the Tri-Cities & Greater Vancouver. Personalized pain, ICBC recovery & internal health care. Book online today.`

#### 4-B. `acupuncture for numbness in hands` `[저노출·통계 주의]` (40노출, 0클릭, 7.55위) — `/guides/tingling-hands-arms-acupuncture/`
- **Title 후보**:
  1. `Acupuncture for Hand Numbness & Tingling | Causes & Care`
  2. `Hand Numbness & Tingling: Can Acupuncture Help? | Ryu Clinic`
  3. `Acupuncture for Numbness & Tingling in Hands | Coquitlam BC`
- **Meta Description 후보**:
  1. `Experiencing numbness or tingling in your hands? Learn common causes (carpal tunnel, neck nerve irritation), red flags & how acupuncture may support relief.`
  2. `Understand when hand numbness needs medical evaluation and how evidence-informed acupuncture can complement care for nerve irritation. Coquitlam, BC clinic.`
  3. `Pins and needles or hand numbness? Explore causes, research on carpal tunnel & neuropathy, self-care tips & when to consult a registered acupuncturist.`

#### 4-C. `does msp cover acupuncture` `[저노출·통계 주의]` (15노출, 0클릭, 9.93위) — `/about/insurance-coverage/`
- **Title 후보**:
  1. `Does BC MSP Cover Acupuncture? Insurance & Direct Billing`
  2. `Acupuncture Insurance Coverage in BC: MSP, ICBC & EHC`
  3. `BC MSP, ICBC & Extended Health Acupuncture Billing | Ryu Clinic`
- **Meta Description 후보**:
  1. `Yes—BC MSP Supplementary Benefits covers $23/visit (up to 10 combined visits/year) for eligible residents. See $0 user fee ICBC & direct billing at Ryu Clinic.`
  2. `Check if BC MSP, ICBC ($0 user fee), or your extended health plan covers acupuncture in Coquitlam. Direct billing for Pacific Blue Cross, Canada Life & Sun Life.`
  3. `Clear guide to BC acupuncture coverage: MSP Supplementary Benefits ($23/visit), ICBC direct billing & TELUS eClaims insurers at Ryu Clinic in Coquitlam.`

---

### 기회 5. [콘텐츠 공백 기회] 신규 제작 vs 기존 개선
1. **포트무디·트라이시티 클러스터 (`acupuncture port moody` 81, `port moody acupuncture` 12, `acupuncture port coquitlam` 11)** → **신규 페이지 `/port-moody-acupuncture/` 제작 권장**. (과거 7년 포트무디 진료 이력 + 현 코퀴틀람 Glen Dr 8분 거리/스카이트레인 2정거장/무료주차 강점 활용, 허위 포트무디 주소 금지)
2. **BC 보험·가족 플랜·MSP 클러스터 (`acupuncture family health insurance` 43, `does msp cover acupuncture` 15)** → **기존 `/about/insurance-coverage/` 전면 개편 + `/guides/family-plan-benefits-acupuncture/` 확장**. (`premium assistance` → `MSP Supplementary Benefits`, `Great West Life` → `Canada Life`, 오타 수정, H1/H2 신설, ICBC `$0` 섹션 추가)
3. **만성 통증 관리 클러스터 (`pain management acupuncture` 75, 19.67위)** → **기존 `/guides/chronic-pain-natural-relief/` 개선 및 통증 허브화**.
4. **난임·IVF 클러스터 (154노출)** → **보류(비프로모션 확정)**.

---

## 4. Content Brief (실제 제작용 브리프 3종)

> **공통 검토 게이트**: 초안 작성 후 자동 발행 금지. 원장님의 사실 확인 · 임상 정확성(CCHPBC/ICBC/BC MSP) · 영문/국문 현지화 · 브랜드 톤 검수를 완료한 뒤 발행합니다. 대표 번호는 **`604-469-2000`** 으로 통일합니다.

---

### Content Brief #1 (P1): `/icbc-acupuncture-coquitlam/` — ICBC 침치료 코퀴틀람 공식 허브

- **URL**: `https://ryu.clinic/icbc-acupuncture-coquitlam/` *(기존 404 이력 224노출 복원)*
- **타깃 쿼리**: `icbc acupuncture coquitlam`(81), `icbc acupuncture`(197), `acupuncture vancouver icbc`(58), `icbc acupuncture vancouver`(75), `icbc acupuncture treatment`(17), `icbc covers acupuncture`(10)
- **목표 검색 의도**: 교통사고 후 ICBC 커버리지·절차·비용 확인 및 코퀴틀람 직접청구 클리닉 즉시 예약
- **목표 독자**: 최근 12주 내 교통사고를 겪은 코퀴틀람·포트무디·포트코퀴틀람·광역 밴쿠버 환자(영문/한인)
- **핵심 메시지**: *"사고 후 12주 이내, 의사 소견서 없이 ICBC 사전승인 침치료 12회를 본인부담금 `$0`(직접청구)으로 코퀴틀람 Glen Dr(Momentum Therapeutics)에서 바로 시작할 수 있습니다."*
- **권장 메타 & 헤딩**:
  - Title: `ICBC Acupuncture in Coquitlam | $0 User Fee | Ryu Clinic`
  - Meta: `Injured in a car accident? Get 12 pre-approved ICBC acupuncture sessions within 12 weeks—no referral & $0 user fee. Direct billing on Glen Dr. Book online.`
  - H1: `ICBC Acupuncture in Coquitlam — Direct Billing with $0 User Fee`
- **문단 구조 (1,200~1,500단어)**:
  1. **Hero & Quick-Facts 카드**: 12 pre-approved sessions / Within 12 weeks / No doctor's referral / **`$0` user fee** with ICBC direct billing / Free underground parking (`Unit #500 – 3056 Glen Dr`) / Call `604-469-2000` + JaneApp 즉시 예약 CTA.
  2. **H2: How ICBC Enhanced Care Acupuncture Coverage Works**: 사고 후 12주 초기 접근(Early Access) 12회 사전승인, 본인부담금 `$0` 직접청구 안내, 12주 경과 후 추가 연장(Treatment Extension) 요청 절차.
  3. **H2: 4 Things to Prepare Before Your First ICBC Visit**: ① ICBC Claim Number, ② Date of Accident, ③ Date of Birth & Photo ID, ④ BC Personal Health Number(PHN) (+ 기존 진료/영상 기록).
  4. **H2: Common Car Accident Symptoms We Support**: 편타성 손상(Whiplash)·목/어깨 강직, 요통, 사고 후 두통·수면·자율신경 긴장, 지연성 통증. *(일반 교육 정보 구분 + 두부 외상·신경학적 결손 등 적색신호는 ER/GP 우선 진료 명시)*
  5. **H2: Coordinated Recovery Inside Momentum Therapeutics**: 물리치료·RMT·카이로프랙틱 병행 협진 장점, 60분 초진 평가, Jiman Ryu, R.Ac., R.TCM.P.(CCHPBC 등록, 13년+ 임상) 소개.
  6. **H2: Step-by-Step: From Claim Number to Your First Treatment**: 3단계 타임라인.
  7. **H2: 코퀴틀람 ICBC 교통사고 침치료 안내 (한국어 요약)**: 의사 소견서 불필요, 12주 내 12회 사전승인, **본인부담금 `$0` 직접청구**, Glen Dr 무료 지하주차, 예약 문의 `604-469-2000`.
  8. **H2: ICBC Acupuncture Frequently Asked Questions** (6~8개 Q&A + **`FAQPage` JSON-LD**).
- **CTA & 내부 링크**: JaneApp 예약 버튼 + `604-469-2000` + WhatsApp; Outbound → `/guides/icbc-acupuncture-faq/`, `/guides/whiplash-neck-pain-headache/`, `/guides/delayed-pain-after-car-accident/`, `/guides/combining-therapies-icbc-recovery/`, `/coquitlam-acupuncture/`, `/about/insurance-coverage/`, `/booking/`.
- **금지 사항**: 완치 보장 표현, `"12-25 sessions"` 부정확 횟수, `"Vancouver location"` 오기, 타 번호(`604-475-5328`) 혼용 금지.

---

### Content Brief #2 (P1): `/coquitlam-acupuncture/` — 코퀴틀람 로컬 서비스 페이지 전면 보강

- **URL**: `https://ryu.clinic/coquitlam-acupuncture/` *(기존 462단어 → 1,200~1,400단어 확장)*
- **타깃 쿼리**: `acupuncture coquitlam`(962), `coquitlam acupuncture`(99), `acupuncture coquitlam bc`(31), `acupuncture in coquitlam`(18), `acupuncture clinic coquitlam`(26), `best acupuncture coquitlam`(15)
- **목표 검색 의도**: 코퀴틀람 등록 침구 클리닉 탐색 → 자격·전문분야·보험/수가·접근성 확인 후 예약
- **문단 구조**:
  1. **Hero**: H1(`Acupuncture & Herbal Medicine in Coquitlam, BC`) + 신뢰 배지(CCHPBC Registered · 13+ Years · `$0` User Fee ICBC · EHC Direct Billing · Free Parking) + `Book Online` CTA.
  2. **H2: Evidence-Informed Acupuncture Near Coquitlam Centre (Glen Dr)**: `Unit #500 – 3056 Glen Dr`, Lafarge Lake-Douglas SkyTrain 도보권, 무료 지하주차, 진료시간(화~토 10:00–18:00), 대표번호 `604-469-2000`.
  3. **H2: Conditions & Concerns We Commonly Support**: 5개 영역(만성 통증, ICBC 교통사고, 편두통/두통, 스트레스/수면/소화, 스포츠 회복) + 각 가이드 내부 링크.
  4. **H2: What Happens at Your First 60-Minute Visit**: 초진 평가·설명·맞춤 시술·현실적 회복 계획.
  5. **H2: Meet Jiman Ryu, R.Ac., R.TCM.P.**: CCHPBC 등록 자격, 13년+ 임상·2,500+ 환자 경험, 한국어 안내 블록(`코퀴틀람 류한의원`).
  6. **H2: ICBC ($0 User Fee), Extended Health & Transparent Fees**: ICBC·BC MSP Supplementary Benefits(`$23`/회)·TELUS eClaims 직접청구 요약 + 보험/수가 페이지 링크.
  7. **H2: Frequently Asked Questions About Acupuncture in Coquitlam** (`FAQPage` JSON-LD 6개 문항).
- **내부 링크**: 헤더·푸터·홈페이지 및 주요 가이드에서 10개+ 인바운드 확보.
- **금지 사항**: 홈페이지(`/`) 문장 복붙, 치료 효과 과장, 비프로모션(난임/IVF) 과도한 강조 금지.

---

### Content Brief #3 (P2): `/port-moody-acupuncture/` — 포트무디·트라이시티 신규 로컬 랜딩 페이지

- **URL**: `https://ryu.clinic/port-moody-acupuncture/` *(신규 생성)*
- **타깃 쿼리**: `acupuncture port moody`(81), `port moody acupuncture`(12), `acupuncture port coquitlam`(11)
- **목표 검색 의도**: 포트무디 인근 등록 침구 클리닉(구 포트무디 지점 기존 환자 포함) 탐색 및 이동 편의성·보험 확인 후 예약
- **핵심 메시지**: *"포트무디에서 7년간 진료해 온 류한의원이 이제 포트무디에서 차로 8분 거리인 코퀴틀람 Glen Dr(무료 지하주차, 스카이트레인 2정거장)에서 동일한 정밀 침치료와 `$0` 본인부담금 ICBC·보험 직접청구를 제공합니다."*
- **문단 구조 (850~1,100단어)**:
  1. **Hero**: H1(`Acupuncture & Herbal Medicine Serving Port Moody & the Tri-Cities`) + 7년 포트무디 이력 및 8분 접근성 + 예약 CTA(`604-469-2000` / JaneApp).
  2. **H2: From Port Moody to Glen Drive — Easy Access for Tri-Cities Patients**: Newport Village / Suter Brook에서 Guildford Way·Barnet Hwy 7~10분, Inlet Centre/Moody Centre역에서 Millennium Line 2~3정거장, 무료 지하주차.
  3. **H2: Focused Care for Pain, ICBC Recovery & Active Tri-Cities Living**: 직장인 목·어깨 통증, 러너/하이커 회복, ICBC 교통사고(`$0` 본인부담금), 스트레스·수면·두통 + 세부 가이드 링크.
  4. **H2: Direct Billing for ICBC, Extended Health & BC MSP**: 주요 보험사 및 `$0` ICBC 직접청구.
  5. **H2: Frequently Asked Questions for Port Moody Patients** (`FAQPage` JSON-LD).
- **금지 사항**: 포트무디에 현재 지점이 있는 것처럼 오인시키는 허위 주소 표기 금지; `/coquitlam-acupuncture/` 문구 복붙 금지.

---

## 5. 이번 주 실행 목록 (상위 5개 작업)

| 순위 | 작업 내용 | 상태 | 담당자 | 예상 소요 시간 | 완료 기준 (DoD) | 성과 측정 방식 |
|---:|---|---|---|---|---|---|
| **1** | **기술 SEO 기반 패치**: `_layouts/default.html` `meta_title`/`noindex`/`lang="en"` 수정, 31개 `_guides/*.md` `description` 동기화, `sitemap.xml`에 `site.guides` 31개 추가, `-copy` 포스트 `noindex`/`canonical`/`sitemap: false`, `_layouts/post.html` Breadcrumb `/blog/` 수정 | **완료 (2026-11-30)** | 개발자 | 2시간 | `bundle exec jekyll build` 통과, `_site/sitemap.xml`에 31개 가이드 포함, 가이드 `<title>`/`<meta description>` 정상 출력 확인 후 GSC 사이트맵 재제출 | GSC 사이트맵 발견 페이지 수(57→87+), 가이드 평균 CTR 변화 |
| **2** | **`/icbc-acupuncture-coquitlam/` 허브 복원·제작 + `/guides/icbc-acupuncture-faq/` 수정** (`$0` 본인부담금·12주 내 12회 사전승인·`604-469-2000` 통일·`FAQPage` 스키마·`"Vancouver location"` 오기 제거) | 대기 | 콘텐츠 + 원장님(검수) + 개발자 | 4~5시간 | ICBC 허브 검수 후 라이브(404 해소), Rich Results Test 통과, 모든 ICBC 가이드 6편에서 허브로 링크 연결, `-copy` canonical을 신규 허브로 업데이트 | GSC `/icbc-acupuncture-coquitlam/` 색인 생성, 404 해소, ICBC 클러스터 순위·클릭 추이 |
| **3** | **`/coquitlam-acupuncture/` 전면 보강 및 카니발 해소** (내비게이션/푸터·주요 가이드 내부 링크 10+개 확보 + `choose-acupuncture-clinic-coquitlam` 역할 분리) | 대기 | 콘텐츠 + 원장님(검수) + 개발자 | 3~4시간 | 1,200+단어, CCHPBC·`$0` ICBC·무료주차·`604-469-2000`·증상별 링크 완비, 헤더/푸터/홈페이지 내부 링크 연결 | `acupuncture coquitlam` 랜딩 집중도 및 평균 위치(11.1위→Top 8) |
| **4** | **빠른 CTR 개선 묶음 배포**: ① `/guides/chronic-headache-migraine-acupuncture/` 제목·메타·FAQ 스키마·내부링크 6개 추가, ② `/` 홈페이지 메타 155자 최적화, ③ `/about/insurance-coverage/` H1/H2 복원·BC MSP Supplementary Benefits/Canada Life/ICBC `$0` 반영·오타 수정 | 대기 | 콘텐츠 + 원장님(검수) | 2~3시간 | 3개 페이지 `<title>` ≤60자 / `<meta desc>` ≤158자, 오타 0건, 대표번호 `604-469-2000` 통일, 클릭 가능 CTA 작동 | 편두통 클러스터(163노출)·`acupuncture near me`(286노출)·`does msp cover acupuncture` CTR 상승 |
| **5** | **신규 지역 페이지 `/port-moody-acupuncture/` 제작 + GA4 JaneApp 예약 클릭 추적 설정** | 대기 | 콘텐츠 + 원장님(검수) + 개발자 | 3~4시간 | `/port-moody-acupuncture/` 검수 후 발행 및 GSC URL 검사·색인 요청 완료; JaneApp 클릭 이벤트 GA4 수집 확인 | 포트무디 클러스터(104노출) 랜딩 전환 및 클릭 발생, 예약 클릭 전환 데이터 확보 |

### 2주 후 Search Console에서 확인할 핵심 지표
1. **색인 & 기술 지표**: `/sitemap.xml` 제출 후 31개 `/guides/*` 및 신규 `/icbc-acupuncture-coquitlam/`, `/port-moody-acupuncture/` 색인 확인; `Not found (404)` 4건 감소 및 `-copy` URL 노출 감소 확인.
2. **카니발 해소 & 2페이지 돌파 (14일 전후 비교)**:
   - `acupuncture coquitlam`: `/coquitlam-acupuncture/` 평균 위치 **11.1위 → 8위 이내** 진입 여부 및 분산 감소 확인.
   - `icbc acupuncture coquitlam` / `icbc acupuncture`: `/icbc-acupuncture-coquitlam/` 주 랜딩 전환 및 20~33위권 반등 확인.
   - `acupuncture treatment migraines vancouver`: **12.8위 → 10위 이내(1페이지)** 진입 여부.
3. **저CTR 개선 확인 (캐나다 필터)**: `acupuncture headaches vancouver`, `acupuncture near me`, `acupuncture port moody`, `does msp cover acupuncture`의 초기 스니펫 반영 및 CTR 추이 확인 *(통계적 유의성은 4~8주 누적 데이터로 최종 평가)*.

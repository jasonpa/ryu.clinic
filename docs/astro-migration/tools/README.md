# 비교 도구

Jekyll 시절 빌드와 Astro 빌드를 페이지별로 비교할 때 썼다. 다음에 큰 구조 변경을 할 때도 같은 방식으로 쓸 수 있다.

```bash
# 1) 기준선: 비교하고 싶은 커밋의 빌드 결과 (예: Jekyll 마지막 커밋 dbfbbab 을 github-pages gem 으로 빌드한 _site,
#    또는 Astro 시절 커밋을 npm run build 한 dist) 를 BASE_DIR 에 둔다
# 2) 지금 빌드
npm run build
# 3) 비교 (Python 3 + beautifulsoup4 + lxml)
python3 -I docs/astro-migration/tools/extract.py BASE_DIR /tmp/base.json
python3 -I docs/astro-migration/tools/extract.py dist /tmp/new.json
python3 -I docs/astro-migration/tools/compare.py /tmp/base.json /tmp/new.json --verbose
python3 -I docs/astro-migration/tools/domdiff.py BASE_DIR dist 10
```

- `extract.py`: HTML 마다 title, meta, canonical·hreflang 링크, JSON-LD(파싱), h1, 본문 글자·링크·이미지, 제목 id, refresh 를 뽑는다.
- `compare.py`: 두 결과를 비교해서 다른 항목을 보여 준다.
- `domdiff.py`: `<body>` 안 요소의 태그·class·style·주요 속성 순서를 비교한다.

# AGENTS.md

ryu.clinic 웹사이트 저장소의 에이전트 진입점입니다. 공개 저장소이므로 내부 문서, 환자 정보, 비밀 값은 올리지 않습니다 (A-015).

1. [STATUS.md](STATUS.md): 지금 단계와 다음 할 일
2. [DECISIONS.md](DECISIONS.md): 사이트 전체 결정 (Astro 이전 결정은 `docs/astro-migration/DECISIONS.md`)
3. [DESIGN.md](DESIGN.md): 디자인·새 화면 규칙
4. [README.md](README.md): 구조와 명령

## 작업 이어받기

- 시작: `git pull --no-rebase --ff-only`(새 클론이면 생략) → STATUS.md, DECISIONS.md 읽기 → 열린 PR 확인. 이어받는 작업이 PR에 있으면 그 브랜치에서 이어갑니다.
- 끝: STATUS.md의 "지금"·"다음"과 날짜를 고쳐 작업 커밋에 함께 넣고, 브랜치에 push해 초안 PR을 엽니다(`master`에 올리면 배포됩니다). push하지 않은 일은 다음 에이전트가 모릅니다.
- 열린 PR이 둘 이상이면 STATUS.md는 한 PR에서만 고치고, 나머지는 PR 본문에 다음 할 일을 적습니다.
- 새 결정(채팅에서 정한 것 포함)은 DECISIONS.md 끝에 한 줄로 덧붙입니다. 채팅 기억은 다른 도구가 볼 수 없습니다.
- 위임할 때는 하위 에이전트에게 이 파일과 STATUS.md를 먼저 읽으라고 씁니다. STATUS.md는 지휘한 쪽만 고칩니다.

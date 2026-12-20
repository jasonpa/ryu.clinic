# AGENTS.md

ryu.clinic 웹사이트 저장소의 에이전트 진입점입니다. 공개 저장소이므로 내부 문서, 환자 정보, 비밀 값은 올리지 않습니다 (A-015).

1. [STATUS.md](STATUS.md): 지금 단계와 다음 할 일
2. [DECISIONS.md](DECISIONS.md): 사이트 전체 결정 (Astro 이전 결정은 `docs/astro-migration/DECISIONS.md`)
3. [DESIGN.md](DESIGN.md): 디자인·새 화면 규칙
4. [README.md](README.md): 구조와 명령

여러 프로젝트에 공통인 규칙과 에이전트 공용 스킬은 Jiman의 비공개 저장소 `agentos`(Mac에서는 `~/workspace/agentos`)의 `AGENTS.md`와 `skills/README.md`에 있습니다. 이 저장소에 관한 것은 이 파일과 위 문서가 우선합니다.

코드나 문서를 바꾼 세션을 끝낼 때는 `session-log` 스킬로 기록합니다:
`~/workspace/agentos/skills/session-log/scripts/session-log.sh -a <에이전트> --done "..." --next "..." [--decision "..."]`
agentos가 없는 클라우드 세션은 STATUS.md와 DECISIONS.md를 직접 고칩니다.

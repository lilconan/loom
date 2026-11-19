# Claude Skills — Context

Claude Code 스킬 모음. **범용(스택 무관) 스펙 저작**을 표준화한다 — "문서를 쓰는 친구"이며 **코드는 만들지 않는다**. 산출물은 `<context-dir>/` 의 `.md` 스펙뿐이다.

이 플러그인이 범용 스펙 저작의 단일 소유처다(스택 무관 — 구 `dev-flutter:spec-*`·`build-spec` 은 폐지). 축마다 분리된 5개 에이전트를 쓴다(ia 는 조건부 runtime 겸임, policy 와 api 는 한 워커로 통합, job 은 비동기 작업 전담) — 축 하나만 호출해도 다른 축 지침이 로드되지 않아 호출당 토큰을 아낀다. 범용 스펙 저작은 항상 이 플러그인(`context:`)의 워커로 수행한다.

명명·참조·판정 규약은 `.claude/rules/`(`architecture`·`naming`·`references`)가 단일 소스이며, 5개 축별 저작 에이전트·`context-consistency-qa`·`build-context`(C2.5/C4 판정은 `architecture.md`)가 포인터로 참조한다.

## 스킬 목록

| 스킬 | 트리거 | 설명 |
|---|---|---|
| build-context | "요청사항 분석해줘", "스펙 만들어줘", "build spec", "고객사 요청 분석", "이 화면에 … 추가", "단일 화면 스펙", "스펙 갱신" | 스펙 저작 오케스트레이터. 입력을 문맥으로 두 모드 자동 분기: **bootstrap** = 요청 문서(PDF/이미지/md)·기존 앱 코드 → `<context-dir>/` 의 `backend/`(db·policy·api{app/admin/common}+composite·job)·`frontend/<target>/`(ia·runtime·policy·screen) 스펙 전체를 PM 처럼 분해·생성(input 분석은 휘발성 — inline 소비, 파일 미생성), **change** = "이 화면에 기능 추가"·단일 화면 신규/업데이트 같은 자연어 변경 → 영향 맵으로 영향 축만 갱신(영향분석→확정게이트→update→qa, 불일치 시 1회 자체수정→사용자 escalation). QA 는 worker 가 기본이되 **삭제/프로즈 클래스**는 메인 grep 자가검증으로 갈음(STEP C4). `context-input-analyst`(분석)·축별 저작 에이전트 5종(`context-{ia,db,policy-api,job,screen}-writer`, ia 는 조건부 runtime 겸임·policy-api 는 정책+api 통합·job 은 비동기 작업 전담, 축마다 독립 에이전트·독립 호출)·`context-consistency-qa`(검증) 7워커를 같은 네임스페이스(`context:`)로 지휘. 정본 템플릿은 스킬 `reference/*.template.md`. 출력은 `.md` 스펙뿐, 코드는 후속 구현 스킬(별 플러그인) 책임 — frontend 축은 `dev-flutter:build-impl`, backend 4축(db·api·policy·job)은 `dev-server:build-server-impl`. 경로·프로젝트명 하드코딩 없이 인자로만 동작. |

## 에이전트 목록

| 에이전트 | 호출 스킬 | 담당 |
|---|---|---|
| context-input-analyst | build-context | 입력을 정독해 **구조화 분석 + 디스패치 플랜(§C)을 inline 반환**(휘발성 — 파일 미생성). 요구 문서(PDF/이미지/md)면 epic→feature→user story + 화면/정책/데이터/잡 후보 + 열린 질문, 기존 앱 코드면 기술스택·화면·데이터·연동 역분석, 둘 다면 양쪽 + gap(신규/마이그레이션/폐기). 그 위에 **§C 디스패치 플랜**(타겟·area·flow 목록 + 축별 배치 그룹·예상 호출 수)을 얹어 오케스트레이터가 그대로 실행하게 한다 — 배치 규칙 "출력 상한 안 넘는 선 호출 최소화, screen 만 flow 고정". 발명 금지(출처/확인 추적), 코드·스펙 안 만짐(Read only). |
| context-ia-writer | build-context | 한 타겟(app\|admin)의 정보구조 2파일(`ia.md`+`screen/ia.md`)을 저작. 부트스트랩/앱셸 신호(`runtime_signal`)가 있으면 같은 호출에서 `runtime.md`(앱 셸·부트스트랩·전역 횡단)도 함께 저작 — 진입점 라우트를 같은 호출 안에서 인용해 drift 구조적으로 차단. 한 호출 = 한 타겟. |
| context-db-writer | build-context | 한 area 또는 **전 area 배치**(`areas` 리스트)의 백엔드 저장 스키마(area당 1파일, 배치 시 cross-area FK 정합)만 저작. |
| context-policy-api-writer | build-context | 한 target 의 전 area 배치의 서버/클라 정책 + 백엔드 계약(`ia.md` 맵 단일 소유)을 한 호출로 저작. 호출 내부에서 api 를 먼저 저작해 정책이 같은 호출에서 방금 만든 계약 id 를 직접 인용(placeholder 없음). 한 호출 = 한 target(서버 정책은 1차 target 호출만 전량, 후속 target 은 표적 append). |
| context-screen-writer | build-context | 화면 1개 또는 **한 flow의 화면들**의 spec(메타→디자인→기획→계약참조, 화면당 1파일)만 저작. `screens` 배열이면 flow 전 화면을 한 호출로 저작(호출 수·drift 감소, plan-service `unit=feature` 대칭), `ia_context` inline 으로 받아 ia.md 를 다시 Read 하지 않음. |
| context-job-writer | build-context | 한 area 의 비동기 작업(스케줄·이벤트·큐)을 잡마다 `backend/job/<area>/<job-id>.md` 1파일로 저작. 트리거·전달 보장·멱등 키·재시도·실패 처리·관측만 소유하고 db/policy/api 는 참조. 한 호출 = 한 area 의 잡 전부. |
| context-consistency-qa | build-context | `<context-dir>/` 의 screens↔api↔db↔ia↔policy↔job↔runtime 축을 cross-check 해 dangling endpoint/entity/policy 참조·orphan 화면·라우트 불일치·**교차참조 위반(frontend/app↔backend/api/admin=FAIL)**·composite 엮는 도메인 누락·runtime 진입점 라우트↔ia 진입점 불일치·runtime `## TODO` 잔존(bootstrap 전용)·**job 정합**(job→db/policy dangling·job↔api emits 짝 dangling/orphan·emits payload 구조 누락·전달 보장 대비 멱등 키 부재·재시도/실패 처리 부재·트리거 cron×실행 컨텍스트 api)을 잡아 PASS/FAIL 보고. 스펙은 안 만짐. FAIL 시 해당 축의 `context-{axis}-writer` 를 어떤 focus 로 재호출할지 권고(1회 자체수정→사용자 escalation). |

## 스킬 파일 위치

`.claude/skills/<skill-name>/SKILL.md` (정본 템플릿은 `build-context/reference/*.template.md`)

## 에이전트 파일 위치

`.claude/agents/<agent-name>.md`

## 룰 파일 위치

`.claude/rules/{architecture,naming,references}.md` — 축별 저작 에이전트 5종·`context-consistency-qa`·`build-context`(C2.5/C4 판정은 `architecture.md`)가 포인터로 참조하는 명명·참조·판정 규약 단일 소스. 정본 템플릿(`build-context/reference/*.template.md`, 섹션 포맷)과는 역할이 다르다 — template=출력 포맷, rules=명명/참조/판정 기준.

## 핵심 파이프라인 (build-context)

`build-context` 은 메인 Claude 가 PM 으로서 `context-input-analyst`(분석 + 디스패치 플랜) → 축별 저작 에이전트 5종(ia 는 조건부 runtime 겸임, 축마다 독립 호출) → `context-consistency-qa`(검증) 를 **고정 의존 순서**로 지휘하는 단방향 파이프라인이다. 출력은 `<context-dir>/` 의 `.md` 스펙뿐이며 코드 생성은 다운스트림 구현 스킬(별도 플러그인) 의 책임이다 — frontend 축은 `dev-flutter:build-impl`, backend 4축은 `dev-server:build-server-impl`.

`design:build-screen-design`은 이 파이프라인의 하류(선택)일 뿐 아니라, plan-service 산출물을 소스로 context 없이 먼저 실행된 뒤 나중에 `--reconcile`로 이 스펙과 매칭될 수도 있다 — context 는 build-screen-design 의 전제조건이 아니라 커밋 시점 정합 대상이다.

**디스패치 플랜이 배치를 결정한다** — area/flow/target 분해와 축별 호출 수(배치)는 메인이 눈대중으로 정하지 않고 `context-input-analyst` §C 플랜을 받아 오케스트레이터가 그대로 실행한다. 지배 규칙: **출력 상한 안 넘는 선에서 호출 최소화**. db/policy/api 는 전-area 1콜(대형이면만 K배치), job 은 잡 후보 있는 area 마다 1콜(후보 없는 area 는 호출 안 함), **screen 은 flow 마다 1콜 고정**(`context-screen-writer` 가 flow 혼합을 불변식으로 금지 — 화면이동·스택·NN 정합 단위). change 모드는 영향 맵이 곧 dispatch 다.

### context 디렉토리 구조 (산출물)

구조 정본은 `build-context/SKILL.md` "context 디렉토리 구조" — 요지: `backend/{db,policy,api,job}/`(하나, 공유 기반) + `frontend/{app,admin}/`(`ia.md`·`runtime.md`·`policy/`·`screen/`) + `index/`(라우팅용 파생 캐시). 단일 타겟이면 `app` 만 생성.

### 라우팅 index (파생 캐시 — change 토큰 절감)

스킬이 `scripts/build_index.py` 로 layer×target 샤드(`index/frontend.<target>.md` 화면 인덱스 · `index/backend.<target>.md` 계약 인덱스)를 생성한다. **파일이 권위, index 는 재생성 가능 캐시** — change 라우팅이 샤드 1개만 읽어 표적 파일을 해소한다. 재생성 시점(STEP 8.5·C1·C4)은 SKILL.md, 정본 포맷은 `build-context/reference/index.template.md`.

### 두 모드

- **bootstrap** — 빈/희소한 context 에 요청 문서·기존 앱 코드를 투입해 스펙 전체를 분해·생성. 입력은 (a) 서비스 요구 문서, (b) N개 화면 요청, (c) 기존 프로젝트 코드 "쪼개서 알아서" 무엇이든 가능. STEP 2 사용자 확정 게이트 후 적용.
- **change** — 기존 context 에 자연어 변경("이 화면에 기능 추가" / 단일 화면 신규·업데이트)을 받아 **영향 맵으로 영향 축만** 갱신. STEP C2 확정 게이트 후 적용. STEP C2.5 에서 **마이크로체인지 fast-path** 판정(터치 파일 1개·신규 교차핸들 0·횡단 아님·축 ∈ {screen, 클라 policy, ia 산문} 이거나 db/api/runtime 축이면서 "기존 선례 순수 복제"[`.claude/rules/architecture.md` 패턴복제 기준표] 통과) — micro 면 워커 스폰 없이 메인이 표적 Edit, non-micro 면 STEP C3 워커 디스패치. `context-consistency-qa` 는 **worker QA 가 기본**이며, **삭제/프로즈 클래스**(기존 섹션 삭제·개명·비참조 산문 + 신규 교차핸들 0 + 구조 불변)에 한해 메인 grep 자가검증으로 갈음한다(STEP C4·`architecture.md` — 판정은 변경 성격만으로, 편집 경로와 독립).

### 의존 순서 (고정)

`input 분석 → ia(+조건부 runtime) → db → policy-api → (job ∥ screen) → qa`. 앞 단계 산출이 뒤 입력이고, 실패 시 후속 중단한다. 데이터 의존이 없는 쌍(ia∥db · job∥screen · flow 별 screen)은 병렬 배치가 원칙(SKILL STEP 3~7 머리말). `runtime.md` 는 이제 `context-ia-writer` 가 신호 있을 때 같은 호출에서 초안 저작 — 계약 참조만 policy-api STEP 이후 메인이 grep+표적 Edit 로 소폭 보강.

### 축 = 워커 매핑

축마다 독립된 저작 에이전트가 있다:

- **input 분석**(휘발성·inline) → `context-input-analyst`
- **frontend 정보구조** (타겟 단위 다회, ia 는 신호 있으면 runtime 겸임) → `context-ia-writer`
- **backend 저장** (전 area 배치 1회 — `areas` 리스트) → `context-db-writer`
- **backend 정책+계약** (target 마다 전 area 배치 1회, 서버 정책은 1차 target 만 전량) → `context-policy-api-writer`
- **backend 비동기 작업** (area 마다 1회 — 그 area 의 잡 전부) → `context-job-writer`
- **화면 detail** (flow 단위 다회 — 그 flow 전 화면 한 호출; 단건은 화면 단위) → `context-screen-writer`
- **정합성 검증** → `context-consistency-qa`

### 불변 규약

- **워커는 같은 네임스페이스** — 본문의 `context-*` 는 `subagent_type: context:context-*` 로 호출(축별 저작은 `context:context-{ia,db,policy-api,job,screen}-writer` 각각 독립 에이전트, ia 는 조건부 runtime 겸임).
- **direct 파일 생성 X** — 모든 스펙 `.md` 는 워커가 Write. 스킬은 `mkdir -p` 와 확정 게이트만. (예외: ① change 모드 **마이크로체인지 fast-path** — STEP C2.5 게이트 통과 시 메인이 표적 Edit. `consistency-qa` 는 worker QA 가 기본이되 **삭제/프로즈 클래스는 메인 grep 자가검증 갈음**. ② 라우팅 index 샤드는 `build_index.py` 파생 — 스펙 아님·캐시)
- **정본 템플릿은 스킬 `reference/`** — context 에 `templates/` 를 만들지 않는다.
- **타겟 격리** — `frontend/<target>` 은 `backend/api/<target>` + `common` 만 참조. 교차 참조는 qa 가 FAIL.
- **범용·경로 비하드코딩** — 특정 프로젝트명/경로/스택을 박지 않고 인자/추론으로 받아 워커에 inline 전달.
- **출력은 `<context-dir>/` 한정** — 코드(lib/) 일절 안 만짐.
- **change 모드 두 게이트는 직교** — 편집 게이트(STEP C2.5: screen/클라policy/ia산문 + db/api/runtime 은 "패턴 복제"만 micro 허용)와 QA 게이트(STEP C4: worker 기본, 삭제/프로즈 클래스만 grep 갈음). 판정 기준의 정본은 `.claude/rules/architecture.md`. 둘 다 change 전용 — bootstrap 은 범위 밖.

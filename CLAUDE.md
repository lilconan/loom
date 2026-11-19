# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

# ClaudeSkills

직군/역할별 Claude Code **스킬·에이전트 저작소(authoring repo)**. 실행 애플리케이션이 아니라, 다른 작업에서 쓰일 Claude Code 확장(스킬·서브에이전트·룰)을 정의하는 `.md` 모음이다. 빌드·테스트·린트 단계는 없다 — 산출물은 마크다운이고, 검증은 실제 사용 맥락에서 스킬을 호출해 확인한다.

## 응답 규칙

### 언어
항상 한국어로 응답한다.

### 플랜 모드
플랜 모드에서는 사용자가 설계를 명시적으로 요청하기 전까지, 대화를 통해 요구사항과 방향을 함께 구상해나가는 과정임을 인지한다. 확정되지 않은 내용을 이미 정해진 계획처럼 말하지 않는다.

### 응답 형식
- 결론(핵심 결과·판단)을 먼저, 근거·이유는 뒤에 — 5줄을 넘기지 않는다.
- 문장: 한 문장에 하나의 생각만, 능동태 우선, 이중부정·불필요한 수식어 제거.
- 구조: 같은 형식 항목은 병렬 구조로, 한 단락에 하나의 요점만, 소제목·번호·불릿으로 구획.
- 단어: 추상어 대신 구체어("개선했다" 대신 "응답 시간 30% 단축"), 지시어가 헷갈리면 명사 반복이 낫다.
- 시각 장치: 비교 항목 3개 이상이면 표, 정말 중요한 키워드만 굵게, 문단 사이 여백으로 숨 쉴 틈 확보.

## 세션 작업 프로토콜 (파이프라인)

작업 대상 프로젝트에 `<project>/pipeline/` 이 있으면 적용한다(없으면 무시). 스크립트 = `pipeline/.claude/skills/pipeline-status/scripts/pipeline_status.py`. 자세한 규약은 `pipeline/.claude/rules/notes-protocol.md`.

- **분해→단위 loop**: 설계·작업 요청은 **의미 있는 작업 덩어리** 단위로 분해·목록화해 **단위 loop** 로 처리한다. (단계, 화면)은 전형일 뿐 — 화면 키 없는 의미 단위(foundation seed·조사 라운드 등)도 한 단위다. **자동 전파 없음** — 요청이 건드릴 단계만.
- **단계 락(병렬)**: 각 단계 작업 전 `lock <ws> <stage>`. 다른 단계면 병렬 가능(단계마다 디렉토리가 달라 충돌 없음). 같은 단계 점유중(exit 3)이면 `queue-add <ws> <stage> "<요청>"` 로 대기시키고 안내.
- **단위마다 노트(+산출물이면 커밋)**: 한 단위 끝날 때마다 발견을 `pipeline/notes/<타임스탬프>-<skillname>-<label>.md`(`<타임스탬프>`는 세션 시작 시각 YYYYMMDD-HHMMSS, `<skillname>`은 작업 스킬명) 에 적는다. **산출물을 낸 단위**(foundation seed·feature·화면·코드 등)는 그 단위를 커밋(`dev-git`)하고, **산출물 없는 단위**(조사/분석 라운드 — 워커가 텍스트만 반환)는 노트만 남긴다(관찰은 다음 산출 커밋에 합류). 끝에 몰아서 하지 않는다 — 노트가 단위마다 쌓여 사람이 중간 확인하고 개선 피드백이 돈다.
- **비용·시간 이상치**: 한 단위가 토큰 30k↑·10분↑ 또는 세션 1시간↑이면(Stop hook 이 transcript 로 측정·넛지) 원인·개선안을 notes `## 비용·시간 이상치` 에 남기고, **다음 단위에서 개선안을 적용해 실효성을 측정으로 검증**한다(loop 의 발견→개선→적용→검증).
- **완료**: 단계 폴더 커밋 → `stamp <ws> <key> <edge>`(보드 ✅) → `unlock <ws> <stage>` → 그 단계 큐 잔여 보고.
- **큐 소진**: 사람이 `/clear` + "다음 큐" → `queue-next` 의 .md 를 읽어 실행 → `queue-done`.
- **작성 주체**: 스크립트만 `status.md`·`.pipeline.json`·락·큐, 세션만 `notes/`. `status.md` 는 gitignore(재생성 뷰), `.pipeline.json`·`notes/` 는 커밋.
- **병합(선택)**: 브랜치 병합 후 main 에서 `detect` + 관련 `consistency-qa` 로 정합 확인.

## 아키텍처 — 로컬 플러그인 마켓플레이스

핵심 구조는 **카테고리 디렉토리 = 독립 플러그인**이며, 루트가 이들을 하나의 로컬 마켓플레이스로 묶는다.

- `.claude-plugin/marketplace.json` — 10개 플러그인(`context`, `dev-flutter`, `dev-code`, `dev-deploy`, `design`, `dev-git`, `plan-business`, `plan-service`, `pipeline`, `dev-server`)을 각 카테고리의 `.claude/` 경로로 등록한다.
- `.claude/settings.json` — 루트를 마켓플레이스 소스(`directory`, `path: "."`)로 등록하고 10개 플러그인을 모두 활성화한다. **그래서 레포 어디서 작업하든 10개 카테고리 스킬이 전부 활성화**된다. (배경: 카테고리별 `.claude` 여러 종을 루트에서 한꺼번에 쓰려고 7.7GB 복사 없이 플러그인으로 묶은 것.)
- 각 카테고리의 `.claude/.claude-plugin/plugin.json` — 그 디렉토리를 하나의 플러그인으로 선언한다.
- 활성화 시 스킬·에이전트는 **플러그인 네임스페이스가 붙어** 노출된다: `dev-flutter:add-screen-from-figma`, `plan-business:business-planner` 등.

두 가지 활성화 모델이 공존한다:
1. **집계(현재 기본)** — 루트에서 작업하면 marketplace + settings.json 으로 전 카테고리 동시 활성화.
2. **단일 카테고리** — 특정 카테고리 디렉토리(예: `dev/git/`)를 프로젝트 루트로 열면 그 `.claude`만 활성화. README 의 원래 사용법.

`**/.claude/settings.local.json` 은 gitignore — 머신별 비공개 활성화·권한용이라 커밋되지 않는다.

## 카테고리 구성

각 카테고리는 독립 플러그인이며 스킬 목록·상세는 그 카테고리의 `CLAUDE.md`(있으면)에 있다 — 아래는 1줄 요약만.

| 플러그인 | 디렉토리 | 요약 | 상세 |
|---|---|---|---|
| `context` | `context/` | 범용 스펙 저작(`build-context` + 축별 저작 5종+consistency-qa). 스펙 저작의 단일 소유처(`dev-flutter` 의 옛 `spec-*` 폐지됨) | `context/CLAUDE.md` |
| `dev-flutter` | `dev/flutter/` | Flutter 앱 개발(스킬 12종+composer 12종). 스펙은 `context` 공용, 디자인은 Figma MCP·로컬 `design` 폴더 이중 지원 | `dev/flutter/CLAUDE.md` |
| `dev-code` | `dev/code/` | 언어 무관 코드 작업 6종(debug/docs/explain/refactoring/self-review/test) | `dev/code/CLAUDE.md` |
| `dev-deploy` | `dev/deploy/` | Android/iOS fastlane 배포(init-deploy·build-deploy + deploy-android/ios 워커). 스토어 내부/베타 트랙+Firebase, 프로덕션 심사 제출은 범위 밖 | `dev/deploy/CLAUDE.md` |
| `design` | `design/` | seed 디자인 시스템(SEED Design Apache-2.0 이식본, 컴포넌트 87종) 기반 고품질 와이어프레임 저작(`build-screen-design`·`screen-designer`·`build-screen-overview` 등). 프로젝트가 저작하는 축은 레이아웃 하나뿐이고, seed 가 주지 않는 브랜드 자산·아이콘·사진은 `build-brand-asset`·`find-design-assets` 가 채운다 | `design/CLAUDE.md` |
| `dev-git` | `dev/git/` | Git 워크플로 6종(branch/commit/commit-doc/pr/rebase/release-note) | `dev/git/CLAUDE.md` |
| `plan-business` | `plan/business/` | 사업기획 파이프라인(`build-business-plan`/`-proposal`/`-report`), 산출물은 `<project>-business/` | `plan/business/CLAUDE.md` |
| `plan-service` | `plan/service/` | 서비스기획 파이프라인(`build-service-plan`/`-ideate`, 조사 6+저작+검증 에이전트), 산출물은 `<project>-plan/` | `plan/service/CLAUDE.md` |
| `pipeline` | `pipeline/` | 파이프라인 단계 정합 보드(`service-plan—context—design—impl` 대칭 엣지) + 새 프로젝트 게이트 + Stop hook 비용·시간 이상치 넛지 | `pipeline/.claude/rules/notes-protocol.md`, `pipeline-status`/`start-project` SKILL.md |
| `dev-server` | `dev/server/` | 백엔드 서버 구현(스킬 2종+워커 4종). context 의 backend 4축(db·api·policy·job)을 소비해 NestJS 코드 생성, 스택 의존부는 `reference/<stack>/` 격리 | `dev/server/CLAUDE.md` |

## 저작 규약

- **스킬**: `<category>/.claude/skills/<skill-name>/SKILL.md`. 프런트매터(`name`/`description`/`user-invocable`/`argument-hint`) + STEP 기반 절차. 긴 참조는 같은 폴더 `reference/` 로 분리.
- **에이전트(워커)**: `<category>/.claude/agents/<agent-name>.md`. 스킬이 `Agent` 도구로 호출하는 페르소나. "한 호출 = 한 단위(area/concern/target)" 원칙.
- **룰**: `<category>/.claude/rules/*.md`. 에이전트가 강제하는 불변 규약(예: `dev/flutter/.claude/rules/architecture.md`, `naming.md`).
- **템플릿(정본)**: `.claude/skills/create-skill/reference/SKILL_TEMPLATE.md`(단일 스킬), `.claude/skills/create-skill/reference/SKILL_ORCHESTRATOR_TEMPLATE.md`(워커를 지휘하는 파이프라인 스킬), `.claude/skills/create-agent/reference/AGENT_TEMPLATE.md`(워커). 새 스킬·에이전트는 여기서 출발한다.
- **저작 자동화**: 새 스킬·에이전트는 루트 `.claude/skills/` 의 `/create-skill`(SKILL.md 저작)·`/create-agent`(워커 .md 저작) 로 만든다. 두 스킬은 정본 템플릿 사본을 자기 `reference/` 에 두고 자연어 요청을 형식에 맞춰 채운다. `--category` 로 대상 카테고리 지정(기본 root).
- **문서 다듬기**: 루트 `.claude/skills/doc-trim` — 지정 `.md` 문서를 요약·명시화·문장 분해·(다문서)일관성 검토로 다듬는다. 규칙·STEP·수치 같은 내용 정의는 보존하고 잉여 서술만 압축(code-refactoring 의 동작 보존 이식). 진단→계획 제시→승인→`Edit`→보존 대조 순.
- **정렬 인터뷰(빌드 전 게이트)**: 루트 `.claude/skills/align-scope` — 빌드 실행 전에 **열린/모호한 결정만** 인터뷰로 좁힌다(한 번에 한 질문·매 질문 추천답·사실은 탐색/결정은 사람·확인 전 실행 금지). 인터뷰 규율의 정의 원본(SSOT)이며 `disable-model-invocation: true`(자동 발동 없음). 오케스트레이터(build-context 등)가 bootstrap/heavy 경로 STEP 0.5 에서 이 규율을 **인라인 수행**하고 확정 요약을 파일로 남겨 후속 STEP 이 Read 한다(고정 필수 항목은 기존 배치 인테이크가 담당 — 하이브리드). 사람이 `/align-scope` 로 직접도 실행.
- **스킬 라우터**: 루트 `.claude/skills/find-skill` — "내 상황엔 어느 스킬/플로우?"를 안내한다. leaf 스킬을 하드코딩하지 않고 각 카테고리 `CLAUDE.md` 스킬 표를 **실행 시 Read** 해 매칭(거짓 라우팅 0). `disable-model-invocation: true`(손으로만). **카테고리·파이프라인 흐름이 바뀌면**(새 카테고리 추가, 단계 재배치 등) find-skill 본문의 "파이프라인 큰 흐름" 참조를 재확인한다 — leaf 는 라이브 해소라 개별 스킬 add/rename 엔 갱신 불필요.
- **스킬 저작 시 호출 모델 근거**: `user-invocable`/`disable-model-invocation` 은 트레이드오프(컨텍스트 로드 vs 인지 비용) 판단이다 — 근거·라우터 패턴·leading word·completion criterion 은 `.claude/skills/create-skill/reference/invocation-model.md` 참조.
- 스킬·에이전트는 **범용**이어야 한다 — 특정 프로젝트 경로·파일명·org 를 하드코딩하지 않고 인자/탐지로 동작한다.
- 기존 스킬·에이전트 `.md` 편집 시: **내용 정의(규칙·분기표·STEP)는 유지**하고 과한 설명만 압축한다. 에이전트 규칙은 고정 출력이 아니라 입력 구조를 판별하는 분기표로 쓴다.
- **본문에 변경 이력·재정당화 서사를 남기지 않는다** — "언제 무엇을 바꿨다/되돌렸다" 이력은 커밋 메시지에 있다. 저작물 본문엔 현재 규칙만 둔다.
- **filler/hedging·발명 약어 금지** — 무의미 수식어·완곡 종결·이중부정을 빼고, 새 축약을 만들지 않는다(약어는 토큰을 아끼지 않는다). 상세 목록: `.claude/skills/doc-trim/reference/trim-checklist.md`.
- 새 스킬을 추가하면 해당 카테고리의 `CLAUDE.md`(있으면) 스킬 목록과, 플러그인 설명(`.claude-plugin/plugin.json`·루트 `marketplace.json`)을 함께 갱신한다.

## dev-flutter 파이프라인 (가장 중요한 워크플로)

Flutter 워크플로는 **스펙→구현 2단 파이프라인**이 핵심이다. 상세는 `dev/flutter/CLAUDE.md` 및 `rules/` 참조.

- **`context:build-context`** (업스트림 — 별 플러그인) — 요청 문서·기존 코드를 받아 `<context-dir>/` 에 `.md` 스펙(backend: db·policy·api·job / frontend: ia·policy·screen·runtime)을 저작. `context-*-writer` 워커진을 지휘. 코드는 만들지 않는다. (Flutter 전용 `build-spec`·`spec-*` 은 폐지 — 스펙 저작은 스택 무관이라 `context` 로 일원화.)
- **`design:build-screen-design`** (선택 중간 단계) — no-Figma 화면 spec 을 HTML 화면으로 저작해 `<project>-design/`(screen HTML + layout 아키타입 + icon/image + 선택 `brand.css`)에 쌓고 spec `## 디자인 출처` 를 승격. 토큰·컴포넌트는 공유 `design/design-resources/seed/` 를 `<link>` 로 참조하므로 프로젝트에 복사되지 않는다. dev-flutter 가 이 폴더를 소비한다. (design 은 context 없이 opt-in 진행 가능 — 그 경우도 impl 전엔 context 필수)
- **`dev-flutter:sync-design-resources`** — `<project>-design/`(또는 legacy Figma 동반 폴더)의 토큰·자산을 `lib/core/design_system/` + `assets/` 로 seed. **design 이 seed 이식본으로 전환하면서 `concept/<slug>/tokens.css`·`components.css`·`component/<name>.md` 가 더는 생기지 않는다** — dev-flutter 6개 파일(`sync-design-resources`·`flutter-token-curator`·`add-ds-component-from-design`·`flutter-ds-composer`·`add-screen-from-mockup`·`rules/architecture.md`)이 영향받는다. 끊긴 입력↔대체 소스 명세는 `dev/flutter/.claude/rules/design-source-migration.md`. **미착수**.
- **`dev-flutter:build-impl`** (다운스트림) — 스펙 1장을 받아 종류를 감지하고 composer 세트(domain/core/data + screen)를 순차 호출해 `lib/` 코드를 생성. screen 은 `## 디자인 출처` 가 Figma URL 이면 `add-screen-from-figma`, 로컬 시안/목업이면 `add-screen-from-mockup`(build-screen-design HTML 의 `var(--token)`→Dart 토큰·`.state-*.html` 형제 소비). context 구조만 소비하므로 어느 스킬이 저작했든 무관.
- **DS 컴포넌트**: Figma 는 `add-ds-component-from-figma`, 로컬 design 폴더는 `add-ds-component-from-design`(`component/<name>.md`+`components.css` 소비) — 둘 다 `flutter-ds-composer`+`flutter-ds-qa` 로 수렴.
- 레이어: `core`(공통 기술) ← `domain`(순수 비즈니스) ← `data` ← `screen`(Riverpod+TCA) / `app`(DI·라우팅·부트스트랩). `domain`·`data` 는 화면이 아니라 **도메인 영역(area) 단위** 폴더링.
- backend 스펙(db·api·policy·job)의 다운스트림은 `dev-flutter:build-impl` 이 아니라 `dev-server:build-server-impl` 이다.

`dev/flutter/` 아래의 실제 Flutter 프로젝트(`my-flutter-app/` 등)는 이 스킬들이 작업하는 **대상**이며 일부는 gitignore 로 추적 제외된다.

## 유틸리티 스크립트

- `scripts/reset-claude.sh` — `~/.claude` 등 Claude Code 캐시·설정 디렉토리를 확인 프롬프트 후 삭제(초기화).

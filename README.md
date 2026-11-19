# ClaudeSkills

직군/역할별 Claude Code 스킬·에이전트 저작소. 각 카테고리는 독립된 Claude Code 플러그인이며, 루트가 이들을 하나의 로컬 마켓플레이스로 묶는다.

## 구조

```
loom/
├── context/        범용 스펙 저작
├── dev/
│   ├── flutter/    Flutter 앱 개발
│   ├── code/       언어 무관 코드 작업
│   ├── deploy/     Android/iOS 배포
│   └── git/        Git 워크플로
├── design/         디자인 시스템 기반 화면 시안 저작
├── plan/
│   ├── business/   사업기획
│   └── service/    서비스기획
├── pipeline/       파이프라인 단계 정합 보드
└── scripts/        유틸리티
```

## 플러그인 목록

| 플러그인 | 설명 |
|---|---|
| `context` | 범용 스펙 저작(build-context) — 요구 문서·기존 코드 → `.md` 스펙 |
| `dev-flutter` | Flutter 앱 개발 스킬 12종 + composer 에이전트 12종 |
| `dev-code` | 언어 무관 코드 작업(debug/docs/explain/refactoring/self-review/test) |
| `dev-deploy` | Android/iOS fastlane 배포(스토어 내부/베타 트랙 + Firebase) |
| `design` | 디자인 시스템 기반 화면 시안 저작(build-screen-design 등) |
| `dev-git` | Git 워크플로(branch/commit/commit-doc/pr/rebase/release-note) |
| `plan-business` | 사업기획 파이프라인(사업기획서/제안서/보고서) |
| `plan-service` | 서비스기획 파이프라인(기획서/아이디에이션) |
| `pipeline` | service-plan—context—design—impl 단계 정합 보드 + 새 프로젝트 게이트 |

각 플러그인의 스킬 상세는 해당 카테고리의 `CLAUDE.md`를 참고한다.

## 플러그인 설치 가이드

### 1. 9개 전부 한 번에 받고 싶을 때 (권장)

git 주소나 `/plugin` 명령어가 따로 필요 없다 — 레포를 클론해서 **그 폴더 자체를 Claude Code 프로젝트로 열기만** 하면 된다.

```
git clone https://github.com/lilconan/loom.git
```

이후 Claude Code에서 이 `loom` 폴더를 프로젝트로 열면, 루트 `.claude/settings.json`에 9개 플러그인이 이미 활성화 목록으로 등록돼 있어 설치 명령 없이 곧바로 9개 전부 쓸 수 있다.

### 2. 이미 다른 프로젝트를 열어둔 채로, 필요한 것만 골라 받고 싶을 때

지금 작업 중인 다른 프로젝트에서 이 레포를 마켓플레이스로 등록한다.

```
/plugin marketplace add https://github.com/lilconan/loom.git
```

등록 후, 필요한 플러그인만 아래에서 골라 실행한다(그대로 복붙 가능).

```
/plugin install context
/plugin install dev-flutter
/plugin install dev-code
/plugin install dev-deploy
/plugin install design
/plugin install dev-git
/plugin install plan-business
/plugin install plan-service
/plugin install pipeline
```

`@마켓플레이스명`은 붙이지 않는다(등록된 마켓플레이스 전체에서 이름으로 자동 검색). 명령어 없이 목록에서 골라 설치하고 싶으면 `/plugin` 만 입력해 대화형 메뉴를 연다. 이 방식은 9개를 한 번에 설치해주지 않으니, 전부 필요하면 1번 방법을 쓴다.

설치된 스킬·에이전트는 플러그인 네임스페이스가 붙어 노출된다 (예: `dev-flutter:add-screen-from-figma`).

### 3. 특정 플러그인만 단독으로 쓰고 싶을 때

레포 안 특정 카테고리 디렉토리(예: `dev/git/`)만 프로젝트 루트로 열면 그 디렉토리의 `.claude`만 활성화된다.

## 업데이트 확인

설치 후 새 버전이 배포되면 등록된 마켓플레이스 전체를 새로고침한다:

```
/plugin marketplace update
```

등록된 마켓플레이스 목록은 `/plugin marketplace list`, 설치된 플러그인 상태는 `/plugin list`로 확인한다.

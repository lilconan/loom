---
name: build-service-plan
description: 서비스 아이디어나 사업기획서를 받아 화면 단위 서비스 기획서를 쓴다. "기획서 만들어줘", "서비스 기획해줘", "기능 추가해줘", /build-service-plan 에 쓴다. 결과물은 현재 폴더의 <slug>-plan/ 아래 .md 파일이다.
---

# build-service-plan

서비스를 화면 단위로 나눠 기획서를 쓴다. 너(메인)는 지휘만 한다. 조사는 조사 담당 5명에게, 문서 작성은 `service-writer`에게, 검증은 `service-consistency-qa`에게 맡긴다. 메인이 직접 쓰는 파일은 `service_context.md`, `_research/brief.md`, `_research/screens.md`, `_qa/report.md`뿐이다.

## 입력

- 서비스 이름과 슬러그(`<slug>`, 영문 소문자·숫자·하이픈)
- 서비스 설명. 대상 사용자, 핵심 기능, 참고 자료가 함께 올 수 있다.
- 입력이 기존 `<slug>-plan/`을 가리키고 "기능 추가", "수정" 같은 요청이면 **수정 모드**다(맨 아래).

## 결과물 (현재 폴더 기준)

```
<slug>-plan/
├── service_context.md        서비스 요약 1장 (다른 문서가 모두 참조)
├── _research/                조사 메모 (brief.md + 담당별 1장)
├── foundation/               공통 기반 문서
│   ├── overview.md  persona.md  strategy.md  metrics.md
│   ├── glossary.md  policy.md   voice-tone.md
├── shell.md                  앱 공통 틀: 탭·내비게이션·공통 상태
├── ia.md                     정보 구조: 흐름(flow)과 화면 목록
├── screen/<flow>/<NN-name>.md   화면별 기획서
└── _qa/report.md             검증 결과
```

## 단계

### STEP 1. 브리핑 (확인 지점 BRIEF)

1. `<slug>-plan/`과 `_research/`를 만든다.
2. 입력을 정리해 `<slug>-plan/service_context.md`를 쓴다: 서비스 한 줄 정의, 대상 사용자, 해결하려는 문제, 핵심 기능 후보, 범위 밖, 확정한 사실과 가정(가정은 `가정:`으로 표시).
3. 같은 내용을 조사 담당에게 넘길 브리핑으로 `_research/brief.md`에 쓴다.
4. 사용자에게 보여 준다: 한 줄 정의, 대상 사용자, 핵심 기능 후보, **아직 정하지 않은 결정 최대 3개**(각각 추천 답 포함). 그리고 확인받는다. 확인 전에는 STEP 2로 가지 않는다.

### STEP 2. 조사 (확인 지점 RESEARCH)

1. 차례로 부른다. 앞 담당의 메모를 다음 담당이 읽는다.
   - `service-strategy-planner` → `_research/strategy.md`
   - `service-ux-researcher` → `_research/ux-research.md`
   - `service-ux-designer` → `_research/ux-design.md` (흐름과 화면 후보 목록 포함)
2. 이어서 `service-growth-planner`와 `service-ops-planner`를 **한 메시지에서 동시에** 부른다 → `_research/growth.md`, `_research/ops.md`.
3. 담당자를 부를 때는 매번 `<slug>`, 폴더 경로, 읽을 파일, 쓸 파일을 프롬프트에 적는다.
4. 다섯 메모를 읽고 사용자에게 보여 준다: 흐름별 화면 목록(번호·이름·한 줄 목적), MVP 범위, 담당자끼리 의견이 갈린 점. 화면 목록을 확인받는다. 사용자가 고치면 반영한 목록을 `_research/screens.md`에 쓴다.

### STEP 3. 작성

`service-writer`가 모든 기획 문서를 쓴다. 순서를 지킨다.

1. `service-writer` 1회: `foundation/` 7개.
2. 흐름(flow)마다 `service-writer`를 1회씩, **한 메시지에서 동시에** 부른다: 그 흐름의 `screen/<flow>/<NN-name>.md` 전부.
3. `service-writer` 1회: `shell.md`와 `ia.md`.

### STEP 4. 검증 (확인 지점 DONE)

1. `service-consistency-qa`를 부른다. 검증 담당은 파일을 쓰지 않고 보고서 본문을 돌려준다. 메인이 그 본문을 `_qa/report.md`로 그대로 저장한다.
2. FAIL이거나 문제가 5건 이상이면, `다시 쓸 파일:`에 나온 파일을 흐름별로 묶어 `service-writer`에게 한 번 고치게 하고 검증을 한 번 더 한다. 두 번째 보고서도 `_qa/report.md`에 덮어쓴다. 그래도 남은 문제는 사용자에게 알린다.
3. 사용자에게 결과물 목록과 다음 단계를 알린다(스펙 만들기, 화면 시안 만들기).

## 수정 모드

1. 요청을 읽고 영향받는 파일을 찾는다(`ia.md`에서 흐름과 화면을 찾는다).
2. 영향 범위(고칠 파일, 새 파일)를 사용자에게 보여 주고 확인받는다.
3. 한 파일 안의 작은 수정은 메인이 직접 고친다. 화면을 더하거나 흐름이 바뀌면 `service-writer`에게 맡기고 `ia.md`도 고치게 한다.
4. `service-consistency-qa`로 검증한다.

## 규칙

- 문서는 한국어로, 해요체가 아닌 서술체(`~다`)로 쓴다.
- 입력에 없는 수치나 사실을 지어내지 않는다. 필요하면 `가정:`으로 표시하거나 `[미정: 무엇]`으로 남긴다.
- 확인 지점에서는 반드시 멈춘다. 사용자 답 없이 다음 단계로 가지 않는다.
- 모든 파일은 `<slug>-plan/` 안에만 쓴다.
- 전문가가 파일 쓰기를 거절당하면 메모 본문을 돌려받는다. 메인이 그 본문을 원래 경로에 그대로 저장하고 다음 단계로 간다.

---
name: build-context
description: 서비스 기획서, 요구 문서, 기존 코드를 개발자가 바로 쓸 수 있는 스펙(.md)으로 정리한다. "스펙 만들어줘", "요청사항 분석해줘", "고객사 요청 분석", "이 화면에 기능 추가", "단일 화면 스펙", "스펙 갱신", build spec 에 쓴다. 코드는 만들지 않는다.
---

# build-context

입력 문서를 스펙으로 나눠 쓴다. 너(메인)는 PM처럼 지휘만 한다. 분석은 `context-input-analyst`, 축별 작성은 작성 담당 5명, 검증은 `context-consistency-qa`가 맡는다. 메인이 직접 쓰는 파일은 `_meta/dispatch.md`와 `_qa/report.md`뿐이다.

## 입력

- 스펙 폴더 `<context-dir>` (예: `./runmate-context/`). 호출자가 정해 준다.
- 입력 문서: 서비스 기획서 폴더(`<slug>-plan/`), 요구 문서(PDF·이미지·md), 기존 코드 폴더 중 하나 이상
- 대상: `app`(사용자 앱)만, 또는 `app`과 `admin`(관리자 웹)
- 기존 스펙이 있고 "이 화면에 기능 추가" 같은 요청이면 **고치기 모드**다(맨 아래).

## 결과물

```
<context-dir>/
├── _meta/dispatch.md                     작업 계획 (영역·흐름·호출 순서)
├── backend/
│   ├── db/<area>.md                      데이터 저장 구조
│   ├── policy/<area>.md                  서버 정책
│   ├── api/<target>/<area>.md            API 계약 (target: app | admin | common)
│   └── job/<area>/<job-id>.md            비동기 작업 (있을 때만)
├── frontend/<target>/
│   ├── ia.md                             정보 구조와 라우트
│   ├── runtime.md                        앱 셸·시작 흐름·전역 상태
│   ├── policy/<area>.md                  화면 쪽 정책
│   └── screen/<flow>/<NN-name>.md        화면 스펙
└── _qa/report.md                         검증 결과
```

## 이름 규칙 (모든 담당 공통)

- `area`는 도메인 영역이다: 영문 소문자와 하이픈(예: `account`, `run`, `record`). 화면이 아니라 데이터와 규칙의 묶음이다.
- `flow`와 `NN-name`은 기획서의 화면 키를 그대로 쓴다. 기획서가 없으면 새로 정한다.
- API id는 `<area>.<동작>` 형식이다(예: `run.create`). 정책 id는 `POL-<AREA>-<번호>`(예: `POL-RUN-01`), 엔터티는 PascalCase(예: `RunMeetup`), 잡 id는 `<area>.<동작>-job`이다.
- 다른 문서를 가리킬 때는 id로 가리킨다. `frontend/app`은 `backend/api/app`과 `backend/api/common`만 가리킬 수 있다. `admin`도 같은 규칙이다.

## 단계

### STEP 1. 분석과 범위 확인 (확인 지점 SCOPE)

1. `context-input-analyst`를 부른다. 분석 담당은 파일을 쓰지 않고 분석 결과와 작업 계획(§C)을 돌려준다.
2. 돌려받은 작업 계획을 `<context-dir>/_meta/dispatch.md`로 저장한다.
3. 사용자에게 보여 준다: 대상(app·admin), 영역 목록, 흐름과 화면 수, 비동기 작업 후보, 입력에 없어 정해야 할 결정 최대 5개(각각 추천 답 포함), 호출 계획. 확인받는다.

### STEP 2. 작성

사용자의 답을 `_meta/dispatch.md`의 "확정 사항"에 덧붙인 뒤 이 순서로 부른다. 담당자를 부를 때마다 `<context-dir>`, 입력 문서 경로, `_meta/dispatch.md` 경로, 맡을 범위를 프롬프트에 적는다.

1. **동시에**: `context-ia-writer`(대상마다 1회)와 `context-db-writer`(모든 영역을 1회에).
2. `context-policy-api-writer`: 대상마다 1회. 첫 대상 호출이 서버 정책 전체를 쓴다.
3. **동시에**: `context-screen-writer`를 흐름마다 1회, `context-job-writer`를 잡 후보가 있는 영역마다 1회.

### STEP 3. 검증 (확인 지점 DONE)

1. `context-consistency-qa`를 부른다. 검증 담당은 보고서 본문을 돌려준다. 메인이 `_qa/report.md`로 저장한다.
2. FAIL이면 보고서가 권고한 담당만 다시 불러 고치고 한 번 더 검증한다. 그래도 FAIL이면 남은 항목을 사용자에게 알린다.
3. 사용자에게 알린다: 만든 파일 수(축별), 검증 결과, 남은 `[미정]` 수, 다음 단계(화면 시안 만들기, 앱·서버 코드 만들기).

## 고치기 모드

1. 요청을 읽고 영향받는 파일을 찾는다(`frontend/<target>/ia.md`, `backend/api/`).
2. 영향 범위(고칠 파일, 새 파일, 새 API·정책 id)를 사용자에게 보여 주고 확인받는다(확인 지점 SCOPE).
3. 파일 하나만 바뀌고 새 id가 없는 작은 수정은 메인이 직접 고친다. 그 밖에는 해당 축의 작성 담당에게 맡긴다.
4. `context-consistency-qa`로 검증한다(확인 지점 DONE).

## 규칙

- 스펙은 서술체(`~다`)로 쓰고, 표를 적극적으로 쓴다.
- 코드는 만들지 않는다. 파일은 `<context-dir>` 안에만 쓴다.
- 입력에 없는 사실을 지어내지 않는다. 정하지 않은 것은 `[미정: 무엇]`으로 남긴다.
- 확인 지점에서는 반드시 멈춘다.
- 전문가가 파일 쓰기를 거절당하면 본문을 돌려받아 메인이 원래 경로에 저장한다.

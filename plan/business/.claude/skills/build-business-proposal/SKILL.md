---
name: build-business-proposal
description: 특정 고객사의 제안 요청서(RFP)에 맞춰 제안서를 쓴다. "제안서 작성", "제안서 시작", /build-business-proposal 에 쓴다. 결과물은 현재 폴더의 <slug>-business/proposal/<slug>.md 한 편이다. 사업기획서 쓰기와 같은 전문가 9명이 제안서 모드로 일한다.
---

# build-business-proposal

고객사 RFP에 답하는 제안서 한 편을 쓴다. 너(메인)는 지휘만 한다. 사업기획서 쓰기와 같은 전문가 9명을 부르되, 부를 때마다 프롬프트 첫 줄에 **"제안서 모드"**라고 밝힌다. 작업 메모는 `_proposal/` 폴더에 쌓는다. 메인이 직접 쓰는 파일은 `_proposal/brief.md`와 `_proposal/review.md`뿐이다.

## 입력

- 고객사 이름, RFP 주제, 슬러그(`<slug>`)
- RFP 본문 또는 요구사항 목록
- 핵심 질문의 답: 발주처 의사결정자(평가위원), 납기와 예산, 계약 유형, 평가 배점 기준, 우리 차별점, 자사 서비스·실적 요약. 빠진 답은 STEP 1에서 묻는다.

## 결과물

```
<slug>-business/
├── _proposal/                작업 메모 (전문가별 1장, 파일 이름은 사업기획서와 같다)
│   ├── brief.md  planner.md
│   ├── analysis.md  research.md  data.md  feasibility.md
│   ├── execution.md  stakeholder.md  review.md
└── proposal/<slug>.md        제안서 본문 (SECTION 01~10)
```

## 단계

### STEP 1. 킥오프 (확인 지점 KICKOFF)

1. `<slug>-business/_proposal/`을 만든다.
2. `_proposal/brief.md`를 쓴다: 고객사, RFP 주제, RFP 요구사항 원문 목록(번호를 매긴다), 핵심 질문의 답(빠진 것은 `[미정]`), 자사 서비스·실적 요약.
3. `business-planner`를 제안서 모드로 부른다 → `_proposal/planner.md` (RFP 요구사항 구조화, 평가 배점별 공략 포인트, 담당별 조사 질문).
4. 사용자에게 보여 준다: 요구사항 수와 분류, 배점이 큰 항목과 공략 포인트, 빠진 입력(추천 답 포함). 확인받는다.

### STEP 2. 조사와 계획 (확인 지점 DRAFT)

1. 사용자의 답을 `_proposal/brief.md`에 반영한다.
2. 네 명을 **한 메시지에서 동시에** 제안서 모드로 부른다: `business-analyst`, `business-researcher`, `business-data-analyst`, `business-feasibility`.
3. `business-execution-planner`를 제안서 모드로 부른다 → 단계(Phase) 구성, 투입 인력, 견적, 축약 실행 계획.
4. `business-stakeholder`를 제안서 모드로 부른다 → 발주처 평가위원 입장의 예상 질문과 감점 요인.
5. 사용자에게 브리핑한다: 요구사항 대응 현황(완전 대응 / 부분 대응 / 미대응 수), 핵심 차별점 3개, 견적 합계와 예산 비교, 감점 위험 3개. 이 방향으로 본문을 쓸지 확인받는다.

### STEP 3. 작성과 검토 (확인 지점 DONE)

1. 사용자의 의견을 `_proposal/brief.md`에 덧붙인다.
2. `business-writer`를 제안서 모드로 부른다 → `proposal/<slug>.md` (SECTION 01~09).
3. `business-reviewer`를 제안서 모드로 부른다. 검토 담당은 검토 본문을 돌려준다. 메인이 그 본문을 `_proposal/review.md`로 저장한다.
4. "고칠 것 있음"이면 `business-writer`에게 지적 항목만 고치게 한다(한 번).
5. `business-writer`에게 SECTION 10(최종 요약)을 쓰게 한다.
6. 사용자에게 알린다: 파일 경로, 요구사항 대응률, 견적 합계, 남은 `[미정]` 수, 다음 단계(보고서로 바꾸기).

## 규칙

- 문서는 서술체(`~다`)로 쓴다.
- RFP 요구사항은 하나도 빠뜨리지 않는다. 대응하지 못하는 요구사항은 숨기지 않고 "미대응"과 이유를 적는다.
- 자사 실적과 수치는 입력에 있는 것만 쓴다. 없으면 `[미정: 실적]`으로 남긴다.
- 확인 지점에서는 반드시 멈춘다.
- 파일은 `<slug>-business/` 안에만 쓴다.
- 전문가가 파일 쓰기를 거절당하면 메모 본문을 돌려받는다. 메인이 그 본문을 원래 경로에 그대로 저장하고 다음 단계로 간다.

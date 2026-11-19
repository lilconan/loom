---
name: build-business-plan
description: 사업 테마를 받아 회사 안의 의사결정자를 설득하는 사업기획서를 쓴다. "사업기획해줘", "사업기획 시작", /build-business-plan 에 쓴다. 결과물은 현재 폴더의 <slug>-business/businessplan/<slug>.md 한 편이다.
---

# build-business-plan

사업기획서 한 편을 쓴다. 너(메인)는 지휘만 한다. 조사와 분석은 전문가에게 맡기고, 본문은 `business-writer`가 쓴다. 메인이 직접 쓰는 파일은 `_work/brief.md`와 `_work/review.md`뿐이다.

## 입력

- 사업 테마 한 문장과 슬러그(`<slug>`)
- 핵심 질문의 답: 의사결정자, 목적, 손익분기 목표 기간, 우리 강점, 예산, 인력. 빠진 답은 STEP 1에서 묻는다.
- 참고 자료 (선택)

## 결과물 (현재 폴더 기준)

```
<slug>-business/
├── _work/                    작업 메모 (전문가별 1장)
│   ├── brief.md  planner.md
│   ├── analysis.md  research.md  data.md  feasibility.md
│   ├── execution.md  stakeholder.md  review.md
└── businessplan/<slug>.md    사업기획서 본문 (SECTION 01~10)
```

## 단계

### STEP 1. 킥오프 (확인 지점 KICKOFF)

1. `<slug>-business/_work/`를 만든다.
2. 입력을 정리해 `_work/brief.md`를 쓴다: 테마, 핵심 질문 6개의 답(빠진 것은 `[미정]`), 참고 자료 요약, 확정한 사실과 가정.
3. `business-planner`를 부른다 → `_work/planner.md` (과제 분해, 가치 제안 초안, 담당별 조사 질문).
4. 사용자에게 보여 준다: 한 줄 가치 제안, 과제 분해 요약, 빠진 핵심 질문(있으면 각각 추천 답 포함), 담당별 조사 방향. 확인받는다.

### STEP 2. 조사와 계획 (확인 지점 DRAFT)

1. 사용자의 답을 `_work/brief.md`에 반영한다.
2. 네 명을 **한 메시지에서 동시에** 부른다: `business-analyst` → `_work/analysis.md`, `business-researcher` → `_work/research.md`, `business-data-analyst` → `_work/data.md`, `business-feasibility` → `_work/feasibility.md`.
3. `business-execution-planner`를 부른다 → `_work/execution.md` (네 메모를 읽고 마일스톤, 조직, 예산, 재무 추정을 한 번에 쓴다).
4. `business-stakeholder`를 부른다 → `_work/stakeholder.md` (의사결정자 입장의 예상 질문과 반대 논리).
5. 사용자에게 브리핑한다: 핵심 발견 3개, 수익 모델과 손익분기 추정(가정 포함), 큰 리스크 3개, 의사결정자가 물을 질문 3개, 5축 점수. 이 방향으로 본문을 쓸지 확인받는다.

### STEP 3. 작성과 검토 (확인 지점 DONE)

1. 사용자의 의견을 `_work/brief.md`에 덧붙인다.
2. `business-writer`를 부른다 → `businessplan/<slug>.md` (SECTION 01~09).
3. `business-reviewer`를 부른다. 검토 담당은 파일을 쓰지 않고 검토 본문을 돌려준다. 메인이 그 본문을 `_work/review.md`로 저장한다.
4. 검토 결과가 "고칠 것 있음"이면 `business-writer`에게 지적 항목만 고치게 한다(한 번).
5. `business-writer`에게 SECTION 10(최종 요약)을 쓰게 한다.
6. 사용자에게 알린다: 파일 경로, 한 줄 결론, 의사결정 요청 사항, 남은 `[미정]` 수, 다음 단계(보고서로 바꾸기).

## 규칙

- 문서는 서술체(`~다`)로 쓴다.
- 숫자는 출처가 있는 것만 쓴다. 출처가 웹이면 주소를, 입력이면 "입력"을 붙인다. 출처 없는 추정은 계산 근거와 함께 `가정:`으로 표시한다.
- 확인 지점에서는 반드시 멈춘다.
- 파일은 `<slug>-business/` 안에만 쓴다.
- 전문가가 파일 쓰기를 거절당하면 메모 본문을 돌려받는다. 메인이 그 본문을 원래 경로에 그대로 저장하고 다음 단계로 간다.

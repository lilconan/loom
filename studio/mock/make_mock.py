# -*- coding: utf-8 -*-
"""연습 모드 녹화본(build-service-plan.json)을 만든다.
실제 claude -p --output-format stream-json 출력과 같은 모양의 메시지를 턴별로 담는다.
<slug> 는 서버가 재생할 때 프로젝트 폴더 이름으로 바꾼다.
실행: python3 studio/mock/make_mock.py"""
import json, pathlib

P = "<slug>-plan"
def init(): return {"type": "system", "subtype": "init", "session_id": "mock-session"}
def text(t, sub=False): return {"type": "assistant", "parent_tool_use_id": "x" if sub else None, "message": {"content": [{"type": "text", "text": t}]}}
def tool(name, inp, sub=False): return {"type": "assistant", "parent_tool_use_id": "x" if sub else None, "message": {"content": [{"type": "tool_use", "name": name, "input": inp}]}}
def write(path, content, sub=False): return tool("Write", {"file_path": path, "content": content}, sub)
def agent(kind, desc): return tool("Agent", {"subagent_type": "plan-service:" + kind, "description": desc})
def result(t, cost, wait):
    # 실제 출력처럼 마지막 답변이 assistant 메시지로 먼저 오고, 같은 글이 result 에 한 번 더 온다.
    full = t + "\n\n[[MINUET-WAIT:" + wait + "]]"
    return [text(full), {"type": "result", "subtype": "success", "is_error": False, "total_cost_usd": cost, "result": full}]

t1_text = """브리핑을 정리했어요. `<slug>-plan/service_context.md`에 서비스 요약을 적었어요.

**한 줄 정의**: 동네에서 함께 달릴 사람을 찾아 주는 러닝 메이트 앱

**대상 사용자**: 혼자 달리기가 지루하거나 꾸준히 하기 어려운 20~30대 직장인

**핵심 기능 후보**
1. 동네·시간대 기준 러닝 메이트 찾기
2. 러닝 약속 만들기와 참여
3. 함께 달린 기록 남기기

**아직 정하지 않은 결정**
1. 1:1 매칭만 할지, 여러 명 모임도 열지: 첫 출시는 1:1과 3~5명 소모임을 함께 여는 것을 추천해요.
2. 실명 인증을 할지: 처음 만나는 사람과 달리므로 휴대폰 본인 인증을 추천해요.
3. 페이스(속도) 정보를 필수로 받을지: 매칭 품질을 위해 가입 때 받는 것을 추천해요.

이대로 조사를 시작할까요? 바꿀 점이 있으면 알려 주세요."""

turn1 = [
  init(),
  text("서비스 기획서를 시작할게요. 먼저 입력하신 내용을 브리핑으로 정리하고 있어요."),
  tool("Bash", {"command": "mkdir -p " + P + "/_research"}),
  write(P + "/service_context.md", "# 런메이트 서비스 요약\n\n## 한 줄 정의\n동네에서 함께 달릴 사람을 찾아 주는 러닝 메이트 앱이다.\n\n## 대상 사용자\n혼자 달리기가 지루하거나 꾸준히 하기 어려운 20~30대 직장인이다.\n\n## 해결하려는 문제\n- 혼자 달리면 동기가 쉽게 떨어진다.\n- 기존 러닝 크루는 규모가 크고 시간이 맞지 않는다.\n\n## 핵심 기능 후보\n1. 동네·시간대 기준 러닝 메이트 찾기\n2. 러닝 약속 만들기와 참여\n3. 함께 달린 기록 남기기\n\n## 범위 밖\n- 유료 코칭, 대회 접수\n\n## 가정\n- 가정: 사용자는 주 2~3회 저녁 시간에 달린다.\n"),
  write(P + "/_research/brief.md", "# 조사 브리핑\n\n서비스 요약은 ../service_context.md 를 따른다. 조사 담당은 MVP 범위와 첫 만남의 안전을 특히 살핀다.\n"),
] + result(t1_text, 0.042, "BRIEF")

t2_text = """조사를 마쳤어요. 담당자 다섯 명의 메모는 `<slug>-plan/_research/`에 있어요.

**흐름별 화면 목록 (MVP 11개)**

| 흐름 | 화면 | 목적 |
|---|---|---|
| onboarding | 01-welcome | 서비스 소개와 시작 |
| onboarding | 02-verify | 휴대폰 본인 인증 |
| onboarding | 03-profile | 동네·시간대·페이스 입력 |
| match | 01-home | 추천 메이트와 근처 약속 |
| match | 02-run-detail | 약속 상세와 참여 |
| match | 03-create-run | 러닝 약속 만들기 |
| match | 04-chat | 참여자 대화 |
| record | 01-history | 함께 달린 기록 |
| record | 02-review | 함께 달린 사람 후기 |
| my | 01-mypage | 내 정보와 설정 |
| my | 02-report | 신고하기 |

**의견이 갈린 점**: 성장 담당은 첫 러닝 뒤 친구 초대를 넣자고 했고, 운영 담당은 신고 기능이 먼저라고 했어요. 둘 다 MVP에 넣었어요.

이 화면 목록으로 기획서를 작성할까요?"""

turn2 = [
  text("브리핑을 확정했어요. 이제 전략, UX 리서치, UX 설계 담당이 차례로 조사해요."),
  agent("service-strategy-planner", "전략 메모 작성"),
  text("브리핑을 읽고 MVP 범위와 위험을 정리하고 있어요.", True),
  write(P + "/_research/strategy.md", "# 전략 메모\n\n## MVP 범위\n- 넣을 것: 메이트 찾기, 약속, 기록\n- 뺄 것: 유료 코칭\n", True),
  agent("service-ux-researcher", "페르소나와 시나리오 정리"),
  write(P + "/_research/ux-research.md", "# UX 리서치 메모\n\n## 페르소나\n- 지수(29): 퇴근 후 달리고 싶지만 혼자는 지루하다.\n", True),
  agent("service-ux-designer", "흐름과 화면 목록 설계"),
  write(P + "/_research/ux-design.md", "# UX 설계 메모\n\n## 흐름\n| 키 | 이름 |\n|---|---|\n| onboarding | 시작하기 |\n| match | 메이트 찾기 |\n| record | 기록 |\n| my | 내 정보 |\n", True),
  text("성장 담당과 운영 담당이 동시에 조사하고 있어요."),
  agent("service-growth-planner", "성장 장치 제안"),
  agent("service-ops-planner", "운영 정책 정리"),
  write(P + "/_research/growth.md", "# 성장 메모\n\n- 첫 러닝 뒤 친구 초대 화면을 보여 준다.\n", True),
  write(P + "/_research/ops.md", "# 운영 메모\n\n- 신고와 차단을 MVP에 넣는다. [법무 확인 필요] 위치 정보 보관 기간\n", True),
] + result(t2_text, 0.318, "RESEARCH")

screens = [("onboarding", "01-welcome", "서비스 소개"), ("onboarding", "02-verify", "본인 인증"), ("match", "01-home", "홈"), ("match", "02-run-detail", "약속 상세")]
turn3 = [text("화면 목록을 확정했어요. 작성 담당이 공통 기반 문서부터 쓰고 있어요."), agent("service-writer", "foundation 묶음 작성")]
for name, title in [("overview", "개요"), ("persona", "페르소나"), ("strategy", "전략"), ("metrics", "지표"), ("glossary", "용어"), ("policy", "정책"), ("voice-tone", "말투")]:
    turn3.append(write(P + "/foundation/" + name + ".md", "# " + title + "\n\n(연습 모드에서 만든 예시 문서다.)\n", True))
turn3.append(text("흐름마다 화면 기획서를 동시에 쓰고 있어요."))
for flow in ["onboarding", "match"]:
    turn3.append(agent("service-writer", flow + " 흐름 화면 작성"))
for flow, key, title in screens:
    turn3.append(write(P + "/screen/" + flow + "/" + key + ".md", "# " + key[:2] + " " + title + "\n- 흐름: " + flow + " · MVP: 예\n\n## 목적\n(연습 모드 예시)\n\n## 구성 요소\n| 영역 | 요소 | 내용 |\n|---|---|---|\n| 상단 | 제목 | " + title + " |\n", True))
turn3 += [
  agent("service-writer", "shell·ia 작성"),
  write(P + "/shell.md", "# 앱 공통 틀\n\n## 내비게이션\n| 탭 | 첫 화면 |\n|---|---|\n| 홈 | match/01-home |\n| 기록 | record/01-history |\n| 내 정보 | my/01-mypage |\n", True),
  write(P + "/ia.md", "# 정보 구조\n\n## 흐름 목록\n| 키 | 이름 | 화면 수 |\n|---|---|---|\n| onboarding | 시작하기 | 3 |\n| match | 메이트 찾기 | 4 |\n", True),
  text("검증 담당이 기획서끼리 맞는지 확인하고 있어요."),
  agent("service-consistency-qa", "정합성 검증"),
  write(P + "/_qa/report.md", "# 검증 결과: PASS\n- 점검한 화면 수: 4 · 문제 수: 0\n", True),
] + result("기획서를 모두 작성했고 검증도 통과했어요.\n\n- 공통 기반 문서 7개: `<slug>-plan/foundation/`\n- 화면 기획서: `<slug>-plan/screen/`\n- 정보 구조: `<slug>-plan/ia.md`\n- 검증 결과: `<slug>-plan/_qa/report.md` (PASS)\n\n다음 단계로 '스펙 만들기'나 '화면 시안 만들기'를 쓸 수 있어요.", 0.871, "DONE")

out = pathlib.Path(__file__).with_name("build-service-plan.json")
out.write_text(json.dumps({"note": "연습 모드 녹화본. make_mock.py 가 만든다.", "turns": [turn1, turn2, turn3]}, ensure_ascii=False, indent=1), encoding="utf-8")
print("녹화본 저장:", out, "턴", 3, "메시지", len(turn1) + len(turn2) + len(turn3))

# ── 아이디어 제안받기 녹화본 ──
I = P + "/ideate/<run>"
roles = [("service-strategy-planner", "strategy.md", "동네 러닝 코스 추천"), ("service-ux-researcher", "ux-research.md", "첫 만남 전 짧은 소개 카드"),
         ("service-ux-designer", "ux-design.md", "약속 상세에서 바로 길찾기"), ("service-growth-planner", "growth.md", "함께 달린 기록 공유 카드"),
         ("service-ops-planner", "ops.md", "약속 장소 안전 등급 안내")]
idea_text = """아이디어 5개 묶음과 우선순위를 정리했어요. 전체 내용은 `<slug>-plan/ideate/<run>/ideas.md`에 있어요.

**TOP3**
1. **첫 만남 전 짧은 소개 카드** (P1 · 효과 상 · 노력 하): 약속 상세에 참여자의 한 줄 소개와 평균 페이스를 보여 줘요.
2. **함께 달린 기록 공유 카드** (P1 · 효과 상 · 노력 중): 러닝이 끝나면 함께 달린 기록을 이미지로 공유해요.
3. **약속 상세에서 바로 길찾기** (P2 · 효과 중 · 노력 하): 모임 장소를 지도 앱으로 바로 열어요.

어떤 아이디어를 기획서에 반영할까요? 번호로 골라 주세요. 지금은 보류하려면 "보류"라고 답해 주세요."""
ideate1 = [init(), text("기획서를 읽고 아이디어 브리핑을 쓰고 있어요."),
  write(I + "/brief.md", "# 아이디어 브리핑\n\n집중할 영역: 서비스 전체\n"),
  text("전문가 다섯 명이 서로의 의견을 보지 않고 동시에 아이디어를 내고 있어요.")]
for kind, f, t in roles:
    ideate1.append(agent(kind, "아이디어 모드: " + t))
for kind, f, t in roles:
    ideate1.append(write(I + "/" + f, "# 아이디어\n\n## " + t + "\n- 해결하는 문제: (연습 모드 예시)\n", True))
ideate1 += [write(I + "/ideas.md", "# 아이디어 우선순위\n\n| 순위 | 아이디어 | 효과 | 노력 |\n|---|---|---|---|\n| P1 | 첫 만남 전 짧은 소개 카드 | 상 | 하 |\n| P1 | 함께 달린 기록 공유 카드 | 상 | 중 |\n| P2 | 약속 상세에서 바로 길찾기 | 중 | 하 |\n")] + result(idea_text, 0.512, "IDEAS")
ideate2 = [text("고른 아이디어를 기록하고 기획서에 반영하고 있어요."),
  write(I + "/decision.md", "# 결정\n\n- 반영: 1, 2\n- 보류: 3\n"),
  agent("service-writer", "수정 묶음: 소개 카드·공유 카드 반영"),
  write(P + "/screen/find-run/02-run-detail.md", "# 02 약속 상세\n\n(연습 모드: 소개 카드를 더한 예시)\n", True),
  agent("service-consistency-qa", "정합성 검증"),
  write(I + "/qa.md", "# 검증 결과: PASS\n")] + result("아이디어 2개를 기획서에 반영했어요.\n\n- 고친 파일: `<slug>-plan/screen/find-run/02-run-detail.md`\n- 결정 기록: `<slug>-plan/ideate/<run>/decision.md`\n- 검증: PASS", 0.684, "DONE")
out2 = pathlib.Path(__file__).with_name("build-service-ideate.json")
out2.write_text(json.dumps({"note": "연습 모드 녹화본. make_mock.py 가 만든다.", "turns": [ideate1, ideate2]}, ensure_ascii=False, indent=1), encoding="utf-8")
print("녹화본 저장:", out2, "턴", 2)

# ── 사업기획서 쓰기 녹화본 ──
B = "<slug>-business"
k_text = """킥오프 자료를 정리했어요. `<slug>-business/_work/planner.md`에 과제 분해와 가치 제안 초안이 있어요.

**가치 제안 초안**: 혼자 달리다 그만두는 직장인에게, 시간과 페이스가 맞는 이웃을 이어 줘서 꾸준히 달리게 한다.

**빠진 핵심 질문**
1. 손익분기 목표 기간: 24개월을 추천해요.
2. 수익 모델: 첫해는 무료로 사용자를 모으고, 2년 차에 제휴 광고를 붙이는 것을 추천해요.

이대로 조사를 시작할까요?"""
biz1 = [init(), text("사업기획서를 시작할게요. 입력하신 내용을 브리핑으로 정리하고 있어요."),
  tool("Bash", {"command": "mkdir -p " + B + "/_work"}),
  write(B + "/_work/brief.md", "# 브리핑\n\n- 테마: (연습 모드 예시)\n"),
  agent("business-planner", "과제 분해와 가치 제안"),
  write(B + "/_work/planner.md", "# 기획 메모\n\n## 핵심 질문\n1. 사용자가 두 번째 러닝까지 이어지는가\n", True)] + result(k_text, 0.21, "KICKOFF")
d_text = """조사와 실행 계획을 마쳤어요.

**핵심 발견**
1. 러닝 인구는 늘고 있지만 혼자 달리는 사람의 지속률이 낮아요 (research.md).
2. 동네 기반 매칭 서비스는 아직 뚜렷한 강자가 없어요 (research.md).
3. 기존 앱 사용자를 옮겨 오면 획득 비용을 크게 줄일 수 있어요 (data.md).

**손익분기 추정**: 가정대로라면 26개월 차예요. 목표 24개월보다 2개월 늦어요.

**5축 점수**: 시장성 4 · 차별성 3 · 수익성 2 · 실현성 4 · 리스크 대응력 3

이 방향으로 본문을 쓸까요?"""
biz2 = [text("분석, 리서치, 데이터 분석, 실현 가능성 담당 네 명이 동시에 조사하고 있어요.")]
for kind, f in [("business-analyst", "analysis.md"), ("business-researcher", "research.md"), ("business-data-analyst", "data.md"), ("business-feasibility", "feasibility.md")]:
    biz2.append(agent(kind, f.replace(".md", "") + " 메모 작성"))
biz2.append(tool("WebSearch", {"query": "국내 러닝 인구 통계"}, True))
for f in ["analysis.md", "research.md", "data.md", "feasibility.md"]:
    biz2.append(write(B + "/_work/" + f, "# " + f + "\n\n(연습 모드 예시)\n", True))
biz2 += [agent("business-execution-planner", "실행 계획과 재무 추정"), write(B + "/_work/execution.md", "# 실행 계획\n\n(연습 모드 예시)\n", True),
  agent("business-stakeholder", "의사결정자 관점 검토"), write(B + "/_work/stakeholder.md", "# 이해관계자 검토\n\n(연습 모드 예시)\n", True)] + result(d_text, 1.42, "DRAFT")
plan_doc = "# 동네 러닝 메이트 사업기획서\n\n<!-- SECTION:01_summary -->\n## 1. 한눈에 보기\n시범 사업 예산 승인을 요청한다. (연습 모드 예시)\n<!-- /SECTION -->\n\n<!-- SECTION:10_final -->\n## 10. 최종 요약과 의사결정 요청\n판정: 조건부 추진\n<!-- /SECTION -->\n"
biz3 = [text("작성 담당이 본문을 쓰고 있어요."), agent("business-writer", "본문 작성"),
  write(B + "/businessplan/<slug>.md", plan_doc, True),
  agent("business-reviewer", "최종 검토"),
  write(B + "/_work/review.md", "# 검토 결과: 통과\n"),
  agent("business-writer", "최종 요약 작성")] + result("사업기획서를 완성했어요.\n\n- 본문: `<slug>-business/businessplan/<slug>.md`\n- 판정: 조건부 추진\n- 남은 [미정]: 3건\n\n다음 단계로 '보고서로 바꾸기'를 쓸 수 있어요.", 1.95, "DONE")
out3 = pathlib.Path(__file__).with_name("build-business-plan.json")
out3.write_text(json.dumps({"note": "연습 모드 녹화본. make_mock.py 가 만든다.", "turns": [biz1, biz2, biz3]}, ensure_ascii=False, indent=1), encoding="utf-8")
print("녹화본 저장:", out3, "턴", 3)

# ── 제안서 쓰기 녹화본 ──
Q = "<slug>-business"
pk = """킥오프 자료를 정리했어요. RFP 요구사항 12개를 기능 7개, 비기능 3개, 관리 2개로 나눴어요.

**배점이 큰 항목과 공략 포인트**
1. 수행 방안(40점): 걷기 리워드 앱 운영 경험을 구체적인 수치로 보여 줘야 해요.
2. 관리 방안(30점): 단계별 검수 기준과 품질 관리 계획이 필요해요.

**빠진 입력**: 투입 인력 단가가 없어요. 소프트웨어 기술자 노임단가 기준을 추천해요.

이대로 조사를 시작할까요?"""
pr1 = [init(), text("제안서를 시작할게요. RFP 요구사항을 정리하고 있어요."),
  tool("Bash", {"command": "mkdir -p " + Q + "/_proposal"}),
  write(Q + "/_proposal/brief.md", "# 제안 브리핑\n\n(연습 모드 예시)\n"),
  agent("business-planner", "제안서 모드: RFP 요구사항 구조화"),
  write(Q + "/_proposal/planner.md", "# RFP 구조화\n\n(연습 모드 예시)\n", True)] + result(pk, 0.24, "KICKOFF")
pd = """조사와 일정·견적을 마쳤어요.

**요구사항 대응**: 완전 대응 10개 · 부분 대응 2개 · 미대응 0개
**견적 합계**: 1억 8,400만 원 (예산 2억 원 안)
**감점 위험**: 오프라인 행사 운영 경험이 없어요.

이 방향으로 본문을 쓸까요?"""
pr2 = [text("네 명이 제안서 모드로 동시에 조사하고 있어요.")]
for kind, f in [("business-analyst", "analysis.md"), ("business-researcher", "research.md"), ("business-data-analyst", "data.md"), ("business-feasibility", "feasibility.md")]:
    pr2.append(agent(kind, "제안서 모드: " + f.replace(".md", "")))
for f in ["analysis.md", "research.md", "data.md", "feasibility.md"]:
    pr2.append(write(Q + "/_proposal/" + f, "# " + f + "\n\n(연습 모드 예시)\n", True))
pr2 += [agent("business-execution-planner", "제안서 모드: 단계 구성과 견적"), write(Q + "/_proposal/execution.md", "# 일정과 견적\n\n(연습 모드 예시)\n", True),
  agent("business-stakeholder", "제안서 모드: 평가위원 관점"), write(Q + "/_proposal/stakeholder.md", "# 평가위원 관점\n\n(연습 모드 예시)\n", True)] + result(pd, 1.31, "DRAFT")
prop_doc = "# OO시 걷기 활성화 앱 구축 제안서\n\n<!-- SECTION:01_summary -->\n## 1. 제안 요약\n(연습 모드 예시)\n<!-- /SECTION -->\n\n<!-- SECTION:03_requirements -->\n## 3. 요구사항 대응\n| RFP 요구사항 | 우리의 대응 | 근거 |\n|---|---|---|\n| R-01 회원 가입 | 휴대폰 본인 인증 | 기존 앱 운영 |\n<!-- /SECTION -->\n\n<!-- SECTION:10_final -->\n## 10. 최종 요약\n대응률 100%\n<!-- /SECTION -->\n"
pr3 = [text("작성 담당이 제안서 본문을 쓰고 있어요."), agent("business-writer", "제안서 모드: 본문 작성"),
  write(Q + "/proposal/<slug>.md", prop_doc, True), agent("business-reviewer", "제안서 모드: RFP 정합성 검토"),
  write(Q + "/_proposal/review.md", "# 검토 결과: 통과\n")] + result("제안서를 완성했어요.\n\n- 본문: `<slug>-business/proposal/<slug>.md`\n- 요구사항 대응률: 100% (부분 대응 2개 포함)\n- 견적 합계: 1억 8,400만 원\n\n다음 단계로 '보고서로 바꾸기'를 쓸 수 있어요.", 1.88, "DONE")
out4 = pathlib.Path(__file__).with_name("build-business-proposal.json")
out4.write_text(json.dumps({"note": "연습 모드 녹화본. make_mock.py 가 만든다.", "turns": [pr1, pr2, pr3]}, ensure_ascii=False, indent=1), encoding="utf-8")
print("녹화본 저장:", out4, "턴", 3)

# ── 스펙 만들기 녹화본 ──
C = "<slug>-context"
c1_text = """기획서를 분석해서 작업 계획을 `<slug>-context/_meta/dispatch.md`에 저장했어요.

**대상**: 사용자 앱(app)
**영역 5개**: account, run, record, safety, notification
**흐름 7개, 화면 21개**
**비동기 작업 후보 2개**: 러닝 리마인드 알림, 미확인 기록 자동 마감

**정해야 할 결정**
1. 로그인 방식: 휴대폰 본인 인증 + 카카오 로그인을 추천해요.
2. 위치 정보 보관 기간: 약속이 끝나고 30일 뒤 삭제를 추천해요.

이 범위로 스펙을 작성할까요?"""
sp1 = [init(), text("기획서를 읽고 스펙 작업 계획을 세우고 있어요."), agent("context-input-analyst", "기획서 분석과 작업 계획"),
  tool("Read", {"file_path": "<slug>-plan/ia.md"}, True),
  write(C + "/_meta/dispatch.md", "# 작업 계획\n\n(연습 모드 예시)\n")] + result(c1_text, 0.38, "SCOPE")
sp2 = [text("정보 구조 담당과 데이터베이스 담당이 동시에 쓰고 있어요."), agent("context-ia-writer", "app 정보 구조"), agent("context-db-writer", "전 영역 데이터")]
sp2 += [write(C + "/frontend/app/ia.md", "# app 정보 구조\n\n(연습 모드 예시)\n", True), write(C + "/frontend/app/runtime.md", "# app 런타임\n", True)]
for a in ["account", "run", "record"]:
    sp2.append(write(C + "/backend/db/" + a + ".md", "# " + a + " 데이터\n", True))
sp2 += [agent("context-policy-api-writer", "app API와 정책")]
for a in ["account", "run", "record"]:
    sp2 += [write(C + "/backend/api/app/" + a + ".md", "# app " + a + " API\n", True), write(C + "/backend/policy/" + a + ".md", "# " + a + " 서버 정책\n", True)]
sp2 += [text("화면 담당이 흐름마다 동시에 쓰고, 잡 담당이 비동기 작업을 쓰고 있어요."), agent("context-screen-writer", "find-run 흐름 화면"), agent("context-job-writer", "run 영역 잡"),
  write(C + "/frontend/app/screen/find-run/01-run-list.md", "# 01 약속 목록\n\n## 디자인 출처\n없음\n", True),
  write(C + "/backend/job/run/run.remind-job.md", "# run.remind-job\n", True),
  agent("context-consistency-qa", "정합성 검증"), write(C + "/_qa/report.md", "# 검증 결과: PASS\n")]
sp2 += result("스펙을 모두 만들었고 검증도 통과했어요.\n\n- 정보 구조·런타임: `<slug>-context/frontend/app/`\n- 데이터·API·정책: `<slug>-context/backend/`\n- 화면 스펙: `<slug>-context/frontend/app/screen/`\n- 검증: PASS\n\n다음 단계로 '화면 시안 만들기'나 앱·서버 코드 만들기를 쓸 수 있어요.", 2.41, "DONE")
out5 = pathlib.Path(__file__).with_name("build-context.json")
out5.write_text(json.dumps({"note": "연습 모드 녹화본. make_mock.py 가 만든다.", "turns": [sp1, sp2]}, ensure_ascii=False, indent=1), encoding="utf-8")
print("녹화본 저장:", out5, "턴", 2)

# ── 화면 시안 만들기 녹화본 ──
G = "<slug>-design"
HEAD = """<!doctype html>
<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>{t}</title>
<link rel="stylesheet" href="../../../seed/css/all.css"><link rel="stylesheet" href="../../../seed-ext/css/ext.css"><link rel="stylesheet" href="../../../brand.css">
<style>html,body{{margin:0;background:var(--seed-color-bg-layer-basement)}}.frame{{width:390px;min-height:844px;margin:0 auto;background:var(--seed-color-bg-layer-default);display:flex;flex-direction:column;font-family:-apple-system,"Apple SD Gothic Neo",sans-serif}}
.top{{padding:var(--seed-dimension-x4) var(--seed-dimension-spacing-x-global-gutter) var(--seed-dimension-x2)}}.body{{flex:1;padding:0 var(--seed-dimension-spacing-x-global-gutter);display:flex;flex-direction:column;gap:var(--seed-dimension-x3)}}
.meta{{color:var(--seed-color-fg-neutral-muted);font-size:var(--seed-font-size-t3)}}</style></head><body><div class="frame">"""
FOOT = "</div></body></html>"
card = lambda title, meta: f'<article class="seed-x-surface seed-x-surface--tone_layer"><strong>{title}</strong><div class="meta">{meta}</div></article>'
list_html = HEAD.format(t="01 약속 목록") + """<div class="top"><h1 class="seed-text seed-text--textStyle_screenTitle">근처 러닝 약속</h1></div><div class="body">""" + \
  card("한강 저녁 5km 같이 뛰어요", "오늘 19:30 · 망원 · 3/5명") + card("출근 전 가볍게 3km", "내일 07:00 · 합정 · 2/4명") + card("주말 10km 페이스 6분", "토 08:00 · 상암 · 4/5명") + \
  """</div><div class="seed-x-cta-dock seed-x-cta-dock--placement_overlay"><button class="seed-action-button seed-action-button--variant_brandSolid seed-action-button--size_large seed-action-button--size_large-layout_withText">약속 만들기</button></div>""" + FOOT
detail_html = HEAD.format(t="02 약속 상세") + """<div class="top"><h1 class="seed-text seed-text--textStyle_screenTitle">한강 저녁 5km 같이 뛰어요</h1></div><div class="body">""" + \
  card("오늘 19:30 · 망원 한강공원", "페이스 6분 30초 · 3/5명") + """<div class="seed-x-surface seed-x-surface--tone_weak">사람이 많은 공개 장소에서 만나고, 불편하면 바로 중단해 주세요.</div></div>""" + \
  """<div class="seed-x-cta-dock seed-x-cta-dock--placement_overlay"><button class="seed-action-button seed-action-button--variant_brandSolid seed-action-button--size_large seed-action-button--size_large-layout_withText">신청하기</button></div>""" + FOOT
d1 = [init(), text("원본 화면을 읽고 화면 유형을 정하고 있어요."), tool("Read", {"file_path": "<slug>-plan/ia.md"}),
  write(G + "/_meta/plan.md", "# 화면 계획\n\n| 키 | 유형 |\n|---|---|\n| find-run/01-run-list | list |\n| find-run/02-run-detail | detail |\n")] + \
  result("화면 계획을 세웠어요.\n\n**범위**: find-run 흐름 화면 2개\n**화면 유형**: list(목록), detail(상세)\n**상태 파일**: 목록의 빈 상태는 골격이 달라서 따로 만들어요.\n\n이대로 만들까요?", 0.31, "SCOPE")
d2 = [text("레이아웃 담당이 화면 유형별 골격을 잡고 있어요."), agent("resource-designer", "list·detail 골격"),
  write(G + "/layout/list.md", "# list\n", True), write(G + "/layout/index.md", "# 레이아웃\n\n| 유형 | 화면 수 |\n|---|---|\n| list | 1 |\n| detail | 1 |\n", True),
  text("화면 디자인 담당이 find-run 흐름을 그리고 있어요."), agent("screen-designer", "find-run 흐름 화면"),
  write(G + "/screen/app/find-run/01-run-list.html", list_html, True), write(G + "/screen/app/find-run/02-run-detail.html", detail_html, True),
  tool("Bash", {"command": "python3 <slug>-design/_tools/seed_check.py <slug>-design --gallery"}),
  write(G + "/_qa/report.md", "# seed 검사\n\nseed 검사: 화면 2개 · 실패 0건 · 참고 0건\n")] + \
  result("화면 시안 2개를 만들었고 seed 검사도 통과했어요.\n\n- 화면: `<slug>-design/screen/app/find-run/`\n- 모아 보기: `<slug>-design/screen/app/_review/index.html`\n- 검사: 실패 0건", 1.12, "DONE")
out6 = pathlib.Path(__file__).with_name("build-screen-design.json")
out6.write_text(json.dumps({"note": "연습 모드 녹화본. make_mock.py 가 만든다.", "turns": [d1, d2]}, ensure_ascii=False, indent=1), encoding="utf-8")
print("녹화본 저장:", out6, "턴", 2)

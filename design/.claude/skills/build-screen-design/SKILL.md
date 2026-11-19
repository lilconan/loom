---
name: build-screen-design
description: 스펙이나 서비스 기획서의 화면을 seed 디자인 시스템으로 HTML 화면 시안을 만든다. "화면 뽑아줘", "목업 만들어줘", "최종 화면 뽑아줘", build design 에 쓴다. 결과물은 현재 폴더의 <slug>-design/screen/ 아래 HTML이다.
---

# build-screen-design

화면 시안을 만든다. 너(메인)는 지휘만 한다. 레이아웃 골격은 `resource-designer`, 화면은 `screen-designer`가 만든다. 메인이 직접 쓰는 파일은 `<slug>-design/_meta/plan.md`와 `_qa/report.md`, 그리고 스펙의 `## 디자인 출처` 줄뿐이다.

## 준비된 것 (디자인 폴더 `<slug>-design/`)

호출자(스튜디오)가 미리 만들어 둔다. 없으면 멈추고 알린다.

```
<slug>-design/
├── seed/css/all.css      seed 토큰과 컴포넌트 (고치지 않는다)
├── seed/catalog.md       쓸 수 있는 클래스 목록. 여기 없는 seed- 클래스는 없다
├── seed-ext/css/ext.css  seed 에 없는 형태: 하단 탭바, 하단 버튼 독, 카드 표면, 숫자+라벨
├── brand.css             브랜드 색 (seed 기본 주황 → 프로젝트 색)
├── icon/*.svg            Lucide 아이콘
└── _tools/seed_check.py  검사기
```

## 입력

- 원본: 스펙 화면(`<slug>-context/frontend/<target>/screen/`)이 있으면 그것을, 없으면 서비스 기획서 화면(`<slug>-plan/screen/`)을 쓴다. 호출자가 정해 준다.
- 범위: 전체 또는 흐름(flow) 목록
- 화면 크기: 모바일(390×844)

## 결과물

```
<slug>-design/
├── _meta/plan.md                                  화면 목록과 레이아웃 배정
├── layout/<archetype>.md, layout/index.md         화면 유형별 골격
├── screen/<target>/<flow>/<NN-name>.html          화면 시안
├── screen/<target>/<flow>/<NN-name>.state-<key>.html   레이아웃이 달라지는 상태
├── screen/<target>/_review/index.html             전체 화면 모아 보기 (검사기가 만든다)
└── _qa/report.md                                  검사 결과
```

## 단계

### STEP 1. 범위 확인 (확인 지점 SCOPE)

1. 원본의 정보 구조(`ia.md`)와 범위 안의 화면 문서를 읽는다.
2. 화면마다 화면 유형(archetype)을 정한다. 예: `home-feed`, `list`, `detail`, `form`, `status`, `settings`. 같은 골격을 쓰는 화면은 같은 유형으로 묶는다.
3. `_meta/plan.md`를 쓴다: 흐름별 화면 표(키 / 이름 / 유형 / 원본 경로 / 상태 파일 필요 여부), 유형 목록.
4. 사용자에게 보여 준다: 화면 수, 유형 목록과 각 유형의 화면, 레이아웃이 달라져 상태 파일을 따로 만들 화면, 확인할 점(원본에 문구가 없는 화면 등). 확인받는다.

### STEP 2. 레이아웃

`resource-designer`를 1회 부른다 → `layout/<archetype>.md`와 `layout/index.md`.

### STEP 3. 화면

`screen-designer`를 흐름마다 1회, **한 메시지에서 동시에** 부른다. 프롬프트에 디자인 폴더, 원본 화면 경로 목록, 그 흐름의 화면 키와 유형, `layout/` 경로를 적는다.

### STEP 4. 검사와 마무리 (확인 지점 DONE)

1. `python3 <slug>-design/_tools/seed_check.py <slug>-design --gallery`를 실행한다.
2. 실패가 있으면 그 화면의 흐름 담당(`screen-designer`)을 다시 불러 출력의 지적만 고치게 하고, 한 번 더 실행한다.
3. 검사 출력을 `_qa/report.md`로 저장한다.
4. 원본이 스펙이면, 만든 화면마다 스펙의 `## 디자인 출처` 아래 내용을 `없음 — <slug>-design/screen/<target>/<flow>/<NN-name>.html`로 바꾼다.
5. 사용자에게 알린다: 만든 화면 수, 검사 결과, 모아 보기 경로(`screen/<target>/_review/index.html`), 원본에 없어 비워 둔 문구 수.

## 규칙

- 확인 지점에서는 반드시 멈춘다.
- 파일은 `<slug>-design/`(과 4-4의 스펙 줄) 안에만 쓴다. `seed/`와 `seed-ext/`는 고치지 않는다.
- 전문가가 파일 쓰기를 거절당하면 본문을 돌려받아 메인이 원래 경로에 저장한다.

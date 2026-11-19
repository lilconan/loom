# design — 고품질 와이어프레임 저작 플러그인

이 디렉토리는 Claude Code 의 **design 플러그인**이다 — 화면 spec 을 받아 self-contained HTML 화면을 저작하는 스킬·에이전트와, 그 화면이 참조하는 **seed 디자인 시스템 이식본**으로 구성된다. 전체 아키텍처·규약은 [`CLAUDE.md`](CLAUDE.md) 가 권위이고, 이 README 는 `design-resources/` 를 빠르게 훑기 위한 개요다.

## 축 모델 — seed 가 부품을, 프로젝트가 골격을

화면 하나는 **[seed 토큰·컴포넌트] × [레이아웃 아키타입]** 두 축으로 완성된다.

| 축 | 역할 | 저장 위치 |
|---|---|---|
| **seed** | 색·타이포·간격·라운드·elevation·상태 + 컴포넌트 87종 | **공유 이식본** `design-resources/seed/` (read-only) |
| **seed-ext** | seed 에 없는 형태 2종. 같은 문법, 접두사 `seed-x-` | **자체 저작** `design-resources/seed-ext/` |
| **레이아웃 아키타입** | 영역 구성·읽기 순서·상태별 골격·반응형 | **프로젝트 스냅샷** `<project>-design/layout/` |

seed 는 부품을 주지 **화면 구조를 주지 않는다** — 그래서 레이아웃만 프로젝트마다 저작한다. 사전 정의된 골격이 화면의 감각을 덮어쓰지 않도록, 정의를 실제 화면에서 사후에 뽑아내는 모델을 유지한다.

과거의 컨셉(스킨)·모먼트·컴포넌트 세 축은 폐지됐다. seed 이식으로 전부 대체됐고, 특히 컴포넌트를 프로젝트마다 저작하던 경로가 "화면이 비어 보이는" 문제의 직접 원인이었다 — 프로젝트당 2~3개만 저작되고 나머지 요소는 규율이 걸리지 않는 즉석 HTML 로 갔다.

## `design-resources/` — 공유 리소스 (읽기 전용)

```
design-resources/
├─ seed/               ← 디자인 시스템 전체. SEED Design(당근마켓) Apache-2.0 이식본
│  ├─ catalog.md         ← 화면 요소 매칭의 유일한 소스 (_build_catalog.py 산출물)
│  ├─ css/               ← global·base·all(427KiB) + recipes 94. 화면이 <link> 로 소비
│  ├─ spec/              ← 컴포넌트 정의 99 + 원시 스케일 12
│  ├─ docs/              ← 컴포넌트 가이드라인 51 + foundations 25
│  ├─ authoring/         ← seed 자체의 컴포넌트 저작 프로세스 문서 24
│  ├─ _build_catalog.py  ← catalog.md 생성기
│  ├─ _build_gallery.py  ← 렌더 게이트용 갤러리 생성기
│  └─ LICENSE  NOTICE    ← Apache-2.0 제4조 의무
├─ seed-ext/           ← 이 저장소가 seed 문법으로 추가한 것. 접두사 `seed-x-`
│  ├─ css/ext.css        ← seed 토큰만 참조. all.css 뒤에 링크된다
│  ├─ spec/*.yaml        ← seed 와 같은 ComponentSpec 형식
│  └─ NOTICE             ← 자체 저작물임을 명시
├─ icon/               ← ic_*.svg 아이콘 세트
└─ NOTICES.md          ← 이식 범위·상표 주의·seed-ext 구분
```

`init-project-design` 이 프로젝트를 세팅할 때 **CSS 4장(`global`·`base`·`all`·`ext`)과 아이콘**을 복사한다. CSS 를 복사하는 이유는 **경로 안정성**이다 — 이식본은 이 저장소에, 프로젝트는 딴 데 있어서 상대경로 깊이가 프로젝트마다 달라진다. 프로젝트 안에 두면 화면에서 항상 `../../../seed/css/all.css` 로 고정된다.

자동 전파는 `css/VERSION` 스탬프로 되살린다 — `build-screen-design` STEP 0 이 매 실행마다 대조해 다르면 다시 복사하고, 화면은 `<link>` 로 소비하므로 **이미 렌더된 화면도 재생성 없이 갱신분을 받는다**. 컴포넌트 정의·`catalog.md` 는 복사하지 않는다(브라우저가 아니라 에이전트가 읽는다).

고친 뒤엔 `python3 seed-ext/_verify.py` 로 spec↔CSS 정합을 확인한다.

**`seed-ext/` 추가 기준 🔒 — 근거 2건 이상.** "있으면 좋을 것 같아서"는 넣지 않는다. 지금 2종: `x-dense-row`(밀집 1줄 행) · `x-stat`(값 + 라벨 세로 쌍).

### seed 가 순수 HTML 에서 동작하는 이유

컴파일된 CSS 가 **순수 클래스 API** 다 — React·빌드 도구가 필요 없다.

```html
<button class="seed-action-button
               seed-action-button--variant_neutralSolid
               seed-action-button--size_large
               seed-action-button--size_large-layout_withText">시작하기</button>
```

`font-family: inherit` 하나뿐이라 웹폰트도 싣지 않는다. 렌더 게이트 실측: **외부 네트워크 요청 0**, 총 요청 3개(css 만), 87종 전량 스타일 적용.

### 토큰 모델 (2계층)

- **팔레트 원시값 94개** — `--seed-color-palette-{ramp}-{step}`. 브랜드 색을 바꾸려면 **여기만** 덮으면 된다.
- **시맨틱 105개** — `--seed-color-{bg,fg,stroke,banner}-*`. 팔레트를 참조하는 선언이 146건이라 자동으로 따라온다.

둘을 합쳐 색 변수는 199개다. `carrot` 램프는 10단(100·200·…·900·1000)이다.

치수는 `--seed-dimension-x0_5`~`x16`(19단) + 의미 별칭 6종(`global-gutter`·`between-chips`·`component-default`·`nav-to-title`·`screen-bottom`·`between-text`), 라운드 `--seed-radius-r0_5`~`r6`+`full`, 타이포 `t1`~`t14`(+`-static`).

### 브랜드 색 바꾸기

`init-project-design --main-color <hex>` 를 주면 `<project>-design/brand.css` 한 장이 생긴다. `all.css` **뒤에** 링크해 팔레트 램프만 덮는다. **seed 이식본은 절대 편집하지 않는다** — 업스트림 교체 대상이다.

### seed 업스트림 갱신

`design-resources/seed/` 를 [seed-design](https://github.com/daangn/seed-design) 에서 다시 복사한 뒤 `python3 _build_catalog.py` 를 돌린다. 이식본을 손편집하지 않았으므로 폴더 교체만으로 끝나고, `seed-ext/` 는 영향받지 않는다.

카탈로그의 **정적 렌더 등급·속성 목록·인스턴스 변수**는 전부 `all.css` 에서 재계산되므로, 새 버전에서 생긴 함정도 자동으로 잡힌다.

## 화면 저작 흐름

1. **`/init-project-design --source <dir>`** — `<project>-design/` 폴더 + 아이콘 복사 (+ `--main-color` 면 `brand.css`).
2. (선택) **`/build-screen-sketcher --source <dir>`** — 정식 화면 전에 화면당 N방향 저비용 구조 스케치를 먼저 뽑아 비교한다.
3. **`/build-screen-design --source <dir>`** — 디자인 소스 없는 화면 spec 을 스캔해 `screen-designer` 로 HTML 을 저작하고 spec 의 `## 디자인 출처` 를 승격. 스케치가 있으면 CHECKPOINT 로 참고 여부를 확인한다.
4. **`/build-screen-overview --source <dir>`** — 앱 전체 조망(`_review/`)으로 재조립해 **사람이 눈으로 검수**한다. 3번이 자동으로 호출하지만 따로 돌려도 된다.

정적 검사(`seed_check.py`)가 클래스·토큰·규율 위반을 잡지만 "눈으로 보기에 어떤가"는 못 본다. 4번이 파이프라인에 있는 이유다.

**곁가지(파이프라인 밖, 사람이 필요할 때 호출)** — seed 는 부품과 토큰만 주므로 아래 둘이 나머지를 채운다.

- **`/find-design-assets`** — 아이콘 결손·사진을 무료 소스에서 조달해 `icon/`·`image/graphic/` 에 넣는다. 3번은 조달을 자동화하지 않는다(렌더 중 네트워크 의존을 피한다) — 결손은 FINAL 에 목록으로 나오고, 받은 뒤 `--force --screen <키>` 로 그 화면만 다시 그린다.
- **`/build-brand-asset`** — 3번이 만든 더미 로고를 실제 로고·마스코트·일러스트로 고도화한다. 방향 N개를 뽑아 사람이 하나를 고르면 전 유형이 그 방향으로 확정된다.

전체 스킬·에이전트 목록과 프로젝트 폴더 구조는 [`CLAUDE.md`](CLAUDE.md) 참조.

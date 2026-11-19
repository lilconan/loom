# Claude Skills — Design

고품질 **와이어프레임**을 뽑는 Claude Code 스킬 모음.

## 무엇이 어디에 있나

디자인 시스템은 **`design-resources/seed/` 하나**다. SEED Design(당근마켓, Apache-2.0)을 원본 그대로 이식했다 — 색·타이포·간격·라운드·상태·컴포넌트 87종이 이미 컴파일된 CSS 로 들어 있고, 순수 클래스 API 라 React 없이 정적 HTML 에서 그대로 쓴다.

**그래서 이 카테고리가 저작하는 축은 레이아웃 하나뿐이다.** seed 는 부품을 주지 화면 구조를 주지 않는다.

```
design-resources/
  seed/            ← 디자인 시스템 전체 (read-only 이식본, 손편집 금지)
    catalog.md       ← 화면 요소 매칭의 유일한 소스. _build_catalog.py 산출물
    css/             ← global·base·all + recipes 94. 화면이 <link> 로 소비
    spec/            ← 컴포넌트 정의 99 + 원시 스케일 12 (치수·배리언트·사용 규칙)
    docs/            ← 컴포넌트 가이드라인 51 + 그 외 22 (foundations 13 · color 3 · iconography 3 · design-token 2 · 색인 1)
    authoring/       ← seed 자체의 컴포넌트 저작 프로세스 문서
    LICENSE NOTICE   ← Apache-2.0 제4조 의무
  seed-ext/        ← 이 저장소가 seed 문법으로 추가한 것. 클래스 접두사 `seed-x-`
    css/ext.css      ← seed 토큰만 참조. all.css 뒤에 링크된다
    spec/*.yaml      ← seed 와 같은 ComponentSpec 형식. catalog 가 ⊕ 로 합쳐 방출
  icon/            ← ic_*.svg 공용 아이콘. 프로젝트로 복사해서 쓴다
  NOTICES.md       ← 이식 범위·상표 주의·seed-ext 구분
```

**`seed-ext/` 추가 기준 🔒 — 근거 2건 이상.** "있으면 좋을 것 같아서"는 넣지 않는다. 각 컴포넌트의 CSS 주석과 spec yaml 에 어느 화면이 그 형태를 요구했는지 적는다. 이 기준이 없으면 프로젝트별 컴포넌트 저작으로 되돌아간다 — 그게 이번 전환의 원인이었다.

현재 **6종**: `x-dense-row`(밀집 1줄 행 — seed 의 `list-item` 은 마켓플레이스형 2줄 행이라 중앙 공백 287px 를 만든다) · `x-stat`(값 + 라벨 세로 쌍) · `x-segment`(브랜드색 선택 세그먼트 — `segmented-control` 은 `--segment-index` 런타임이 필요하고 `control-chip` 의 checked 는 `bg-neutral-solid-muted` 하드코딩이라 `brand.css` override 로도 브랜드색이 안 된다) · `x-cta-dock`(하단 고정 액션 독 — `placement` flow/overlay) · `x-tabbar`(모바일 하단 탭바 — seed 는 가이드 문서만 있고 CSS 가 없다) · `x-surface`(중립 카드 표면 — `callout`·`page-banner` 는 기능색 알림이라 대체 불가).

### seed 의 결손 — 근거 누적 중

아래는 실제 화면 저작에서 확인된 결손이다. `seed-ext` 승격 기준은 **근거 2건 이상**이고, 미달인 동안은 화면에서 시맨틱 태그로 즉석 구성하고 `data-gap` 으로 각인한다.

| 결손 | seed 현황 | 근거 | |
|---|---|---|---|
| 하단 고정 CTA 독 | 없다 | carefit · `01-login` · `04-order` · `08-delivery-tracking` = **4건** | **`x-cta-dock` 으로 승격** ✅ |
| 모바일 하단 탭바 | `bottom-navigation` 문서만 있고 CSS 가 없다 | carefit · `02-feed` = **2건** | **`x-tabbar` 으로 승격** ✅ |
| 범용 카드 표면 | `callout`·`page-banner` 는 기능색 알림이라 대체 불가 | carefit · `07-admin-dashboard` = **2건** | **`x-surface` 으로 승격** ✅ |
| 세로 타임라인(스테퍼) | 없다 | `08-delivery-tracking` = 1건 | 대기 |
| 선형 진행률 | `progress-circle` 만 있다 | carefit = 1건 | 대기 |

**근거는 서로 다른 화면이 독립적으로 같은 결손을 만났을 때만 센다** — 한 화면에서 두 번 쓴 것은 1건이다.

**기준을 낮추지 않는 이유** — "있으면 좋을 것 같아서" 넣기 시작하면 프로젝트별 컴포넌트 저작으로 되돌아간다. 그게 이번 전환의 원인이었다.

### 이식본 자체의 결손 — 정의는 있고 CSS 만 없다

위 표가 *화면 저작*에서 발견된 결손이라면, 아래는 **이식본을 대조해서** 나온 것이다(20260904 검수). spec 또는 docs 는 있는데 CSS 가 없어 **클래스가 존재하지 않는다.**

| 결손 | spec | docs | CSS |
|---|---|---|---|
| `divider` | O | O | **X** |
| `alert-dialog` | O | O | **X** |
| `text-button` | O | X | **X** |
| `progress-board` | X | O | **X** |
| `result-section` | X | O | **X** |

**렌더 실패 위험은 0이다** — `catalog.md` 는 CSS 에서 생성되므로 이 5종을 등재하지 않고, `screen-designer` 는 카탈로그에 없는 것을 고를 수 없다.

**원인은 버전 드리프트로 보인다.** `css/VERSION`(`f03ffed2d84c`)만 스탬프가 있고 `spec/`·`docs/` 에는 없어 어느 쪽이 앞선 버전인지 판정할 수 없다. **이식본은 손대지 않는다**(spec·docs 는 업스트림 원본이다) — 업스트림 갱신 때 `spec`·`css`·`recipes`·`docs`·`VERSION` 을 통짜 교체하면서 함께 해소한다.

`spec` 99종 중 CSS 가 없는 24종의 나머지는 정상이다 — 12종은 슬롯으로 흡수됐고(`accordion-item` → `.seed-accordion__item`), 9종은 리네임이다(`top-navigation` → `app-bar`, `typography` → `text`, `tablist` → `tabs`).

`seed-ext/` 를 고치면 **`python3 seed-ext/_verify.py` 를 돌린다.** seed 이식본은 업스트림이 보장하지만 seed-ext 는 우리가 쓴 것이라 아무도 안 본다 — spec 의 슬롯·배리언트가 CSS 에 실재하는지, seed 토큰만 참조하는지, 리터럴이 없는지, CSS 주석에 `근거:` 줄이 있는지를 검사한다.

**프로젝트로 복사하는 것은 CSS 4장(`global`·`base`·`all`·`ext`)과 아이콘뿐이다.** CSS 를 복사하는 이유는 경로 안정성이다 — 이식본은 이 저장소에, 프로젝트는 딴 데 있어서 상대경로 깊이가 프로젝트마다 달라진다. 프로젝트 안에 두면 화면에서 항상 `../../../seed/css/all.css` 로 고정된다.

자동 전파는 `css/VERSION` 스탬프로 되살린다 — `build-screen-design` STEP 0 이 매 실행마다 대조해 다르면 다시 복사하고, 화면은 `<link>` 로 소비하므로 **이미 렌더된 화면도 재생성 없이 갱신분을 받는다**. 컴포넌트 정의·`catalog.md` 는 복사하지 않는다(브라우저가 아니라 에이전트가 읽는다).

## 스킬

| 스킬 | 트리거 | 하는 일 |
|---|---|---|
| `init-project-design` | "프로젝트 디자인 초기화", "design_root 만들어줘" | `<project>-design/` 폴더 생성 + 아이콘 복사 + (`--main-color` 줬을 때만) `brand.css`. 게이트 없음 — 창작 판단이 없다. |
| `build-screen-sketcher` | "스케치 뽑아줘", "구도 스케치 먼저" | (선택) 정식 화면 전에 화면당 N방향 저비용 구조 와이어프레임을 `_sketches/<NN-name>/direction-*.html` 로 생성. `screen-sketcher` 는 디자인 시스템을 참조하지 않는다 — 구조만 본다. 생성만 하고 끝(선택은 사람이). |
| `build-screen-design` | "화면 뽑아줘", "목업 만들어줘" | **주 오케스트레이터.** spec 스캔 → 확정 게이트 → 레이아웃 선제작 → 화면 **전량 병렬 렌더** → `seed_check` → 조망 생성 → `## 디자인 출처` 승격. 소스 2모드(context `frontend/**` / plan-service `ia.md`+`screen/`). |
| `build-screen-overview` | "리뷰 만들어줘", "프로토타입 만들어줘" | 생성된 화면들을 앱 전체 조망 3종(`wireframe-flow`·동작하는 `prototype`·`index` 뷰어)으로 `screen/<target>/_review/` 에 재조립. |
| `build-claude-design` | "클로드디자인으로 만들어줘", "claude design 으로 이식", "에디터에서 편집하게 해줘" | 완성 화면 HTML 을 Claude Design 프로젝트로 이식한다 — `scripts/html_to_dc.py` 로 편집 가능한 `.dc.html` 결정론 변환(충실도 검증) → **디자인시스템 선택 게이트**(default 폴백 금지 — 바인딩은 `create_project` 시점에만 정해지고 이후 바꿀 도구가 없다) → 대용량 자산은 컨텍스트를 통과하지 않는 경로로 업로드 → 정적 404 예측 + 대표 렌더 검수. 재실행은 `_claude-design.json` 델타로 멱등. |
| `add-layout` | "레이아웃 추가해줘", "○○ 화면 유형 만들어줘" | 화면 유형 골격 1개를 사람 검토로 저작·고도화. seed 가 주지 않는 유일한 축이라 이 스킬이 남아 있다. |
| `build-brand-asset` | "로고 만들어줘", "마스코트 만들어줘", "일러스트 만들어줘" | 더미 로고를 실제 브랜드 자산으로 고도화하고 마스코트·일러스트를 신규 저작한다. 방향 N개 draft → 사람이 **방향 하나** 선택 → final 이 전 유형을 그 방향으로 확정. 브리프는 `brand.css`·seed 팔레트에서 해소한다(seed 는 브랜드 자산을 주지 않는다). |
| `find-design-assets` | "아이콘 찾아줘", "무료 이미지 다운로드", "사진 조달해줘" | 자산 1건 즉석 조달 — 무료 아이콘(API 키 불필요) 또는 무료 사진(키 있으면 Unsplash, 없으면 Openverse)을 `design_root/{icon,image/graphic}/` 로 받는다. `build-screen-design` 은 자동 호출하지 않는다(§ 자산 조달). |

## 에이전트

| 에이전트 | 호출 시점 | 작업 단위 |
|---|---|---|
| `screen-designer` | `build-screen-design` STEP 7 (화면마다 병렬) | 화면 1개. **seed 클래스 조립기** — `catalog.md` 에서 부품을 고르고 레이아웃 골격 위에 올린다. 스타일을 발명하지 않는다. |
| `screen-sketcher` | `build-screen-sketcher` STEP 3 (방향마다) | 화면 1개의 방향 1개. `screen-designer` 와 정반대 페르소나 — 디자인 시스템 무참조, 중립 회색조로 구조만 잡는다. |
| `resource-designer` | `build-screen-design` STEP 6·8 (아키타입마다 병렬) | 레이아웃 아키타입 1개. 화면 근거에서 12섹션 골격을 증류한다. |
| `design-reference-researcher` | `build-screen-design` (opt-in) | 화면 유형 1개. 통용 UI/UX 패턴을 웹 조사해 브리프를 반환(파일 미저작, 화면에 자동 주입 안 됨 — 사람 참고용). |
| `brand-asset-designer` | `build-brand-asset` (유형마다 병렬) | 자산 유형 1개(logo/mascot/illustration). 외부 이미지 API 없이 SVG 를 직접 저작한다 — 치수·앱아이콘 불변식의 유일한 정의처. |
| `asset-fetcher` | `find-design-assets` (요청마다) | 조달 요청 1건. 무료 아이콘·사진을 호출자가 넘긴 프로젝트 경로에만 저장하고, 공유 `design-resources/` 는 읽기 전용으로 둔다. |

## 화면 저작의 핵심 규율

**매칭 소스는 `seed/catalog.md` 하나** — 거기 없는 `.seed-*` 클래스는 존재하지 않는다. 지어내면 스타일이 통째로 빠진 채 렌더되고, 그 실패는 조용하다.

**단, 검사기의 유효성 근거는 카탈로그가 아니라 CSS 다 🔒** — 검사기와 저작 에이전트가 같은 문서를 믿으면 그 문서가 틀렸을 때 **검사가 통과한다**(실측: 카탈로그가 허위 루트 클래스 12종을 제시했고, 화면 5장이 "위반 0" 으로 보고됐다). 카탈로그는 *무엇을 고를지* 안내하고, `seed_check` 는 *CSS 에 규칙이 있는지* 를 본다.

**단독 축과 조합 좌표를 **둘 다** 건다 🔒** — 조합 클래스는 단독을 **대체하지 않고 보완한다.** seed 는 축이 겹칠 때만 달라지는 속성을 조합에 담고, 축 하나로 정해지는 속성은 단독에 남긴다.

| 걸린 것 | 결과 |
|---|---|
| `--size_large` **만** | height·radius 는 오는데 padding **0/0** · font-size **13.3px**(브라우저 기본) |
| `--size_large-layout_withText` **만** | padding·font 는 오는데 **height·border-radius·아이콘 크기가 빠진다** |
| **둘 다** | 52px · padding 20/14 · 18px ✅ |

실측 사고: `text-input__root--variant_outline-size_large` 만 걸어 **입력칸 테두리가 사라졌고**(`box-shadow` 가 단독 쪽에 있다), `checkmark__root--variant_square-tone_brand` 만 걸어 **체크박스 박스가 사라졌다**. 화면 5장에서 21건. `seed_check` 의 `combo-orphan` 이 이걸 잡는다.

**모르는 것은 `data-gap` 으로 남긴다** — spec 근거 없이 정한 값은 `data-gap="<무엇을 발명했나>"` 로 각인한다. **시각 마킹은 하지 않는다** — 화면은 사람이 디자인을 판단하는 대상이라 파선·색 outline 이 렌더를 훼손한다. 발명은 `seed_check` 의 `⚑ gap` 신호와 워커 출력 "가정·확인 필요"로 드러난다. `[미확인]` 항목은 문구를 지어내지 말고 `[<항목> 미확정]` 을 그대로 렌더한다.

**억제 규율은 seed 가 대신한다** — 여백 스케일·타이포 사다리·컴포넌트 치수·상태 전환·elevation·색 대비는 seed 소관이다. `screen-designer` 에 남은 것은 seed 가 못 보는 화면 수준 판단뿐이다: 강조 예산 · 기능색 신호 한정 · 실콘텐츠 밀도 · 데이터 범위 준수 · 초점 밀도 · 양끝 정렬 행.

## 검사 — `build-screen-design/reference/seed_check.py`

의존성·렌더·LLM 0회. 모든 실패 메시지에 수정 힌트가 동봉된다.

| code | 잡는 것 |
|---|---|
| `seed-unknown` | CSS 에 규칙이 없는 클래스 — **조용한 렌더 실패. 가장 심각** |
| `combo-orphan` | 조합 좌표만 걸고 단독 축을 뺐다 — **조합은 단독을 대체하지 않고 보완한다.** 단독이 주던 테두리·높이·아이콘 크기가 빠진다 |
| `axis-unknown` | 베이스는 실재하나 그 모디파이어가 없다(없는 축·값, 또는 조합 좌표를 쪼갬). 실재하는 모디파이어를 함께 보여준다 |
| `viewport-unit` | seed 가 vw/vh 로 치수를 잡는 오버레이 5종을 mobile 프레임에서 쓰는데 중화 블록이 없다 — 오버레이가 프레임을 넘쳐 잘린다 |
| `seed-combo-missing` | 조합 좌표 누락 — 패딩·폰트가 빠진다 |
| `token-unknown` | `all.css` 에 선언 없는 `var(--seed-*)` |
| `raw-value` | 리터럴 hex·px(뷰포트 프레임·프레임 배경 `html,body`·`.icon`·`@font-face` 면제) |
| `remote-url` | 원격 리소스 — self-contained 위반 |
| `screen-title` | `<h1>` 이 0개이거나 2개 이상 |
| `emphasis-budget` | `brandSolid`·`criticalSolid` 가 화면당 1개 초과 |
| `rainbow` | 기능색 tone 3종 이상 동시 사용 |
| `seed-missing-link` | `all.css` 미링크 — 모든 클래스가 무효 |
| `ext-missing-link` | `seed-x-*` 를 쓰는데 `ext.css` 미링크 — 그 컴포넌트만 통째로 무효 |
| `slot-orphan` | 슬롯만 걸고 `__root` 를 빠뜨림 — 컨테이너 스타일이 빠진다 |
| `axis-orphan` | 모디파이어를 걸었는데 같은 요소에 베이스 클래스가 없다 |
| ⚑ `gap`/`coverage` | 발명 값 개수, 사용 컴포넌트 종수. **신호이지 실패가 아니다** |
| `gallery-coverage` | `--gallery` 를 넘겼는데 `_review/` 가 없다 — 조망 생성 전에 검사한 것이다(파이프라인 순서 깨짐). **신호가 아니라 위반** |
| ⚑ `title-tag`/`no-seed` | screenTitle 스텝이 `<h1>` 이 아닌 요소에 걸림 / seed 컴포넌트를 하나도 안 씀. 둘 다 신호 |
| ⚑ `gallery-unshown` | 화면이 쓴 컴포넌트가 `_review/` 조망에 없다(`--gallery` 일 때). 신호 — `_review/` 는 `build-screen-overview` 소관이라 화면 검사를 실패시키지 않는다 |

**검사기를 고치면 `python3 _selftest.py` 를 돌린다 🔒** — 같은 폴더의 자기검사가 15종 각각에 **그 검사가 잡아야 할 입력**을 넣어 발화를 확인하고, 모든 실패 코드에 힌트가 있는지·픽스처가 빠진 코드가 없는지도 본다. 통과하는 화면만 돌려서는 죽은 게이트가 안 보인다 — 실측으로 세 번 당했다(`gallery_check` 가 계산 후 `[]` 반환 · `seed-combo-missing` 이 파일 단위 집계라 형제 하나가 전체를 면제 · `gallery-coverage` 가 힌트 없이 방출). **새 검사를 넣으면 `CASES` 에 케이스도 넣는다** — 안 넣으면 자기검사가 "픽스처 없는 실패 코드"로 잡는다.

**알려진 한계 🔒** — 정적 텍스트 분석의 구조적 사각이다. 검사기가 통과했다고 이것들이 없다는 뜻은 아니다.

- **슬롯 중첩을 못 잡는다** — 한 컴포넌트의 슬롯(`__<slot>`)을 다른 컴포넌트 안에 넣은 경우. 클래스 이름만 보면 둘 다 유효해서 위반이 아니고, 실제로 어느 부모 안에 있는지는 DOM 구조를 봐야 안다. 육안 검수(`_review/`)가 유일한 발견 경로다.
- **시각 품질을 못 본다** — "여백 몇 단계 썼나"는 세지만 "눈으로 보기에 어떤가"는 못 본다. 그래서 `build-screen-overview` 조망이 파이프라인에 있다.
- **잉여 클래스와 렌더 파괴를 구별하지 못한다** — `seed-unknown` 은 둘 다 "가장 심각"으로 보고하지만 실제 시각 영향은 갈린다. 실측: `bottom-sheet__root` 는 형제 슬롯(`__positioner`·`__content`)이 스타일을 다 받아 **무해한 잉여**였고, 같은 형태의 `content-dialog__root` 도 무해했다(그 화면이 깨진 진짜 원인은 `vw` 였다). 반대로 `time-picker__columns` 는 배치가 통째로 사라졌다. **심각도는 렌더로만 판정된다.**

`_review/`·`_sketches/`·`_research/` 하위는 **화면이 아니라 검수·조사 도구**라 검사 대상에서 빠진다(건너뛴 사실은 출력에 명시된다 — 조용히 넘기지 않는다).

**정적 검사 통과는 렌더 확인을 대체하지 않는다 🔒** — 실측: 검사 0건이던 13장 중 2장이 육안으로 깨져 있었다(다이얼로그가 프레임 밖으로 잘림, 휠 피커 3열이 세로로 쏟아짐). 두 원인 모두 클래스는 전부 유효해서 어떤 정적 검사도 걸 수 없었다 — 하나는 seed 의 `vw` 가 프레임을 안 가리킨 것, 하나는 카탈로그 등급이 "배치만 런타임" 을 놓친 것이다. **화면을 냈으면 브라우저로 연다.**

**렌더로 검증할 때 캐시를 의심한다 🔒** — 파일을 고치고 같은 URL 을 다시 열면 브라우저가 이전 응답을 준다. 이 세션에서만 두 번, 고친 결과가 안 보여 "수정이 안 먹었다"고 오판했다(`select-box-group` 3열, `seed-ext` 스타일). **쿼리스트링을 붙여 캐시버스트**하거나 하드 리로드한다 — `?v=2` 한 글자가 잘못된 결론을 막는다.

**정적 검사가 못 보는 층이 있다.** 검사 3종을 전부 통과한 화면이 사람 눈엔 밋밋했던 실측 사고가 이 이식의 출발점이다. 그래서 정적 검사의 역할을 **"사람이 판정할 수 있는 상태의 보증"** 으로 재정의했다 — `build-screen-overview` 조망 생성이 파이프라인에 들어가 있는 이유다.

## 프로젝트 디자인 폴더 — `<project_name>-design/`

산출물은 이 저장소가 아니라 **호출한 프로젝트 쪽**에 쌓인다. `project_root = dirname(<source>)`, `project_name = kebab-lowercase(basename(project_root))`.

```
<project_name>-design/
├── screen/<target>/<flow>/<NN-name>.html      ← 화면 (plan-service 모드면 이름을 plan 에서 verbatim 상속)
│   ├── <NN-name>.state-<key>.html             ← 레이아웃이 달라지는 상태는 파일 분리(갤러리 금지)
│   ├── _sketches/<NN-name>/direction-*.html   ← (선택) 구조 스케치
│   └── _review/                                ← 앱 전체 조망 3종
├── icon/                                       ← init 이 복사한 아이콘 (화면이 보는 유일한 소스)
├── image/{graphic,logo}/                       ← 사진 · 더미 로고
├── layout/<archetype>.md + index.md            ← 이 프로젝트의 유일한 디자인 축
├── brand.css                                   ← (선택) seed 팔레트 램프 override 1장
└── _claude-design.json                         ← (선택) build-claude-design 이 기록한 원격 프로젝트·바인딩
```

- **레이아웃만 프로젝트 스냅샷** — 빈 폴더로 시작해 화면을 그릴 때 채워진다. 컴포넌트는 seed 87종이 담당하므로 프로젝트별로 저작하지 않는다.
- **브랜드 색 변경은 `brand.css` 한 장** — 시맨틱 105개 중 **73개**가 팔레트 원시값 94개를 참조하므로 램프를 덮으면 브랜드 관련 시맨틱이 전부 따라온다. 남는 32개는 리터럴이지만 **전부 당근 고유 색**이라 브랜드색과 무관하다(매너온도 20 · 배너 팔레트 10 · 그 외 2 — 실측 brand 계열 0종). **램프는 전 단계를 덮는다** — `bg-brand-solid` 가 `carrot-700` 을 참조하므로 500·600 만 덮으면 CTA 색이 안 바뀐다. **seed 이식본은 절대 편집하지 않는다.**
- **폰트는 없다** — seed 는 `font-family: inherit` 하나뿐이라 시스템 폰트로 렌더된다.

## 자산 조달

seed 는 부품과 토큰을 주지만 **아이콘 실파일·사진·브랜드 자산은 주지 않는다.** 그래서 세 경로로 채운다.

| 자산 | 어디서 | 자동인가 |
|---|---|---|
| 아이콘 | `init-project-design` 이 공유 `design-resources/icon/` 전량을 `design_root/icon/` 로 복사 | 자동(init 1회) |
| 아이콘 결손·사진 | `find-design-assets` 로 사람이 조달 → `icon/`·`image/graphic/` | **수동** — `build-screen-design` 은 조달 워커를 부르지 않는다 |
| 로고·마스코트·일러스트 | `build-screen-design` 이 더미 로고만 규칙 기반 생성, 실물은 `build-brand-asset` | 더미는 자동, 실물은 사람이 호출 |

**파이프라인이 조달을 자동화하지 않는 이유** — 화면 렌더 중 외부 네트워크 조달이 끼면 실패 지점과 결과가 비결정적이 된다. 결손은 렌더를 막지 않고(seed `skeleton`·`content-placeholder` 로 진행) FINAL 에 목록으로 surface 되며, 사람이 조달한 뒤 `--force --screen <키>` 로 그 화면만 다시 그린다.
- **`## 디자인 출처` 승격 포맷**: `없음 — <project_name>-design/screen/<target>/<flow>/<NN-name>.html`(project_root 기준 상대경로). 다운스트림(`add-screen-from-mockup`)이 이 포맷으로 목업을 찾는다.

## 파일 위치

- 스킬: `.claude/skills/<skill-name>/SKILL.md`
- 에이전트: `.claude/agents/<agent-name>.md`
- 이식본 갱신: `design-resources/seed/` 를 업스트림에서 다시 복사한 뒤 `python3 _build_catalog.py`

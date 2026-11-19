# studio — minuet 스튜디오와 스킬 안내판

두 가지가 들어 있다.

- **스튜디오**(`app.html` + `server.js`): 브라우저에서 할 일을 고르고 내용을 적으면 Claude가 스킬대로 작업한다. 확인 질문에 화면에서 답하고, 결과물을 바로 열어 본다.
- **스킬 안내판**(`index.html` + `data.js`): 어떤 스킬이 무엇을 하는지 보여 주는 읽기용 페이지다. 서버 없이 더블클릭으로도 열린다.

## 스튜디오 실행

Node.js 18 이상과 로그인된 Claude Code(`claude` 명령)가 필요하다.

```bash
./studio/start.sh
```

브라우저가 `http://localhost:4880/`을 연다. 포트가 사용 중이면 4881, 4882… 순서로 바꿔 연다.

토큰을 쓰지 않고 화면만 둘러보려면 연습 모드로 켠다. 녹화본(`mock/build-service-plan.json`)을 재생한다.

```bash
./studio/start.sh --mock
```

| 환경 변수 | 뜻 |
|---|---|
| `MINUET_STUDIO_MODEL` | Claude 모델 (예: `sonnet`). 비우면 Claude Code 설정을 따른다 |
| `MINUET_STUDIO_PORT` | 시작 포트 (기본 4880) |
| `MINUET_STUDIO_NO_OPEN=1` | 켤 때 브라우저를 열지 않는다 |

## 동작 방식

1. 화면에서 작업을 시작하면 서버가 `workspace/<폴더 이름>/`을 만들고 그 안에서 `claude -p`를 실행한다.
2. 플러그인은 `--plugin-dir`로 그때그때 불러온다. 따로 설치할 필요가 없다.
3. 스킬이 확인 지점에 오면 마지막 줄에 `[[MINUET-WAIT:지점]]`을 쓰고 멈춘다. 화면에 답변 칸이 열린다.
4. 답을 보내면 `--resume`으로 같은 대화를 이어 간다.
5. 작업 기록과 상태는 `workspace/<폴더 이름>/.studio/`에 남는다. 서버를 다시 켜도 기록이 그대로 보인다.

## 안전 장치

- 서버는 이 컴퓨터(127.0.0.1)에서만 열린다. 다른 사이트에서 보낸 요청과 다른 Host 헤더는 거절한다.
- Claude는 `acceptEdits` 권한으로 실행된다. 작업 폴더 밖에는 파일을 쓰지 못하고, 터미널 명령은 `mkdir`, `ls`만 허용한다.
- 결과물 HTML은 격리된(sandbox) 창에서 띄운다.
- 서버를 끄면 실행 중인 Claude도 함께 멈춘다.

## 스킬 추가하기

1. 플러그인 폴더에 스킬과 전문가 문서를 만든다. 스킬은 확인 지점마다 멈추도록 쓴다.
2. `server.js`의 `SKILLS`에 항목을 더한다: 제목, 플러그인 경로, 입력 폼(`fields`), 단계(`stages`, 단계마다 완료로 볼 파일), 확인 지점(`waits`), 첫 지시문(`prompt`).
3. `PLANNED`에서 그 스킬을 뺀다.
4. 연습 모드 녹화본이 필요하면 `mock/<스킬 id>.json`을 만든다(`mock/make_mock.py` 참고).

지금 실행할 수 있는 스킬은 다섯이다.

| 스킬 | 플러그인 | 실행 위치 | 작업 id |
|---|---|---|---|
| 서비스 기획서 쓰기 (`build-service-plan`) | `plan/service/.claude` | 새 프로젝트 폴더 `workspace/<폴더>/` | `<폴더>` |
| 아이디어 제안받기 (`build-service-ideate`) | `plan/service/.claude` | 서비스 기획서가 있는 기존 프로젝트 폴더 | `<폴더>--idea-<번호>` |
| 사업기획서 쓰기 (`build-business-plan`) | `plan/business/.claude` | 새 프로젝트 폴더 `workspace/<폴더>/` | `<폴더>` |
| 제안서 쓰기 (`build-business-proposal`) | `plan/business/.claude` | 새 프로젝트 폴더 `workspace/<폴더>/` | `<폴더>` |
| 스펙 만들기 (`build-context`) | `context/.claude` | 서비스 기획서가 있는 기존 프로젝트 폴더. 결과는 `<폴더>-context/` | `<폴더>--spec-<번호>` |

제안서 쓰기는 사업기획서와 같은 전문가 9명을 "제안서 모드"로 부르고, 작업 메모를 `_proposal/`에 따로 쌓는다.

사업기획서의 리서치 담당과 데이터 분석 담당은 웹 검색(`WebSearch`, `WebFetch`)으로 자료를 찾고 출처를 붙인다. 스튜디오는 이 두 도구를 허용한다.

기존 프로젝트에 붙는 작업은 기록을 `workspace/<폴더>/.studio/tasks/<작업 id>/`에 따로 남긴다. 작업 화면의 결과물 목록에는 그 작업에서 만들거나 고친 파일만 위에 모아 보여 준다.

나머지는 스킬 본문이 없어서 화면에 "준비 중"으로 보인다.

## 안내판 파일

| 파일 | 역할 |
|---|---|
| `index.html` | 안내판 화면 |
| `data.js` | 안내판 내용 전부 |
| `_qa/extract_inventory.py` | 원본 문서와 Git 기록(파일 이름 목록)에서 이름을 뽑아 `inventory.json`에 저장 |
| `_qa/check.mjs` | 안내판의 누락·연결·빈칸·색 대비·문체 정적 검사 (`node studio/_qa/check.mjs`) |
| `_qa/dom-check.js` | 브라우저 콘솔에 붙여 넣는 안내판 화면 검사 |

## 규칙

- 문서에 없는 내용은 지어내지 않는다.
- 사용자 문구는 해요체로 통일한다.
- 디자인은 LINE Design System(LDSM, designsystem.line.me/LDSM)을 따른다.
  - 버튼: LINE Green `#06C755` 바탕에 흰 글자, 라벨은 굵게(700). 큰 버튼 44px·라운드 6px, 작은 버튼 37px·라운드 5px. 아웃라인 버튼은 흰 바탕, `#EFEFEF` 선, `#111111` 글자다.
  - 회색: LINE Gray를 쓴다. 본문 `#111111`, 보조 `#555555`, 흐린 글자 `#616161`, 선 `#EFEFEF`·`#DFDFDF`, 배경 `#F5F5F5`.
  - 글꼴: 운영체제 기본 글꼴(SF Pro, Apple SD Gothic Neo). 글자 크기는 LDSM 단계(24 Heavy · 19 · 16 · 14 · 13 · 12)를 따른다.
  - 흰 배경 위 초록 글자는 대비 때문에 `#037C34`를 쓴다. LDSM 팔레트에 없는 값이라 링크·강조 글자에만 쓴다.
  - 초록 버튼의 흰 글자는 대비가 2.3:1로 일반 접근성 기준(4.5:1)보다 낮다. LINE 규칙을 따르되 굵게 써서 보완한다.

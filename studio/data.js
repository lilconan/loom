/* minuet 안내판 데이터.
 * 근거 문서: 루트 CLAUDE.md · README.md · 가이드.html · .claude-plugin/marketplace.json ·
 *           design/CLAUDE.md · design/README.md · context/CLAUDE.md · workspace/README.md
 * 화면(index.html)은 이 데이터만 읽어 그린다. 항목을 더하거나 고칠 때는 여기만 고친다.
 * 문서에 없는 내용은 지어내지 않고 note 에 "문서에 설명이 없어요"라고 남긴다. */
window.MINUET = {
  roles: [
    { id: "plan", label: "기획" },
    { id: "design", label: "디자인" },
    { id: "dev", label: "개발" },
    { id: "common", label: "공통" }
  ],

  plugins: [
    { id: "plan-business", name: "사업기획", role: "plan", folder: "plan/business/",
      summary: "사업기획서와 제안서를 쓰고, 보고용 HTML로 바꿔요.",
      detail: "전문가 9명이 조사·분석·작성·검토를 나눠 맡아요. 결과물은 <project>-business/ 폴더에 쌓여요.",
      skillCount: 3, agentCount: 9 },
    { id: "plan-service", name: "서비스기획", role: "plan", folder: "plan/service/",
      summary: "서비스를 화면 단위로 기획하고 다음에 넣을 아이디어를 제안받아요.",
      detail: "조사 담당, 작성 담당, 검증 담당이 함께 일해요. 결과물은 <project>-plan/ 폴더에 쌓여요. 공통 기반 문서(foundation)를 하나의 기준으로 두고 화면별 기획서를 나눠 써요.",
      skillCount: 2, agentCount: 7,
      note: "플러그인 설명(marketplace.json)에는 전문가가 8명(조사 담당 6명)으로 적혀 있어요. 하지만 Git 기록에 남은 파일은 7명(조사 담당 5명)이라서 7명으로 정리했어요." },
    { id: "context", name: "스펙 작성", role: "plan", folder: "context/",
      summary: "기획서나 요구 문서를 개발용 상세 명세(스펙)로 정리해요. 코드는 만들지 않아요.",
      detail: "개발 스택과 상관없이 쓰는 스펙 작성 도구예요. 정보 구조, 데이터베이스, 정책·API, 비동기 작업, 화면을 축마다 다른 담당자가 써요.",
      skillCount: 1, agentCount: 7 },
    { id: "design", name: "디자인", role: "design", folder: "design/",
      summary: "디자인 시스템으로 화면 시안을 만들고, 로고·아이콘·사진을 채워요.",
      detail: "당근마켓의 SEED Design을 그대로 옮겨 온 디자인 시스템(seed)을 써요. 색, 글자 크기 단계, 간격, 모서리, 컴포넌트 87종은 seed가 정해 주고, 프로젝트마다 새로 만드는 것은 레이아웃뿐이에요. seed에는 글꼴이 따로 없어서 기기 기본 글꼴로 보여요.",
      skillCount: 8, agentCount: 6 },
    { id: "pipeline", name: "진행 관리", role: "common", folder: "pipeline/",
      summary: "새 프로젝트를 열고, 기획·스펙·디자인·개발 결과물이 서로 맞는지 지켜봐요.",
      detail: "어긋난 단계가 있으면 워크스페이스의 pipeline/status.md에 표시해요. 작업 세션이 끝날 때마다 자동으로 점검해요.",
      skillCount: 2, agentCount: 0 },
    { id: "dev-flutter", name: "Flutter 개발", role: "dev", folder: "dev/flutter/",
      summary: "스펙과 시안을 받아 Flutter 앱 코드를 만들어요.",
      detail: "스펙 1장을 받으면 종류를 알아보고, 알맞은 코드 작성 담당(composer)을 차례로 불러 lib/ 아래 코드를 만들어요. 디자인은 Figma와 로컬 시안 폴더를 모두 지원해요.",
      skillCount: 12, agentCount: 12,
      note: "스킬과 전문가 이름은 Git 기록에서 모두 확인했지만, 일부는 문서에 설명이 없어요. 설명이 없는 항목에는 표시를 남겼어요." },
    { id: "dev-server", name: "서버 개발", role: "dev", folder: "dev/server/",
      summary: "서버 스펙(db·api·policy·job)을 받아 NestJS 서버 코드를 만들어요.",
      detail: "1순위 스택은 NestJS + TypeORM이고, 지금은 MySQL 8만 지원해요. 마이그레이션, Repository 계층, 테스트를 꼭 함께 만들어요.",
      skillCount: 2, agentCount: 4 },
    { id: "dev-deploy", name: "앱 배포", role: "dev", folder: "dev/deploy/",
      summary: "fastlane으로 Android·iOS 앱을 스토어 테스트 트랙과 Firebase에 올려요.",
      detail: "스토어 내부·베타 트랙과 Firebase App Distribution에 올려요. 스토어 정식 심사 제출은 다루지 않아요.",
      skillCount: 2, agentCount: 2 },
    { id: "dev-code", name: "코드 작업", role: "dev", folder: "dev/code/",
      summary: "언어와 상관없이 디버깅, 문서화, 설명, 리팩터링, 셀프 리뷰, 테스트를 도와요.",
      detail: "스킬 이름은 Git 기록에서 확인했지만, 개별 사용법은 문서에 남아 있지 않아요.",
      skillCount: 6, agentCount: 0,
      capabilities: ["디버깅 (code-debug)", "문서화 (code-docs)", "코드 설명 (code-explain)", "리팩터링 (code-refactoring)", "셀프 리뷰 (code-self-review)", "테스트 (code-test)"] },
    { id: "dev-git", name: "Git 관리", role: "dev", folder: "dev/git/",
      summary: "브랜치, 커밋, PR, 리베이스, 릴리스 노트 작업을 도와요.",
      detail: "스킬 이름은 Git 기록에서 확인했지만, 개별 사용법은 문서에 남아 있지 않아요.",
      skillCount: 6, agentCount: 0,
      capabilities: ["브랜치 (git-branch)", "커밋 (git-commit)", "문서 커밋 (git-commit-doc)", "PR 만들기 (git-pr)", "리베이스 (git-rebase)", "릴리스 노트 (git-release-note)"] },
    { id: "root", name: "저장소 도구", role: "common", folder: ".claude/skills/",
      summary: "스킬을 찾고, 새로 만들고, 다듬는 도구예요. 플러그인이 아니라 저장소에 바로 들어 있어요.",
      detail: "저장소 폴더를 Claude Code로 열면 바로 쓸 수 있어요. 일부는 사람이 직접 부를 때만 실행돼요.",
      skillCount: 6, agentCount: 0, isRoot: true }
  ],

  skills: [
    /* ───────── 공통: 진행 관리 ───────── */
    { id: "start-project", plugin: "pipeline", role: "common", title: "새 프로젝트 시작하기",
      oneLine: "프로젝트 폴더가 아직 없을 때, 무엇을 만들지 정리하고 프로젝트 폴더를 만들어요.",
      say: ["/start-project"],
      sayExample: true,
      sayNote: "직접 부를 일은 거의 없어요. 아래 6개 스킬이 프로젝트 폴더가 없으면 이 스킬을 먼저 불러요: 서비스 기획서 쓰기, 사업기획서 쓰기, 와이어프레임 스케치하기, 화면 시안 만들기, 스펙 만들기, Flutter 앱 코드 만들기.",
      need: "만들고 싶은 서비스에 대한 생각. 질문에 답하면서 정리해요. 프로젝트 폴더는 기본으로 저장소의 workspace/ 아래에 생기고, --parent 옵션으로 위치를 바꿀 수 있어요.",
      get: "프로젝트 한 장 요약(concept-brief.md)과 프로젝트 폴더",
      paths: ["workspace/<name>/concept-brief.md", "workspace/<name>/pipeline/"],
      steps: [
        { t: "아직 정하지 않은 결정을 인터뷰로 좁혀요.", gate: true },
        { t: "무엇을 만들지 한 장으로 정리한 concept-brief.md를 써요." },
        { t: "프로젝트 이름을 확정해요.", gate: true },
        { t: "workspace/<name>/ 폴더와 진행 관리 폴더(pipeline/)를 만들어요." },
        { t: "원래 하려던 스킬로 돌아가서 작업을 이어 가요." }
      ],
      next: ["build-service-plan", "build-business-plan", "build-context", "build-screen-sketcher", "build-screen-design", "build-impl"],
      tip: "이미 프로젝트 폴더가 있으면 아무 일도 하지 않고 지나가요. 제안서 쓰기도 이 단계 다음에 온다고 적은 문서가 있지만, 진입 스킬 6개 목록에는 빠져 있어요." },

    { id: "pipeline-status", plugin: "pipeline", role: "common", title: "진행 상황 보드",
      oneLine: "기획·스펙·디자인·개발 결과물이 서로 맞는지 추적하고 어긋난 단계를 표시해요.",
      say: ["다음 큐", "/pipeline-status"],
      sayNote: "'다음 큐'는 대기열에 쌓인 요청을 하나 꺼내 처리할 때 써요. 먼저 /clear로 대화를 비운 뒤 입력해요.",
      need: "진행 관리 폴더(pipeline/)가 있는 프로젝트",
      get: "단계별 상태 보드. 어긋난 단계에는 경고 표시가 붙어요.",
      paths: ["workspace/<name>/pipeline/status.md", "workspace/<name>/pipeline/.pipeline.json", "workspace/<name>/pipeline/notes/"],
      stepsKind: "list", stepsLabel: "할 수 있는 일 (하위 명령)",
      steps: [
        { t: "init: 보드를 처음 만들어요." },
        { t: "detect: 단계끼리 어긋난 곳을 찾아요. 세션이 끝날 때 자동으로도 실행돼요." },
        { t: "stamp: 단계 사이 연결이 맞다고 확인 도장을 찍어요." },
        { t: "lock / unlock: 한 단계를 작업하는 동안 다른 세션이 같은 단계를 건드리지 못하게 잠가요." },
        { t: "queue: 잠긴 단계에 들어온 요청을 대기열에 넣고, 차례대로 꺼내 처리해요." }
      ],
      tip: "진행 관리 폴더가 있는 프로젝트에서는 작업 방식이 달라져요. Claude가 작업을 의미 있는 단위로 나누고, 단위 하나가 끝날 때마다 작업 노트(pipeline/notes/)를 남기고, 결과물이 나온 단위는 바로 커밋해요. 한 단위가 토큰 3만 개나 10분, 또는 세션이 1시간을 넘기면 원인과 개선안을 노트에 적으라는 알림이 떠요. 같은 단계를 다른 세션이 작업하고 있으면 요청은 대기열에 들어가요. 단계 연결에는 방향이 없어서, 기획에서 바뀐 것도 디자인에서 바뀐 것도 모두 잡아요." },

    /* ───────── 기획: 사업기획 ───────── */
    { id: "build-business-plan", plugin: "plan-business", role: "plan", title: "사업기획서 쓰기",
      oneLine: "새 사업이나 사업 확장을 회사 안의 의사결정자에게 설득하는 사업기획서를 써요.",
      say: ["사업기획해줘", "사업기획 시작", "/build-business-plan"],
      need: "사업 테마 한 문장과 핵심 질문 6~8개에 대한 답. 질문은 의사결정자, 목적, 손익분기 기간, 강점, 예산, 인력에 관한 것이에요.",
      get: "사업기획서 문서",
      paths: ["<project>-business/businessplan/<theme>.md"],
      steps: [
        { t: "프로젝트 폴더를 확인하고 필요한 정보를 물어본 뒤 작업을 시작해요.", gate: true },
        { t: "기획 담당이 과제를 나누고 가치 제안을 정리해요." },
        { t: "분석, 리서치, 데이터 분석, 실현 가능성 검토 담당 4명이 동시에 조사해요." },
        { t: "실행 계획 담당이 일정, 재무 계획, 실행 계획을 한 번에 세워요." },
        { t: "이해관계자 검토, 브리핑, 작성, 최종 검토 순서로 문서를 완성해요.", gate: true },
        { t: "최종본을 하나로 합치고, 원하면 HTML 보고서로도 만들어요." }
      ],
      team: [["business-planner", "seq"], ["business-analyst", "par"], ["business-researcher", "par"], ["business-data-analyst", "par"], ["business-feasibility", "par"], ["business-execution-planner", "seq"], ["business-stakeholder", "seq"], ["business-writer", "seq"], ["business-reviewer", "seq"]],
      prev: ["start-project"], next: ["build-business-report"],
      tip: "고객사에 내는 문서라면 '제안서 쓰기'를 쓰세요." },

    { id: "build-business-proposal", plugin: "plan-business", role: "plan", title: "제안서 쓰기",
      oneLine: "특정 고객사의 제안 요청서(RFP)에 맞춰 제안서를 써요.",
      say: ["제안서 작성", "제안서 시작", "/build-business-proposal"],
      need: "고객사 이름, RFP 주제, 핵심 질문 6~8개에 대한 답. 질문은 의사결정자, 납기와 예산, RFP 요구사항, 차별점, 계약 유형, 평가 배점 기준에 관한 것이에요.",
      get: "제안서 문서",
      paths: ["<project>-business/proposal/<customer>_<rfp>.md"],
      steps: [
        { t: "(선택) 자사 서비스의 스펙 폴더를 --context-dir로 지정하면 그 내용을 요약해 참고해요." },
        { t: "기획 담당이 RFP 요구사항을 구조화해요." },
        { t: "분석, 리서치, 데이터 분석, 실현 가능성 검토 담당 4명이 동시에 조사해요. 세 칸짜리 매핑표가 핵심 결과예요." },
        { t: "실행 계획 담당이 단계 구성, 견적, 간단한 실행 계획을 세워요." },
        { t: "발주처 평가위원 입장의 검토, 작성, RFP 요구사항과 맞는지 보는 최종 검토 순서로 진행해요.", gate: true },
        { t: "최종본을 하나로 합치고, 원하면 HTML 보고서로도 만들어요." }
      ],
      team: [["business-planner", "seq"], ["business-analyst", "par"], ["business-researcher", "par"], ["business-data-analyst", "par"], ["business-feasibility", "par"], ["business-execution-planner", "seq"], ["business-stakeholder", "seq"], ["business-writer", "seq"], ["business-reviewer", "seq"]],
      prev: ["start-project"], next: ["build-business-report"],
      tip: "사업기획서 쓰기와 같은 전문가 9명이 일하고 작업 목적만 달라요. 회사 안의 의사결정자를 설득하는 문서라면 '사업기획서 쓰기'를 쓰세요." },

    { id: "build-business-report", plugin: "plan-business", role: "plan", title: "보고서로 바꾸기",
      oneLine: "완성된 사업기획서나 제안서(.md)를 보기 좋은 HTML 보고서로 바꿔요.",
      say: ["보고서 변환", "md를 보고서로", "제안서 html로"],
      need: "변환할 .md 파일 경로. 경로를 주지 않으면 최근에 고친 파일을 후보로 보여 줘요. 문서에 최종 통합 부분(SECTION:10_final)이 있어야 해요.",
      get: "같은 폴더에 같은 이름으로 저장되는 HTML 보고서. 탭 3개(한눈에 보기, 세부 보고서, 작업 기록)로 나뉘어요.",
      paths: ["{md 폴더}/{파일이름}.html"],
      steps: [
        { t: "변환할 파일을 찾고 제목과 구조를 읽어요." },
        { t: "판정, 핵심 지표(KPI), 로드맵, 리스크, 다섯 가지 기준으로 매긴 점수를 모아 요약을 새로 구성해요." },
        { t: "보고서 틀에 내용을 채워요." },
        { t: "같은 폴더에 HTML 파일로 저장해요. 자동으로 커밋하지는 않아요." }
      ],
      team: [],
      prev: ["build-business-plan", "build-business-proposal"] },

    /* ───────── 기획: 서비스기획 ───────── */
    { id: "build-service-plan", plugin: "plan-service", role: "plan", title: "서비스 기획서 쓰기",
      oneLine: "서비스 전체를 화면 단위로 기획하거나, 이미 있는 기획서에 기능을 더해요.",
      say: ["기획서 만들어줘", "기능 추가해줘", "ideate 반영해줘", "/build-service-plan"],
      need: "상황에 따라 셋 중 하나를 줘요. 처음 기획할 때는 사업기획서 경로, 아이디어를 반영할 때는 아이디어 문서 경로, 고칠 때는 바꾸고 싶은 내용을 말로 전해요.",
      get: "화면별 기획서, 공통 기반 문서, 정보 구조(IA), 서비스 요약",
      paths: ["<project>-plan/screen/", "<project>-plan/foundation/", "<project>-plan/ia.md", "<project>-plan/service_context.md"],
      modes: [
        { name: "처음 기획 (bootstrap)", t: "사업기획서를 바탕으로 서비스 전체를 기획해요." },
        { name: "수정 (change)", t: "말로 요청한 기능만 추가하거나 고쳐요." },
        { name: "아이디어 반영 (reflect)", t: "'아이디어 제안받기'의 결과를 기획서에 넣어요." }
      ],
      steps: [
        { t: "입력을 보고 처음 기획, 아이디어 반영, 수정 중 무엇인지 판단해요." },
        { t: "작업 규모를 세 단계로 판단해요. 아주 작은 수정은 바로 고치고 중간 규모는 전문가 없이 Claude가 분석해서 써요. 큰 작업은 전문가 전체에게 나눠요." },
        { t: "전략, UX 리서치, UX 설계 담당이 차례로 조사하고 성장 담당과 운영 담당은 동시에 조사해요.", gate: true },
        { t: "공통 기반 문서를 먼저 쓰고, 기능별 기획서를 동시에 쓴 뒤, 앱 공통 틀(shell)과 정보 구조(ia.md)를 정리해요." },
        { t: "기획서끼리 서로 맞는지 검증하고 반영 결과를 확인받아요.", gate: true }
      ],
      team: [["service-strategy-planner", "seq"], ["service-ux-researcher", "seq"], ["service-ux-designer", "seq"], ["service-growth-planner", "par"], ["service-ops-planner", "par"], ["service-writer", "par"], ["service-consistency-qa", "seq"]],
      prev: ["start-project", "build-service-ideate"], next: ["build-context", "build-screen-design"],
      tip: "완성된 기획서는 '스펙 만들기'의 입력으로 쓰거나, 스펙 없이 바로 '화면 시안 만들기'에 넣을 수 있어요." },

    { id: "build-service-ideate", plugin: "plan-service", role: "plan", title: "아이디어 제안받기",
      oneLine: "지금 기획서에 무엇을 더하면 좋을지 아이디어를 받고 우선순위를 정해요.",
      say: ["뭐 추가하면 좋을까", "아이디어 줘", "/build-service-ideate"],
      need: "기획서 경로나 서비스 이름. 집중할 영역을 정해도 돼요.",
      get: "우선순위가 매겨진 아이디어 문서",
      paths: ["<project>-plan/ideate/<날짜>-<집중영역>/<집중영역>.md"],
      steps: [
        { t: "서비스 기본 정보를 확인하고 브리핑을 써요." },
        { t: "전문가 5명이 서로의 의견을 보지 않고 동시에 아이디어를 내요.", gate: true },
        { t: "아이디어끼리 시너지를 분석하고 효과와 노력을 비교해 우선순위(P1·P2·P3, 상위 3개)를 매겨요." },
        { t: "반영할지 보류할지 확인받아요. 반영하면 작성 담당과 검증 담당이 바로 기획서에 넣어요.", gate: true }
      ],
      team: [["service-strategy-planner", "par"], ["service-ux-researcher", "par"], ["service-ux-designer", "par"], ["service-growth-planner", "par"], ["service-ops-planner", "par"]],
      prev: ["build-service-plan"], next: ["build-service-plan"],
      tip: "'서비스 기획서 쓰기'와 같은 전문가 5명이 일해요. 아이디어는 나중에 '서비스 기획서 쓰기'의 아이디어 반영 모드로 넣을 수도 있어요." },

    /* ───────── 기획: 스펙 ───────── */
    { id: "build-context", plugin: "context", role: "plan", title: "스펙 만들기",
      oneLine: "기획서, 요구 문서, 기존 앱 코드를 개발자가 바로 쓸 수 있는 상세 명세(스펙)로 정리해요.",
      say: ["스펙 만들어줘", "요청사항 분석해줘", "고객사 요청 분석", "이 화면에 기능 추가해줘", "단일 화면 스펙", "스펙 갱신해줘", "build spec"],
      need: "스펙을 저장할 폴더(--context-dir)는 꼭 정해야 해요. 처음 만들 때는 요구 문서 폴더(--requirements-dir, PDF·이미지·md)나 기존 코드 폴더(--legacy-dir)를 주고, 고칠 때는 바꿀 내용(--change)을 말로 전해요.",
      get: "서버 스펙과 화면 스펙. 코드는 만들지 않아요.",
      paths: ["<context-dir>/backend/{db,policy,api,job}/", "<context-dir>/frontend/<target>/{ia.md,runtime.md,policy/,screen/}", "<context-dir>/index/"],
      modes: [
        { name: "처음 만들기 (bootstrap)", t: "요구 문서나 기존 코드를 받아 스펙 전체를 나누어 만들어요." },
        { name: "고치기 (change)", t: "'이 화면에 기능 추가' 같은 요청을 받으면 영향받는 범위를 보여 주고, 확인받은 뒤 그 부분만 고쳐요." }
      ],
      steps: [
        { t: "처음 만들기인지 고치기인지 판단해요. 처음이면 아직 정하지 않은 결정을 인터뷰로 좁혀요.", gate: true },
        { t: "입력 분석 담당이 문서를 읽고 작업 계획을 세워요. 이 분석은 파일로 남기지 않아요." },
        { t: "범위, 우선순위, 대상(앱·관리자)을 확인받아요.", gate: true },
        { t: "정보 구조와 데이터베이스 스펙을 동시에 쓰고 정책·API 스펙을 이어서 써요. 그다음 화면 스펙과 비동기 작업 스펙을 동시에 써요. 화면 스펙은 흐름(flow)마다 따로 써요." },
        { t: "정합성 검토 담당이 스펙끼리 맞는지 검증해요. 맞지 않으면 한 번 스스로 고치고, 그래도 안 되면 사람에게 물어요.", gate: true },
        { t: "고치기 모드에서는 영향받는 부분만 갱신하고 아주 작은 수정은 전문가 없이 바로 고쳐요." }
      ],
      team: [["context-input-analyst", "seq"], ["context-ia-writer", "par"], ["context-db-writer", "par"], ["context-policy-api-writer", "seq"], ["context-job-writer", "par"], ["context-screen-writer", "par"], ["context-consistency-qa", "seq"]],
      prev: ["start-project", "build-service-plan"], next: ["build-screen-sketcher", "build-screen-design", "build-impl", "build-server-impl"],
      tip: "구현 단계에서 기준이 되는 유일한 스펙이에요. 화면 스펙은 'Flutter 앱 코드 만들기'가, 서버 스펙은 '서버 코드 만들기'가 이어받아요." },

    /* ───────── 디자인 ───────── */
    { id: "init-project-design", plugin: "design", role: "design", title: "디자인 폴더 준비하기",
      oneLine: "프로젝트의 디자인 폴더를 만들고, 디자인 시스템 CSS와 아이콘을 복사해요.",
      say: ["프로젝트 디자인 초기화", "design_root 만들어줘"],
      need: "스펙 폴더나 서비스 기획 폴더(--source). 디자인 폴더는 그 폴더가 들어 있는 프로젝트 폴더 안에 생겨요. 메인 컬러를 색 코드로 주면(--main-color #06C755처럼) 브랜드 색 파일도 만들어요.",
      get: "디자인 폴더, 아이콘, 디자인 시스템 CSS 4장, (선택) 브랜드 색 파일",
      paths: ["<project>-design/", "<project>-design/icon/", "<project>-design/brand.css (선택)"],
      steps: [
        { t: "프로젝트 디자인 폴더를 만들어요." },
        { t: "디자인 시스템 CSS 4장(global·base·all·ext)과 아이콘을 복사해요." },
        { t: "메인 컬러를 받았다면 브랜드 색 파일(brand.css)을 만들어요." }
      ],
      next: ["build-screen-design"],
      tip: "판단할 것이 없어서 확인 질문 없이 끝나요. '화면 시안 만들기'가 디자인 폴더가 없으면 이 스킬을 자동으로 먼저 불러요. 여러 번 실행해도 있는 파일을 덮어쓰지 않아요." },

    { id: "build-screen-sketcher", plugin: "design", role: "design", title: "와이어프레임 스케치하기",
      oneLine: "정식 시안 전에, 화면마다 여러 방향의 간단한 구도 스케치를 만들어 비교해요.",
      say: ["스케치 뽑아줘", "구도 스케치 먼저 보여줘"],
      need: "스펙 폴더나 서비스 기획 폴더(--source), 방향 개수(기본 3개)",
      get: "화면마다 방향별 스케치 HTML",
      paths: ["<project>-design/screen/<target>/<flow>/_sketches/<NN-name>/direction-{A,B,C}.html"],
      steps: [
        { t: "화면 목록을 훑어보고 작업 순서를 정해요." },
        { t: "방향 개수, 화면 크기(폼팩터), 기존 스케치를 다시 쓸지 확인받아요.", gate: true },
        { t: "스케치 담당이 화면마다 방향별로 다른 구도를 그려요. 디자인 시스템은 쓰지 않고 회색조로 구조만 봐요." },
        { t: "만들기만 하고 끝나요. 어떤 방향을 고를지는 사람이 정해요." }
      ],
      team: [["screen-sketcher", "seq"]],
      prev: ["build-context", "build-service-plan"], next: ["build-screen-design", "build-screen-overview"],
      tip: "선택 단계라 건너뛰어도 돼요. '화면 시안 만들기'의 필수 준비 단계가 아니에요." },

    { id: "build-screen-design", plugin: "design", role: "design", title: "화면 시안 만들기",
      oneLine: "스펙이나 서비스 기획서를 바탕으로, 디자인 시스템(seed)을 적용한 HTML 화면 시안을 만들어요.",
      say: ["화면 뽑아줘", "목업 만들어줘", "최종 화면 뽑아줘", "build design"],
      need: "스펙 폴더나 서비스 기획 폴더(--source). 디자인 폴더가 없으면 '디자인 폴더 준비하기'를 자동으로 먼저 실행해요.",
      get: "화면 시안 HTML, 상태별 화면, 레이아웃 정의, 임시 로고, 앱 전체 조망",
      paths: ["<project>-design/screen/<target>/<flow>/<NN-name>.html", "<project>-design/screen/<target>/<flow>/<NN-name>.state-<key>.html", "<project>-design/layout/", "<project>-design/image/logo/", "<project>-design/screen/<target>/_review/"],
      modes: [
        { name: "스펙에서 시작", t: "스펙 폴더의 frontend/ 화면 스펙을 읽어요." },
        { name: "서비스 기획서에서 시작", t: "스펙 없이 서비스 기획서(ia.md와 screen/)를 바로 읽어요. 화면 이름은 기획서의 이름을 그대로 써요. 나중에 --reconcile로 스펙과 맞춰요." }
      ],
      steps: [
        { t: "스펙을 훑어 그릴 화면을 정리해요." },
        { t: "그릴 화면과 범위를 확인받아요. 스케치가 있으면 참고할지도 이때 물어요.", gate: true },
        { t: "화면 유형별 레이아웃 골격을 먼저 만들어요." },
        { t: "모든 화면을 동시에 그려요. 레이아웃이 달라지는 상태는 화면 파일을 따로 만들어요." },
        { t: "자동 검사(seed_check)로 디자인 시스템 규칙을 지켰는지 확인해요." },
        { t: "앱 전체를 한눈에 보는 조망을 만들어요." },
        { t: "스펙의 '디자인 출처' 항목에 시안 경로를 적어요." }
      ],
      team: [["resource-designer", "par"], ["screen-designer", "par"], ["design-reference-researcher", "opt"]],
      prev: ["build-context", "build-service-plan", "build-screen-sketcher", "init-project-design"],
      next: ["build-screen-overview", "build-brand-asset", "build-claude-design", "sync-design-resources"],
      tip: "자동 검사를 통과해도 화면이 깨져 있을 수 있어요. 실제로 검사 결과가 0건이던 시안 13장 중 2장이 깨져 있었어요. 시안이 나오면 꼭 브라우저로 열어 보세요. 고친 뒤 다시 열 때는 주소 끝에 ?v=2를 붙여야 새 내용이 보여요. 화면에 '[○○ 미확정]'이 보이면, 문서에 정해지지 않은 문구를 지어내지 않고 비워 둔 자리예요. 사진과 부족한 아이콘은 자동으로 구하지 않아요. '이미지·아이콘 구하기'로 채운 뒤 그 화면만 다시 그려요(--force --screen <키>)." },

    { id: "build-screen-overview", plugin: "design", role: "design", title: "전체 화면 한눈에 보기",
      oneLine: "만들어진 화면들을 모아 앱 전체 흐름도와 직접 눌러 보는 프로토타입으로 묶어요.",
      say: ["리뷰 만들어줘", "프로토타입 만들어줘", "build overview"],
      need: "완성된 화면 시안이나 스케치가 먼저 있어야 해요.",
      get: "흐름 보드, 동작하는 프로토타입, 두 가지를 오가며 보는 화면",
      paths: ["<project>-design/screen/<target>/_review/wireframe-flow.html", "<project>-design/screen/<target>/_review/prototype.html", "<project>-design/screen/<target>/_review/index.html"],
      steps: [
        { t: "화면 목록을 확인해요. 완성 시안이면 그 스타일을 그대로 쓰고, 스케치면 중립적인 색을 써요." },
        { t: "흐름 보드(wireframe-flow.html)를 만들어요." },
        { t: "탭 전환, 화면 이동, 팝업이 동작하는 프로토타입(prototype.html)을 만들어요." },
        { t: "두 가지를 전환해 보는 화면(index.html)을 만들어요." }
      ],
      team: [],
      prev: ["build-screen-design", "build-screen-sketcher"],
      tip: "화면을 새로 그리지 않고, 있는 화면을 다시 묶기만 해요. '화면 시안 만들기'가 끝에 자동으로 부르지만, 따로 다시 실행해도 돼요. 사람이 눈으로 시안을 검수하는 단계예요." },

    { id: "build-claude-design", plugin: "design", role: "design", title: "Claude Design으로 옮기기",
      oneLine: "완성된 화면 HTML을 Claude Design 프로젝트로 옮겨서, 에디터에서 직접 고칠 수 있게 해요.",
      say: ["클로드디자인으로 만들어줘", "claude design 으로 이식", "에디터에서 편집하게 해줘"],
      need: "완성된 화면 시안. Claude Code에 Claude Design 도구가 연결돼 있어야 해요.",
      get: "Claude Design 프로젝트, 편집할 수 있는 .dc.html 파일, 연결한 원격 프로젝트와 디자인 시스템을 적어 둔 파일",
      paths: ["<project>-design/_claude-design.json"],
      steps: [
        { t: "화면 HTML을 편집할 수 있는 형식(.dc.html)으로 바꾸고, 원본과 똑같은지 검증해요." },
        { t: "어떤 디자인 시스템과 연결할지 고르게 해요. 프로젝트를 만든 뒤에는 바꿀 방법이 없어서 꼭 확인받아요.", gate: true },
        { t: "용량이 큰 자산은 따로 올려요." },
        { t: "깨진 링크가 없는지 미리 점검하고 대표 화면을 렌더링해서 검수해요." }
      ],
      prev: ["build-screen-design"],
      tip: "Claude Design 프로젝트를 만드는 순간 권한 확인 창이 떠요. 허용해야 진행돼요. 다시 실행하면 바뀐 부분만 반영해요." },

    { id: "add-layout", plugin: "design", role: "design", title: "레이아웃 추가하기",
      oneLine: "화면 유형(아키타입) 하나의 기본 골격을 사람이 검토하면서 만들고 다듬어요.",
      say: ["레이아웃 추가해줘", "○○ 화면 유형 만들어줘"],
      need: "만들거나 다듬을 화면 유형 하나",
      get: "화면 유형 골격 문서",
      paths: ["<project>-design/layout/<유형>.md", "<project>-design/layout/index.md"],
      steps: [
        { t: "만들 화면 유형 하나를 정해요." },
        { t: "골격을 만들고, 사람이 검토하면서 다듬어요.", gate: true }
      ],
      next: ["build-screen-design"],
      tip: "디자인 시스템(seed)이 정해 주지 않는 유일한 부분이 레이아웃이라서 이 스킬이 따로 있어요. 한 번에 화면 유형 하나만 다뤄요. '화면 시안 만들기'를 할 때는 레이아웃 담당이 실제 화면에서 골격을 자동으로 뽑아 정리해요." },

    { id: "build-brand-asset", plugin: "design", role: "design", title: "로고·마스코트 만들기",
      oneLine: "시안에 들어간 임시 로고를 실제 브랜드 자산으로 바꾸고, 마스코트와 일러스트도 새로 만들어요.",
      say: ["로고 만들어줘", "로고 고도화", "마스코트 만들어줘", "일러스트 만들어줘"],
      need: "만들 유형(로고·마스코트·일러스트 중 여러 개 선택 가능)과 방향 개수",
      get: "SVG 로고, 마스코트, 일러스트. 임시 로고가 있던 자리에 덮어써요.",
      paths: ["<project>-design/image/logo/", "<project>-design/image/mascot/", "<project>-design/image/illustration/"],
      steps: [
        { t: "만들 유형과 방향 수를 정하고 브리프와 덮어쓰기 안내를 확인받아요.", gate: true },
        { t: "방향마다 초안을 동시에 만들어요." },
        { t: "사람이 방향 하나를 고르면, 모든 유형을 그 방향으로 확정해요.", gate: true },
        { t: "Claude가 결과를 직접 렌더링해서 확인해요. 담당자의 자체 보고만 믿지 않아요." }
      ],
      team: [["brand-asset-designer", "par"]],
      prev: ["build-screen-design"],
      tip: "외부 이미지 생성 도구 없이 SVG를 직접 그려요. 색은 브랜드 색 파일(brand.css)과 seed 팔레트에서 가져와요. 예전 가이드에는 스펙 폴더(--context-dir)를 꼭 줘야 한다고 적혀 있지만, 최신 디자인 문서에는 그 내용이 없어요." },

    { id: "find-design-assets", plugin: "design", role: "design", title: "이미지·아이콘 구하기",
      oneLine: "무료 아이콘이나 무료 사진을 하나씩 찾아서 프로젝트 디자인 폴더에 받아요.",
      say: ["아이콘 찾아줘", "무료 이미지 다운로드", "사진 조달해줘"],
      need: "필요한 아이콘이나 사진에 대한 설명",
      get: "아이콘 파일 또는 사진 파일",
      paths: ["<project>-design/icon/", "<project>-design/image/graphic/"],
      steps: [
        { t: "요청한 아이콘이나 사진을 검색해요. 아이콘은 Heroicons, Tabler, Feather, Lucide에서 찾아요." },
        { t: "사진은 Unsplash 키가 있으면 Unsplash에서, 없으면 Openverse에서 상업적으로 쓸 수 있는 것만 찾아요." },
        { t: "프로젝트 디자인 폴더에만 저장하고 공용 디자인 자료는 건드리지 않아요." }
      ],
      team: [["asset-fetcher", "seq"]],
      next: ["build-screen-design"],
      tip: "아이콘은 키가 필요 없어요. Unsplash 키는 선택 사항이고, design/config.local.env에 넣어요." },

    /* ───────── 개발 ───────── */
    { id: "build-impl", plugin: "dev-flutter", role: "dev", title: "Flutter 앱 코드 만들기",
      oneLine: "스펙 1장을 받아 종류를 알아보고, 알맞은 담당자를 차례로 불러 Flutter 앱 코드를 만들어요.",
      say: ["이 화면 만들어줘", "구현해줘", "build impl"],
      need: "스펙 1장(경로나 화면 이름). 스펙이 없으면 '스펙 만들기'를 안내하고 멈춰요.",
      get: "Flutter 앱 코드. 화면뿐 아니라 도메인, 데이터, 공통 기술, 앱 조립 코드까지 만들어요.",
      paths: ["lib/{domain,data,core,screen}/", "lib/main.dart", "lib/app/"],
      steps: [
        { t: "스펙 종류(화면·실행 환경·API·DB)를 알아보고 갈래를 정해요. API·DB 스펙은 이 스킬이 아직 처리하지 않아요. 서버 코드는 '서버 코드 만들기'가 맡아요." },
        { t: "Flutter 프로젝트가 없으면 프로젝트 생성, 화면 구조 준비, 로그 준비를 먼저 해요.", gate: true },
        { t: "스펙을 읽고 작업을 영역 단위로 나눈 뒤 확인받아요.", gate: true },
        { t: "도메인 담당과 공통 기술 담당이 동시에 코드를 쓰고, 데이터 담당이 이어서 써요." },
        { t: "필요하면 디자인 시스템 컴포넌트를 먼저 만들고, 화면은 Figma 또는 시안에서 화면 코드를 만드는 스킬에 맡겨요." },
        { t: "코드 생성기와 정적 분석(flutter analyze)을 돌리고, 스펙에 이 화면이 쓰는 UseCase 목록(## 의존 UseCase)을 덧붙여요." }
      ],
      team: [["flutter-domain-composer", "par"], ["flutter-core-composer", "par"], ["flutter-data-composer", "seq"], ["flutter-app-composer", "seq"], ["add-screen-from-figma", "par"], ["add-screen-from-mockup", "par"]],
      prev: ["build-context", "sync-design-resources", "create-flutter-project", "init-screen-arch", "init-core-logging"], next: ["build-deploy"],
      tip: "코드 구조는 core, domain, data, screen, app 계층으로 나뉘어요. domain과 data는 화면이 아니라 도메인 영역 단위로 폴더를 나눠요." },

    { id: "sync-design-resources", plugin: "dev-flutter", role: "dev", title: "디자인 자원 가져오기",
      oneLine: "디자인 폴더의 디자인 토큰과 자산을 Flutter 프로젝트로 가져와요.",
      say: ["/sync-design-resources"], sayExample: true,
      need: "디자인 폴더(<project>-design/) 또는 Figma와 함께 쓰던 예전 폴더",
      get: "Flutter 디자인 시스템 코드와 자산",
      paths: ["lib/core/design_system/", "assets/"],
      prev: ["build-screen-design"], next: ["build-impl"],
      note: "디자인 시스템이 seed로 바뀌면서, 이 스킬이 읽던 입력 파일 일부가 더 이상 생기지 않아요. 이 스킬을 포함한 Flutter 파일 6개를 고쳐야 하는데, 아직 손대지 않은 상태예요." },

    { id: "add-screen-from-figma", plugin: "dev-flutter", role: "dev", title: "Figma로 화면 코드 만들기",
      oneLine: "스펙의 디자인 출처가 Figma 주소일 때, 그 디자인으로 화면 코드를 만들어요.",
      say: ["/add-screen-from-figma"], sayExample: true,
      need: "디자인 출처가 Figma 주소인 화면 스펙",
      get: "화면 코드",
      paths: ["lib/screen/"],
      prev: ["build-impl"],
      note: "자세한 사용법은 문서에 남아 있지 않아요. 보통 'Flutter 앱 코드 만들기'가 대신 불러요." },

    { id: "add-screen-from-mockup", plugin: "dev-flutter", role: "dev", title: "시안으로 화면 코드 만들기",
      oneLine: "스펙의 디자인 출처가 로컬 시안일 때, 시안 HTML을 읽어 화면 코드를 만들어요.",
      say: ["/add-screen-from-mockup"], sayExample: true,
      need: "디자인 출처가 로컬 시안인 화면 스펙",
      get: "화면 코드",
      paths: ["lib/screen/"],
      prev: ["build-impl", "build-screen-design"],
      note: "시안의 디자인 토큰을 Dart 토큰으로 바꾸고, 상태별 시안 파일(.state-*.html)도 함께 읽어요. 보통 'Flutter 앱 코드 만들기'가 대신 불러요." },

    { id: "add-ds-component-from-figma", plugin: "dev-flutter", role: "dev", title: "Figma로 컴포넌트 코드 만들기",
      oneLine: "Figma 디자인에서 디자인 시스템 컴포넌트 코드를 만들어요.",
      say: ["/add-ds-component-from-figma"], sayExample: true,
      need: "Figma 컴포넌트",
      get: "디자인 시스템 컴포넌트 코드",
      paths: ["lib/core/design_system/"],
      note: "컴포넌트 작성 담당(flutter-ds-composer)과 검수 담당(flutter-ds-qa)이 함께 일해요. 자세한 사용법은 문서에 남아 있지 않아요." },

    { id: "add-ds-component-from-design", plugin: "dev-flutter", role: "dev", title: "디자인 폴더로 컴포넌트 코드 만들기",
      oneLine: "로컬 디자인 폴더에서 디자인 시스템 컴포넌트 코드를 만들어요.",
      say: ["/add-ds-component-from-design"], sayExample: true,
      need: "로컬 디자인 폴더",
      get: "디자인 시스템 컴포넌트 코드",
      paths: ["lib/core/design_system/"],
      note: "예전 디자인 폴더의 컴포넌트 파일을 읽던 스킬이라, 디자인 시스템이 seed로 바뀐 뒤 고쳐야 하는 파일 중 하나예요. 아직 손대지 않은 상태예요." },

    { id: "add-ds-component-to-gallery", plugin: "dev-flutter", role: "dev", title: "컴포넌트를 갤러리에 추가하기",
      oneLine: "디자인 시스템 컴포넌트를 갤러리에 추가하는 스킬로 보여요.",
      say: ["/add-ds-component-to-gallery"], sayExample: true,
      need: "문서에 적혀 있지 않아요.",
      get: "문서에 적혀 있지 않아요.",
      note: "Git 기록에 이름만 남아 있고 설명 문서는 없어요. 제목과 한 줄 설명은 이름을 보고 짐작한 것이에요." },

    { id: "add-screen-to-gallery", plugin: "dev-flutter", role: "dev", title: "화면을 갤러리에 추가하기",
      oneLine: "만든 화면을 갤러리에 추가하는 스킬로 보여요.",
      say: ["/add-screen-to-gallery"], sayExample: true,
      need: "문서에 적혀 있지 않아요.",
      get: "문서에 적혀 있지 않아요.",
      note: "Git 기록에 이름만 남아 있고 설명 문서는 없어요. 제목과 한 줄 설명은 이름을 보고 짐작한 것이에요." },

    { id: "add-platform-permission", plugin: "dev-flutter", role: "dev", title: "플랫폼 권한 추가하기",
      oneLine: "앱에 Android·iOS 권한 설정을 추가하는 스킬로 보여요.",
      say: ["/add-platform-permission"], sayExample: true,
      need: "문서에 적혀 있지 않아요.",
      get: "문서에 적혀 있지 않아요.",
      note: "Git 기록에 이름만 남아 있고 설명 문서는 없어요. 제목과 한 줄 설명은 이름을 보고 짐작한 것이에요." },

    { id: "create-flutter-project", plugin: "dev-flutter", role: "dev", title: "Flutter 프로젝트 만들기",
      oneLine: "Flutter 프로젝트가 없을 때 새로 만들어요.",
      say: ["/create-flutter-project"], sayExample: true,
      need: "프로젝트 이름과 위치",
      get: "새 Flutter 프로젝트",
      next: ["init-screen-arch"],
      note: "'Flutter 앱 코드 만들기'가 프로젝트가 없을 때 자동으로 불러요. 자세한 사용법은 문서에 남아 있지 않아요." },

    { id: "init-screen-arch", plugin: "dev-flutter", role: "dev", title: "화면 구조 준비하기",
      oneLine: "Flutter 프로젝트에 화면 코드의 기본 구조를 깔아요.",
      say: ["/init-screen-arch"], sayExample: true,
      need: "Flutter 프로젝트",
      get: "화면 코드 기본 구조",
      prev: ["create-flutter-project"], next: ["init-core-logging"],
      note: "'Flutter 앱 코드 만들기'가 자동으로 불러요. 자세한 사용법은 문서에 남아 있지 않아요." },

    { id: "init-core-logging", plugin: "dev-flutter", role: "dev", title: "로그 기능 준비하기",
      oneLine: "Flutter 프로젝트에 공통 로그 기능을 깔아요.",
      say: ["/init-core-logging"], sayExample: true,
      need: "Flutter 프로젝트",
      get: "공통 로그 코드",
      prev: ["init-screen-arch"], next: ["build-impl"],
      note: "'Flutter 앱 코드 만들기'가 자동으로 불러요. 자세한 사용법은 문서에 남아 있지 않아요." },

    { id: "init-server-project", plugin: "dev-server", role: "dev", title: "서버 프로젝트 준비하기",
      oneLine: "서버 코드를 넣을 프로젝트의 기본 틀을 만들어요.",
      say: ["/init-server-project"], sayExample: true,
      need: "서버 프로젝트 위치",
      get: "서버 프로젝트 기본 틀",
      next: ["build-server-impl"],
      note: "자세한 사용법은 문서에 남아 있지 않아요." },

    { id: "build-server-impl", plugin: "dev-server", role: "dev", title: "서버 코드 만들기",
      oneLine: "스펙의 서버 부분(db·api·policy·job)을 읽어 NestJS 서버 코드를 만들어요.",
      say: ["/build-server-impl"], sayExample: true,
      need: "서버 스펙(backend/db·api·policy·job)",
      get: "서버 코드, 마이그레이션, Repository 계층, 테스트",
      stepsKind: "list", stepsLabel: "맡은 일 (담당자별)",
      steps: [
        { t: "스키마 담당이 모든 영역의 데이터 저장 구조를 한 번에 만들어요." },
        { t: "영역 담당이 대상과 영역별로 API 계약, 정책, 테스트를 만들어요." },
        { t: "잡 담당이 영역별 예약 작업과 이벤트 작업을 만들어요." },
        { t: "검수 담당이 스펙과 코드가 서로 맞는지 검증해요." }
      ],
      team: [["server-schema-composer", "role"], ["server-area-composer", "role"], ["server-job-composer", "role"], ["server-impl-qa", "role"]],
      prev: ["build-context", "init-server-project"],
      tip: "스택에 따라 달라지는 부분은 reference/<stack>/ 템플릿으로 따로 둬요. 지금은 NestJS + TypeORM + MySQL 8만 지원해요. 담당자들이 어떤 순서로 일하는지는 문서에 적혀 있지 않아요." },

    { id: "init-deploy", plugin: "dev-deploy", role: "dev", title: "배포 준비하기",
      oneLine: "fastlane 배포에 필요한 기본 설정을 프로젝트에 깔아요.",
      say: ["/init-deploy"], sayExample: true,
      need: "Flutter 앱 프로젝트",
      get: "fastlane 배포 설정",
      next: ["build-deploy"],
      note: "'앱 배포하기'를 쓰기 전에 꼭 한 번 실행해야 해요. 여러 번 실행해도 있는 설정을 덮어쓰지 않고 빠진 것만 채워요. 자세한 사용법은 문서에 남아 있지 않아요." },

    { id: "build-deploy", plugin: "dev-deploy", role: "dev", title: "앱 배포하기",
      oneLine: "빌드한 앱을 스토어 테스트 트랙이나 Firebase App Distribution에 올려요.",
      say: ["배포해줘", "테스트플라이트 올려줘", "firebase 배포"],
      need: "'배포 준비하기'를 먼저 끝낸 프로젝트. 안 되어 있으면 안내하고 멈춰요.",
      get: "앱 파일(.aab·.ipa)과 업로드 결과. Play 내부·비공개 트랙, TestFlight, Firebase App Distribution 중 고른 곳에 올라가요.",
      steps: [
        { t: "대상 프로젝트를 찾고, '배포 준비하기'가 끝났는지 확인해요.", gate: true },
        { t: "빌드 종류(flavor), 올릴 곳, 트랙을 고르고, 인증 정보가 있는지 확인해요. 값은 읽지 않고 있는지만 봐요.", gate: true },
        { t: "버전을 정하고 최종 확인을 받아요. 승인하지 않으면 멈춰요.", gate: true },
        { t: "Android 배포 담당과 iOS 배포 담당이 동시에 올려요." }
      ],
      team: [["deploy-android", "par"], ["deploy-ios", "par"]],
      prev: ["init-deploy", "build-impl"],
      tip: "스토어 정식 심사 제출은 다루지 않아요. 배포 뒤에는 Git 관리의 릴리스 노트 스킬(git-release-note)을 이어서 쓸 수 있어요." },

    /* ───────── 공통: 저장소 도구 ───────── */
    { id: "find-skill", plugin: "root", role: "common", title: "알맞은 스킬 찾기",
      oneLine: "'내 상황에는 어느 스킬을 써야 하나요?'라는 질문에 답해 줘요.",
      say: ["/find-skill"],
      need: "지금 하려는 일에 대한 설명",
      get: "쓸 스킬과 진행 순서 안내",
      steps: [
        { t: "각 플러그인의 CLAUDE.md에 있는 스킬 표를 그때그때 읽어요." },
        { t: "상황에 맞는 스킬과 흐름을 알려 줘요." }
      ],
      tip: "사람이 직접 부를 때만 실행돼요. 스킬 목록을 미리 외워 두지 않고 실행할 때마다 읽어서, 없는 스킬을 추천하지 않아요." },

    { id: "align-scope", plugin: "root", role: "common", title: "작업 범위 정하기",
      oneLine: "작업을 시작하기 전에, 아직 정하지 않았거나 모호한 결정만 골라 인터뷰로 좁혀요.",
      say: ["/align-scope"],
      need: "하려는 작업에 대한 설명",
      get: "확정된 결정 요약",
      stepsKind: "list", stepsLabel: "인터뷰 규칙",
      steps: [
        { t: "한 번에 질문 하나만 해요." },
        { t: "질문마다 추천 답을 함께 보여 줘요." },
        { t: "사실은 Claude가 찾아보고, 결정은 사람이 내려요." },
        { t: "사람이 확인하기 전에는 작업을 시작하지 않아요.", gate: true }
      ],
      tip: "사람이 직접 부를 때만 실행돼요. '스펙 만들기' 같은 스킬도 처음 단계에서 같은 방식으로 인터뷰해요." },

    { id: "create-skill", plugin: "root", role: "common", title: "새 스킬 만들기",
      oneLine: "말로 설명한 요청을 정해진 형식의 스킬 문서(SKILL.md)로 만들어요.",
      say: ["/create-skill"],
      need: "만들고 싶은 스킬 설명. --category로 넣을 플러그인을 정해요. 정하지 않으면 저장소에 바로 넣어요.",
      get: "새 스킬 문서",
      paths: ["<category>/.claude/skills/<skill-name>/SKILL.md"],
      steps: [
        { t: "정본 템플릿(단일 스킬용 또는 여러 담당자를 지휘하는 스킬용)을 골라요." },
        { t: "요청 내용을 템플릿 형식에 맞춰 채워요." }
      ],
      tip: "새 스킬을 만들면 그 플러그인의 CLAUDE.md 스킬 목록과 플러그인 설명도 함께 고쳐야 해요." },

    { id: "create-agent", plugin: "root", role: "common", title: "새 전문가 만들기",
      oneLine: "스킬이 일을 맡길 새 전문가(에이전트) 문서를 정해진 형식으로 만들어요.",
      say: ["/create-agent"],
      need: "만들고 싶은 전문가의 역할 설명. --category로 넣을 플러그인을 정해요.",
      get: "새 에이전트 문서",
      paths: ["<category>/.claude/agents/<agent-name>.md"],
      steps: [
        { t: "에이전트 정본 템플릿을 불러와요." },
        { t: "요청 내용을 형식에 맞춰 채워요. 한 번 부를 때 한 단위의 일만 하도록 만들어요." }
      ] },

    { id: "doc-trim", plugin: "root", role: "common", title: "문서 다듬기",
      oneLine: "규칙, 단계, 수치는 그대로 두고 군더더기 설명만 줄여서 문서를 다듬어요.",
      say: ["/doc-trim"],
      need: "다듬을 .md 문서. 여러 문서를 함께 주면 문서끼리 맞는지도 봐요.",
      get: "다듬어진 문서",
      steps: [
        { t: "문서를 진단해요." },
        { t: "어떻게 고칠지 계획을 보여 줘요." },
        { t: "승인을 받아요.", gate: true },
        { t: "문서를 고쳐요." },
        { t: "원래 있던 규칙과 수치가 빠지지 않았는지 대조해요." }
      ],
      tip: "점검 기준은 .claude/skills/doc-trim/reference/trim-checklist.md에 있어요." },

    { id: "improve-skill", plugin: "root", role: "common", title: "스킬 개선하기",
      oneLine: "기존 스킬을 고쳐 더 낫게 만드는 도구로 보여요.",
      say: ["/improve-skill"],
      need: "문서에 적혀 있지 않아요.",
      get: "문서에 적혀 있지 않아요.",
      note: "설명 문서가 없어요. Git 기록에 스킬 파일(SKILL.md)과 기준표 파일(reference/improve-rubric.md)의 이름만 남아 있고, 내용은 없어요. 제목과 한 줄 설명은 이름을 보고 짐작한 것이에요." }
  ],

  agents: [
    { id: "business-planner", plugin: "plan-business", label: "기획 담당", t: "과제를 나누고 가치 제안을 정리해요. 제안서에서는 RFP 요구사항을 구조화해요." },
    { id: "business-analyst", plugin: "plan-business", guess: true, label: "분석 담당", t: "사업 환경과 요구사항을 분석해요." },
    { id: "business-researcher", plugin: "plan-business", guess: true, label: "리서치 담당", t: "시장과 경쟁 자료를 조사해요." },
    { id: "business-data-analyst", plugin: "plan-business", guess: true, label: "데이터 분석 담당", t: "수치 자료를 분석해요." },
    { id: "business-feasibility", plugin: "plan-business", guess: true, label: "실현 가능성 검토 담당", t: "계획이 실제로 가능한지 검토해요." },
    { id: "business-execution-planner", plugin: "plan-business", label: "실행 계획 담당", t: "일정, 재무 계획, 실행 계획을 세우고, 제안서에서는 견적도 내요." },
    { id: "business-stakeholder", plugin: "plan-business", label: "이해관계자 검토 담당", t: "의사결정자 입장에서 검토해요. 제안서에서는 발주처 평가위원 입장에서 봐요." },
    { id: "business-writer", plugin: "plan-business", guess: true, label: "작성 담당", t: "조사 결과를 모아 문서를 써요." },
    { id: "business-reviewer", plugin: "plan-business", label: "최종 검토 담당", t: "완성된 문서를 검토해요. 제안서에서는 RFP 요구사항과 맞는지도 봐요." },

    { id: "service-strategy-planner", plugin: "plan-service", guess: true, label: "전략 담당", t: "서비스 전략을 세워요." },
    { id: "service-ux-researcher", plugin: "plan-service", guess: true, label: "UX 리서치 담당", t: "사용자와 사용 맥락을 조사해요." },
    { id: "service-ux-designer", plugin: "plan-service", guess: true, label: "UX 설계 담당", t: "화면 흐름과 사용 경험을 설계해요." },
    { id: "service-growth-planner", plugin: "plan-service", guess: true, label: "성장 담당", t: "서비스 성장 방안을 기획해요." },
    { id: "service-ops-planner", plugin: "plan-service", guess: true, label: "운영 담당", t: "서비스 운영에 필요한 기능과 정책을 기획해요." },
    { id: "service-writer", plugin: "plan-service", label: "작성 담당", t: "기획서를 쓰는 유일한 담당자예요." },
    { id: "service-consistency-qa", plugin: "plan-service", label: "정합성 검증 담당", t: "기획서끼리 서로 맞는지 검증해요." },

    { id: "context-input-analyst", plugin: "context", label: "입력 분석 담당", t: "요구 문서나 기존 코드를 읽고 기능, 화면, 정책, 데이터 후보와 작업 계획을 정리해요. 파일은 만들지 않아요." },
    { id: "context-ia-writer", plugin: "context", label: "정보 구조 담당", t: "앱이나 관리자 화면의 정보 구조(IA)를 써요. 필요하면 앱 실행 환경 문서(runtime.md)도 함께 써요." },
    { id: "context-db-writer", plugin: "context", label: "데이터베이스 담당", t: "영역별 데이터 저장 구조를 써요." },
    { id: "context-policy-api-writer", plugin: "context", label: "정책·API 담당", t: "API 계약을 먼저 쓰고, 그 계약을 인용해 서버·화면 정책을 써요." },
    { id: "context-job-writer", plugin: "context", label: "비동기 작업 담당", t: "예약 작업, 이벤트, 큐 같은 비동기 작업을 잡마다 한 파일로 써요." },
    { id: "context-screen-writer", plugin: "context", label: "화면 스펙 담당", t: "화면 하나 또는 한 흐름의 화면들을 화면마다 한 파일로 써요." },
    { id: "context-consistency-qa", plugin: "context", label: "정합성 검토 담당", t: "화면, API, DB, 정보 구조, 정책, 잡이 서로 맞는지 검토하고 통과·실패를 알려 줘요." },

    { id: "screen-designer", plugin: "design", label: "화면 디자인 담당", t: "디자인 시스템 목록에서 부품을 골라 레이아웃 위에 화면 하나를 조립해요. 스타일을 새로 만들지 않아요." },
    { id: "screen-sketcher", plugin: "design", label: "스케치 담당", t: "디자인 시스템 없이 회색조로 화면 하나의 구도 한 가지를 그려요." },
    { id: "resource-designer", plugin: "design", label: "레이아웃 담당", t: "실제 화면에서 화면 유형 하나의 골격을 뽑아 정리해요." },
    { id: "design-reference-researcher", plugin: "design", label: "레퍼런스 조사 담당", t: "화면 유형 하나의 일반적인 UI·UX 패턴을 웹에서 조사해 사람에게 참고 자료로 줘요. 화면에 자동으로 넣지는 않아요." },
    { id: "brand-asset-designer", plugin: "design", label: "브랜드 자산 담당", t: "로고, 마스코트, 일러스트 중 한 유형을 SVG로 직접 그려요." },
    { id: "asset-fetcher", plugin: "design", label: "자산 조달 담당", t: "무료 아이콘이나 사진 한 건을 찾아 프로젝트 폴더에만 저장해요." },

    { id: "flutter-domain-composer", plugin: "dev-flutter", label: "도메인 코드 담당", t: "영역별 순수 비즈니스 코드를 써요." },
    { id: "flutter-core-composer", plugin: "dev-flutter", label: "공통 기술 코드 담당", t: "여러 화면이 함께 쓰는 기술 코드를 써요." },
    { id: "flutter-data-composer", plugin: "dev-flutter", guess: true, label: "데이터 코드 담당", t: "데이터를 가져오고 저장하는 코드를 써요." },
    { id: "flutter-app-composer", plugin: "dev-flutter", label: "앱 조립 담당", t: "의존성 연결, 라우팅, 앱 시작 코드를 써요." },
    { id: "flutter-ds-composer", plugin: "dev-flutter", label: "컴포넌트 코드 담당", t: "디자인 시스템 컴포넌트 코드를 써요." },
    { id: "flutter-ds-qa", plugin: "dev-flutter", label: "컴포넌트 검수 담당", t: "디자인 시스템 컴포넌트 코드를 검수해요." },
    { id: "flutter-token-curator", plugin: "dev-flutter", guess: true, label: "디자인 토큰 담당", t: "디자인 토큰을 Flutter 코드로 정리해요." },
    { id: "flutter-screen-composer", plugin: "dev-flutter", label: "화면 코드 담당", guess: true, t: "화면 코드를 쓰는 담당으로 보여요." },
    { id: "flutter-screen-qa", plugin: "dev-flutter", label: "화면 코드 검수 담당", guess: true, t: "화면 코드를 검수하는 담당으로 보여요." },
    { id: "flutter-screen-runtime-qa", plugin: "dev-flutter", label: "화면 실행 검수 담당", guess: true, t: "화면을 실제로 실행해서 검수하는 담당으로 보여요." },
    { id: "flutter-asset-curator", plugin: "dev-flutter", label: "자산 정리 담당", guess: true, t: "이미지 같은 앱 자산을 정리하는 담당으로 보여요." },
    { id: "flutter-launcher-curator", plugin: "dev-flutter", label: "앱 아이콘 담당", guess: true, t: "앱 실행 아이콘(런처 아이콘)을 정리하는 담당으로 보여요." },

    { id: "server-schema-composer", plugin: "dev-server", label: "스키마 담당", t: "모든 영역의 데이터 저장 구조를 한 번에 만들어요." },
    { id: "server-area-composer", plugin: "dev-server", label: "영역 코드 담당", t: "대상과 영역별로 API 계약, 정책, 테스트를 만들어요." },
    { id: "server-job-composer", plugin: "dev-server", label: "잡 코드 담당", t: "영역별 예약 작업과 이벤트 작업을 만들어요." },
    { id: "server-impl-qa", plugin: "dev-server", label: "서버 검수 담당", t: "스펙과 코드가 서로 맞는지 검증해요." },

    { id: "deploy-android", plugin: "dev-deploy", label: "Android 배포 담당", t: "Android 앱을 빌드해 Play 트랙이나 Firebase에 올려요." },
    { id: "deploy-ios", plugin: "dev-deploy", label: "iOS 배포 담당", t: "iOS 앱을 빌드해 TestFlight나 Firebase에 올려요." }
  ],

  situations: [
    { role: "plan", q: "새 사업이나 사업 확장을 회사 안의 의사결정자에게 설득해야 해요", skill: "build-business-plan", note: "고객사에 낸다면 제안서 쓰기" },
    { role: "plan", q: "특정 고객사의 RFP에 맞춰 제안서를 내야 해요", skill: "build-business-proposal", note: "사업기획서와 같은 전문가 9명" },
    { role: "plan", q: "완성한 기획서나 제안서(.md)를 보고용 HTML로 바꾸고 싶어요", skill: "build-business-report", note: "최종 통합 부분이 있어야 해요" },
    { role: "plan", q: "서비스 전체를 화면 단위로 처음부터 기획해야 해요", skill: "build-service-plan", note: "사업기획서를 입력으로 써요" },
    { role: "plan", q: "있는 기획서에 기능 하나만 더하고 싶어요", skill: "build-service-plan", note: "말로 요청하면 돼요" },
    { role: "plan", q: "다음에 무엇을 더 넣으면 좋을지 아이디어가 필요해요", skill: "build-service-ideate", note: "나중에 기획서에 반영할 수 있어요" },
    { role: "plan", q: "기획서나 요구 문서, 기존 코드를 개발용 스펙으로 바꿔야 해요", skill: "build-context", note: "구현 단계의 유일한 입구" },
    { role: "design", q: "정식 디자인 전에 화면 구도부터 비교해 보고 싶어요", skill: "build-screen-sketcher", note: "건너뛰어도 돼요" },
    { role: "design", q: "Figma 없이 정식 화면 시안을 만들어야 해요", skill: "build-screen-design", note: "디자인 폴더는 자동으로 준비돼요" },
    { role: "design", q: "앱 전체 화면을 한눈에 보거나 눌러 보고 싶어요", skill: "build-screen-overview", note: "있는 화면을 다시 묶기만 해요" },
    { role: "design", q: "임시 로고를 실제 브랜드 로고로 완성하고 싶어요", skill: "build-brand-asset", note: "마스코트·일러스트도 돼요" },
    { role: "design", q: "시안에 넣을 아이콘이나 사진이 필요해요", skill: "find-design-assets", note: "아이콘은 키 없이 받아요" },
    { role: "design", q: "완성한 시안을 에디터에서 직접 고치고 싶어요", skill: "build-claude-design", note: "Claude Design으로 옮겨요" },
    { role: "design", q: "화면 유형(아키타입)의 기본 골격을 직접 정리하고 싶어요", skill: "add-layout", note: "한 번에 한 유형씩" },
    { role: "dev", q: "스펙이 준비됐고 Flutter 코드를 만들어야 해요", skill: "build-impl", note: "스펙이 꼭 있어야 해요" },
    { role: "dev", q: "서버 스펙으로 서버 코드를 만들어야 해요", skill: "build-server-impl", note: "NestJS + MySQL 8" },
    { role: "dev", q: "빌드한 앱을 스토어 테스트 트랙이나 Firebase에 올려야 해요", skill: "build-deploy", note: "배포 준비하기를 먼저 해요" },
    { role: "common", q: "프로젝트 폴더가 아직 없어요", skill: "start-project", note: "다른 스킬이 자동으로 불러요" },
    { role: "common", q: "어느 스킬을 써야 할지 모르겠어요", skill: "find-skill", note: "직접 불러야 해요" },
    { role: "common", q: "작업 전에 정할 것부터 정리하고 싶어요", skill: "align-scope", note: "한 번에 한 질문씩" },
    { role: "common", q: "문서가 길고 장황해서 다듬고 싶어요", skill: "doc-trim", note: "규칙과 수치는 그대로 둬요" },
    { role: "common", q: "새 스킬을 직접 만들고 싶어요", skill: "create-skill", note: "에이전트는 새 전문가 만들기" }
  ],

  patterns: [
    { title: "확인 지점", t: "스킬은 중간중간 사람에게 확인받는 지점이 있어요. 확인을 받기 전에는 다음 단계로 넘어가지 않아요. 정하지 않은 계획을 정해진 것처럼 밀어붙이지 않기 위해서예요." },
    { title: "지휘하는 스킬과 일하는 전문가", t: "build로 시작하는 스킬은 대부분 문서나 코드를 직접 쓰지 않고 전문가(에이전트)에게 맡겨요. 결과물을 쓰는 권한은 보통 전문가 한 명에게 모여 있어요. 예를 들어 서비스 기획서는 작성 담당만 써요." },
    { title: "여러 번 실행해도 안전함", t: "init으로 시작하는 준비 스킬은 다시 실행해도 있는 것을 덮어쓰지 않고 빠진 것만 채워요. --force 옵션을 주지 않는 한 여러 번 불러도 괜찮아요." },
    { title: "나중에 맞추기", t: "스펙 만들기의 고치기 모드나 화면 시안 만들기의 --reconcile 옵션처럼, 먼저 진행하고 나중에 스펙과 맞추는 길이 있어요. 순서를 꼭 지키지 않아도 커밋할 때 다시 맞출 수 있어요." }
  ],

  flow: {
    business: [
      { label: "사업기획서·제안서", nodes: ["build-business-plan", "build-business-proposal"] },
      { label: "보고서 (선택)", nodes: ["build-business-report"], optional: true }
    ],
    service: [
      { label: "서비스 기획서와 아이디어", nodes: ["build-service-plan", "build-service-ideate"], note: "두 스킬은 서로 오가요. 아이디어를 받아 기획서에 반영하고 기획서를 바탕으로 다시 아이디어를 받아요." }
    ],
    build: [
      { label: "스펙", nodes: ["build-context"] },
      { label: "스케치 (선택)", nodes: ["build-screen-sketcher"], optional: true },
      { label: "화면 시안 (선택)", nodes: ["init-project-design", "build-screen-design"], optional: true },
      { label: "시안 다듬기 (선택)", nodes: ["build-screen-overview", "build-brand-asset", "find-design-assets", "add-layout", "build-claude-design"], optional: true },
      { label: "코드", nodes: ["sync-design-resources", "build-impl", "build-server-impl"] },
      { label: "배포", nodes: ["init-deploy", "build-deploy"] }
    ]
  },

  glossary: [
    { term: "플러그인", t: "관련 스킬과 전문가를 한 묶음으로 담은 Claude Code 확장이에요. 이 저장소에는 플러그인 10개가 있어요." },
    { term: "마켓플레이스", t: "플러그인 여러 개를 모아 둔 목록이에요. 이 저장소 폴더 자체가 'minuet-claude'라는 로컬 마켓플레이스예요." },
    { term: "스킬", t: "Claude에게 주는 작업 매뉴얼이에요. '사업기획해줘'처럼 말하면 Claude가 알맞은 스킬을 찾아 그 순서대로 일해요." },
    { term: "에이전트 (전문가)", t: "스킬이 일을 나눠 맡기는 역할이에요. 분석 담당, 작성 담당처럼 한 가지 일만 해요. 문서에서는 워커라고도 불러요." },
    { term: "오케스트레이터", t: "전문가 여러 명에게 일을 나눠 주고 순서를 관리하는 스킬이에요. build로 시작하는 스킬이 대부분 여기에 해당해요." },
    { term: "확인 지점 (게이트)", t: "스킬이 멈춰서 사람에게 확인받는 지점이에요. 확인 전에는 다음 단계로 넘어가지 않아요." },
    { term: "스펙 (context)", t: "개발자가 바로 코드를 쓸 수 있도록 화면, 정책, API, 데이터를 자세히 정리한 명세예요." },
    { term: "IA (정보 구조)", t: "서비스에 어떤 화면이 있고 어떻게 이어지는지 정리한 구조예요." },
    { term: "foundation (공통 기반 문서)", t: "서비스 기획서에서 여러 화면이 함께 따르는 기준을 모아 둔 문서예요. 화면별 기획서보다 먼저 써요." },
    { term: "스케치", t: "색과 장식 없이 회색조로 화면 구도만 잡은 초안이에요. '와이어프레임 스케치하기'가 만들어요." },
    { term: "와이어프레임", t: "화면 설계도예요. 이 저장소에서는 디자인 시스템을 적용한 고품질 화면 시안도 와이어프레임이라고 불러요." },
    { term: "시안 (목업)", t: "디자인 시스템을 적용해 실제 모습에 가깝게 만든 화면이에요. 이 저장소에서는 HTML로 만들어요." },
    { term: "seed 디자인 시스템", t: "당근마켓의 SEED Design(Apache-2.0)을 그대로 옮겨 온 디자인 시스템이에요. 색, 글자 크기 단계, 간격, 모서리, 컴포넌트 87종을 정해 줘요. 글꼴은 따로 없어서 기기 기본 글꼴로 보여요. seed 원본 파일은 직접 고치지 않아요." },
    { term: "레이아웃 아키타입", t: "화면 유형마다 정한 기본 골격이에요. seed가 정해 주지 않아서 프로젝트마다 만들어요. 레이아웃 담당이 실제 화면에서 골격을 뽑아 정리해요." },
    { term: "brand.css (브랜드 색 파일)", t: "seed의 기본 색을 우리 브랜드 색으로 바꾸는 파일 한 장이에요. 직접 고칠 때는 색 단계(100~1000)를 전부 바꿔야 해요. 500·600만 바꾸면 버튼 색이 바뀌지 않아요." },
    { term: "[○○ 미확정]", t: "시안에 보이는 이 표시는, 문서에 정해지지 않은 문구를 Claude가 지어내지 않고 비워 둔 자리예요. 기획에서 문구를 정하면 채워져요." },
    { term: "<project>", t: "경로에 나오는 프로젝트 이름 자리예요. 예를 들어 runmate 프로젝트라면 <project>-design/은 runmate-design/이 돼요." },
    { term: "<context-dir>", t: "스펙을 저장한 폴더 자리예요. 스펙 만들기를 실행할 때 정해요." },
    { term: "<target>", t: "앱 사용자 화면(app)과 관리자 화면(admin)을 구분하는 자리예요. 대상이 하나면 app만 생겨요." },
    { term: "<flow>와 <NN-name>", t: "<flow>는 회원가입처럼 이어지는 화면 묶음이고, <NN-name>은 그 안의 화면 번호와 이름(예: 01-login)이에요." },
    { term: "워크스페이스", t: "프로젝트 결과물이 쌓이는 workspace/ 폴더예요. 프로젝트마다 하위 폴더가 하나씩 생겨요." },
    { term: "파이프라인", t: "기획, 스펙, 디자인, 개발로 이어지는 작업 흐름이에요. 진행 관리 플러그인이 단계끼리 맞는지 지켜봐요." },
    { term: "bootstrap / change", t: "처음부터 새로 만드는 모드와 이미 있는 것을 고치는 모드예요." },
    { term: "정합성", t: "여러 문서가 서로 어긋나지 않고 맞는 상태예요. 예를 들어 화면 스펙이 부르는 API가 API 스펙에 실제로 있어야 해요." }
  ],

  install: [
    { title: "전부 한 번에 쓰기 (추천)", t: "저장소를 받은 뒤 그 폴더(loom)를 Claude Code 프로젝트로 열기만 하면 돼요. 플러그인 10개가 이미 켜져 있어서 설치 명령이 필요 없어요.",
      code: "git clone https://github.com/lilconan/loom.git" },
    { title: "다른 프로젝트에서 골라 쓰기", t: "작업 중인 다른 프로젝트에서 이 저장소를 마켓플레이스로 등록하고 필요한 플러그인만 설치해요. 이름 뒤에 @마켓플레이스명은 붙이지 않아요.",
      code: "/plugin marketplace add https://github.com/lilconan/loom.git\n/plugin install plan-service\n/plugin install design" },
    { title: "플러그인 하나만 쓰기", t: "특정 폴더(예: plan/service/)만 Claude Code 프로젝트로 열면, 그 폴더의 플러그인만 켜져요.", code: "" }
  ],
  update: [
    { t: "새 버전을 받을 때", code: "/plugin marketplace update" },
    { t: "등록된 마켓플레이스 보기", code: "/plugin marketplace list" },
    { t: "설치된 플러그인 보기", code: "/plugin list" }
  ],

  workspace: [
    { path: "workspace/<name>/", t: "프로젝트 하나의 폴더예요." },
    { path: "concept-brief.md", t: "무엇을 만들지 정리한 한 장 요약이에요." },
    { path: "pipeline/", t: "단계 진행 보드와 작업 노트가 있어요." },
    { path: "<name>-plan/", t: "서비스 기획서가 쌓여요." },
    { path: "<name>-business/", t: "사업기획서와 제안서가 쌓여요." },
    { path: "<name>-context/", t: "스펙이 쌓여요." },
    { path: "<name>-design/", t: "화면 시안, 레이아웃, 아이콘, 이미지가 쌓여요." }
  ]
};

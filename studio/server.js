#!/usr/bin/env node
// minuet 스튜디오 — 브라우저에서 minuet 스킬을 실행하는 로컬 서버.
//
// 화면(app.html)에서 입력을 받으면 `claude -p`로 스킬을 실행한다. 스킬이 확인 지점에서 턴을 끝내면
// 화면에 답변 칸이 열리고, 사용자가 답하면 `--resume`으로 같은 대화를 이어 간다.
// 결과물은 저장소의 workspace/<slug>/ 에 쌓인다. 의존성 없음 (Node 18+ 표준 라이브러리만).
//
// 환경 변수
//   MINUET_STUDIO_PORT     포트 (기본 4880, 사용 중이면 다음 포트)
//   MINUET_STUDIO_CLAUDE   claude 실행 파일 (기본: PATH의 claude)
//   MINUET_STUDIO_MODEL    --model 값 (기본: haiku — 가장 싸고 빠른 모델. 전문가도 같은 모델을 이어받는다)
//   MINUET_STUDIO_MOCK=1   claude 대신 mock/<skill>.json 녹화본 재생 (토큰 0)
//   MINUET_STUDIO_NO_OPEN=1 시작할 때 브라우저를 열지 않음

'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn, spawnSync } = require('child_process');

const STUDIO = __dirname;
const ROOT = path.resolve(STUDIO, '..');
const WORKSPACE = path.join(ROOT, 'workspace');
const MOCK = process.env.MINUET_STUDIO_MOCK === '1';
const CLAUDE_BIN = process.env.MINUET_STUDIO_CLAUDE || 'claude';
const MODEL = process.env.MINUET_STUDIO_MODEL || 'haiku';
let PORT = Number(process.env.MINUET_STUDIO_PORT || 4880);

// ── 스킬 정의 ─────────────────────────────────────────────
// 화면의 입력 폼과 단계 표시줄이 이 정의를 그대로 쓴다. 스킬을 늘릴 때 여기에 하나씩 더한다.
const SKILLS = {
  'build-service-plan': {
    title: '서비스 기획서 쓰기',
    summary: '서비스 아이디어를 화면 단위 기획서로 만들어요. 전문가 7명이 조사·작성·검증을 나눠 맡아요.',
    plugin: 'plan/service/.claude',
    newProject: true,
    outDir: (slug) => `${slug}-plan`,
    fields: [
      { id: 'title', label: '서비스 이름', type: 'text', required: true, placeholder: '예: 런메이트' },
      { id: 'slug', label: '폴더 이름 (영문)', type: 'slug', required: true, placeholder: '예: runmate', help: '영문 소문자, 숫자, 하이픈만 써요. 결과물 폴더 이름이 돼요.' },
      { id: 'summary', label: '서비스 설명', type: 'textarea', required: true, rows: 5, placeholder: '어떤 서비스인지, 누구의 어떤 문제를 푸는지 자유롭게 적어 주세요.' },
      { id: 'users', label: '대상 사용자', type: 'textarea', rows: 2, placeholder: '예: 혼자 달리기가 지루한 20~30대 직장인' },
      { id: 'features', label: '꼭 넣고 싶은 기능', type: 'textarea', rows: 3, placeholder: '한 줄에 하나씩 적어 주세요.' },
      { id: 'refs', label: '참고 자료', type: 'textarea', rows: 4, placeholder: '사업기획서나 회의 메모를 붙여 넣어도 돼요.' },
    ],
    stages: [
      { id: 'BRIEF', label: '브리핑', files: ['service_context.md'] },
      { id: 'RESEARCH', label: '조사', files: ['_research/ux-design.md', '_research/growth.md', '_research/ops.md'] },
      { id: 'WRITE', label: '작성', files: ['foundation/overview.md', 'ia.md'] },
      { id: 'DONE', label: '검증', files: ['_qa/report.md'] },
    ],
    waits: { BRIEF: '브리핑 확인', RESEARCH: '화면 목록 확인', DONE: '완료' },
    prompt: (f) => [
      'build-service-plan 스킬로 서비스 기획서를 처음부터 써 줘.',
      '',
      `- 서비스 이름: ${f.title}`,
      `- 슬러그: ${f.slug}`,
      `- 결과물 폴더: ./${f.slug}-plan/`,
      '', '## 서비스 설명', f.summary,
      f.users ? `\n## 대상 사용자\n${f.users}` : '',
      f.features ? `\n## 꼭 넣고 싶은 기능\n${f.features}` : '',
      f.refs ? `\n## 참고 자료\n${f.refs}` : '',
    ].join('\n'),
    quick: { BRIEF: ['좋아요, 이대로 진행해 주세요'], RESEARCH: ['좋아요, 이 화면 목록으로 작성해 주세요'] },
  },
  'build-service-ideate': {
    title: '아이디어 제안받기',
    summary: '이미 쓴 서비스 기획서에 무엇을 더하면 좋을지 전문가 5명이 따로 제안하고, 고른 아이디어를 기획서에 반영해요.',
    plugin: 'plan/service/.claude',
    newProject: false,            // 기존 프로젝트 폴더 안에서 실행한다
    taskKey: 'idea', taskLabel: '아이디어',
    outDir: (slug, st) => `${slug}-plan/ideate/${st.run}`,
    fields: [
      { id: 'project', label: '아이디어를 받을 기획서', type: 'plan', required: true, help: '서비스 기획서 쓰기로 만든 프로젝트만 고를 수 있어요.' },
      { id: 'focus', label: '집중할 영역', type: 'text', placeholder: '예: 재방문, 첫 만남의 안전 (비우면 서비스 전체)' },
      { id: 'notes', label: '메모', type: 'textarea', rows: 3, placeholder: '사용자 반응, 회의에서 나온 이야기 등을 적어 주세요.' },
    ],
    stages: [
      { id: 'BRIEF', label: '브리핑', files: ['brief.md'] },
      { id: 'IDEAS', label: '아이디어', files: ['strategy.md', 'ux-research.md', 'ux-design.md', 'growth.md', 'ops.md'] },
      { id: 'RANK', label: '우선순위', files: ['ideas.md'] },
      { id: 'DONE', label: '반영', files: ['decision.md'] },
    ],
    waits: { IDEAS: '반영할 아이디어 고르기', DONE: '완료' },
    prompt: (f, st) => [
      'build-service-ideate 스킬로 아이디어를 제안해 줘.',
      '',
      `- 기획서 폴더: ./${f.project}-plan/`,
      `- 결과물 폴더: ./${f.project}-plan/ideate/${st.run}/`,
      `- 집중할 영역: ${f.focus || '서비스 전체'}`,
      f.notes ? `\n## 메모\n${f.notes}` : '',
    ].join('\n'),
    quick: { IDEAS: ['P1 아이디어를 모두 반영해 주세요', '지금은 모두 보류하고 기록만 남겨 주세요'] },
  },
};
SKILLS['build-business-plan'] = {
  title: '사업기획서 쓰기',
  summary: '사업 테마를 회사 안의 의사결정자를 설득하는 사업기획서로 만들어요. 전문가 9명이 조사·분석·실행 계획·검토를 나눠 맡고, 시장 자료는 웹에서 출처와 함께 찾아요.',
  plugin: 'plan/business/.claude',
  newProject: true,
  outDir: (slug) => `${slug}-business`,
  fields: [
    { id: 'title', label: '사업 이름', type: 'text', required: true, placeholder: '예: 동네 러닝 메이트 서비스' },
    { id: 'slug', label: '폴더 이름 (영문)', type: 'slug', required: true, placeholder: '예: runmate-biz', help: '영문 소문자, 숫자, 하이픈만 써요. 결과물 폴더 이름이 돼요.' },
    { id: 'theme', label: '사업 테마 한 문장', type: 'textarea', required: true, rows: 2, placeholder: '예: 동네에서 함께 달릴 사람을 이어 주는 러닝 메이트 앱을 사내 신사업으로 시작한다.' },
    { id: 'decider', label: '의사결정자', type: 'text', placeholder: '예: 대표, 신사업 위원회' },
    { id: 'goal', label: '이 기획서의 목적', type: 'text', placeholder: '예: 시범 사업 예산 승인' },
    { id: 'bep', label: '손익분기 목표 기간', type: 'text', placeholder: '예: 24개월' },
    { id: 'strength', label: '우리 강점', type: 'textarea', rows: 2, placeholder: '예: 기존 헬스케어 앱 사용자 30만 명, 웨어러블 연동 경험' },
    { id: 'budget', label: '예산', type: 'text', placeholder: '예: 첫해 5억 원' },
    { id: 'people', label: '투입 인력', type: 'text', placeholder: '예: 기획 1, 개발 3, 디자인 1' },
    { id: 'refs', label: '참고 자료', type: 'textarea', rows: 4, placeholder: '회의 메모, 내부 자료 요약 등을 붙여 넣어도 돼요.' },
  ],
  stages: [
    { id: 'KICKOFF', label: '킥오프', files: ['_work/brief.md', '_work/planner.md'] },
    { id: 'RESEARCH', label: '조사', files: ['_work/analysis.md', '_work/research.md', '_work/data.md', '_work/feasibility.md'] },
    { id: 'PLAN', label: '실행 계획', files: ['_work/execution.md', '_work/stakeholder.md'] },
    { id: 'WRITE', label: '작성', files: [(slug) => `businessplan/${slug}.md`] },
    { id: 'DONE', label: '검토', files: ['_work/review.md'] },
  ],
  waits: { KICKOFF: '킥오프 확인', DRAFT: '작성 방향 확인', DONE: '완료' },
  prompt: (f) => [
    'build-business-plan 스킬로 사업기획서를 써 줘.',
    '',
    `- 사업 이름: ${f.title}`,
    `- 슬러그: ${f.slug}`,
    `- 결과물 폴더: ./${f.slug}-business/`,
    `- 사업 테마: ${f.theme}`,
    '', '## 핵심 질문의 답 (비어 있으면 [미정])',
    `- 의사결정자: ${f.decider || '[미정]'}`,
    `- 목적: ${f.goal || '[미정]'}`,
    `- 손익분기 목표 기간: ${f.bep || '[미정]'}`,
    `- 우리 강점: ${f.strength || '[미정]'}`,
    `- 예산: ${f.budget || '[미정]'}`,
    `- 투입 인력: ${f.people || '[미정]'}`,
    f.refs ? `\n## 참고 자료\n${f.refs}` : '',
  ].join('\n'),
  quick: { KICKOFF: ['좋아요, 이대로 조사를 시작해 주세요'], DRAFT: ['좋아요, 이 방향으로 본문을 써 주세요'] },
};

SKILLS['build-business-proposal'] = {
  title: '제안서 쓰기',
  summary: '고객사의 제안 요청서(RFP)에 맞춰 제안서를 만들어요. 요구사항마다 대응 방안과 근거를 표로 정리하고, 단계별 일정과 견적을 계산해요.',
  plugin: 'plan/business/.claude',
  newProject: true,
  outDir: (slug) => `${slug}-business`,
  fields: [
    { id: 'title', label: '제안서 이름', type: 'text', required: true, placeholder: '예: OO시 걷기 활성화 앱 구축 제안' },
    { id: 'slug', label: '폴더 이름 (영문)', type: 'slug', required: true, placeholder: '예: oo-walk-proposal', help: '영문 소문자, 숫자, 하이픈만 써요. 결과물 폴더 이름이 돼요.' },
    { id: 'customer', label: '고객사(발주처)', type: 'text', required: true, placeholder: '예: OO시청 건강정책과' },
    { id: 'rfp', label: 'RFP 요구사항', type: 'textarea', required: true, rows: 8, placeholder: 'RFP 본문이나 요구사항 목록을 붙여 넣어 주세요.' },
    { id: 'decider', label: '평가위원·의사결정자', type: 'text', placeholder: '예: 외부 평가위원 5명' },
    { id: 'deadline', label: '납기와 예산', type: 'text', placeholder: '예: 계약 후 6개월, 2억 원(부가세 포함)' },
    { id: 'contract', label: '계약 유형', type: 'text', placeholder: '예: 협상에 의한 계약' },
    { id: 'scoring', label: '평가 배점 기준', type: 'textarea', rows: 3, placeholder: '예: 기술 80점(사업 이해 10, 수행 방안 40, 관리 30), 가격 20점' },
    { id: 'strength', label: '우리 차별점', type: 'textarea', rows: 2, placeholder: '예: 걷기 리워드 앱 운영 경험, 웨어러블 연동' },
    { id: 'company', label: '자사 서비스·실적', type: 'textarea', rows: 3, placeholder: '비슷한 사업 실적, 보유 서비스, 인력을 적어 주세요. 여기에 없는 실적은 제안서에 쓰지 않아요.' },
  ],
  stages: [
    { id: 'KICKOFF', label: '킥오프', files: ['_proposal/brief.md', '_proposal/planner.md'] },
    { id: 'RESEARCH', label: '조사', files: ['_proposal/analysis.md', '_proposal/research.md', '_proposal/data.md', '_proposal/feasibility.md'] },
    { id: 'PLAN', label: '일정·견적', files: ['_proposal/execution.md', '_proposal/stakeholder.md'] },
    { id: 'WRITE', label: '작성', files: [(slug) => `proposal/${slug}.md`] },
    { id: 'DONE', label: '검토', files: ['_proposal/review.md'] },
  ],
  waits: { KICKOFF: '킥오프 확인', DRAFT: '작성 방향 확인', DONE: '완료' },
  prompt: (f) => [
    'build-business-proposal 스킬로 제안서를 써 줘.',
    '',
    `- 제안서 이름: ${f.title}`,
    `- 슬러그: ${f.slug}`,
    `- 결과물 폴더: ./${f.slug}-business/`,
    `- 고객사: ${f.customer}`,
    '', '## RFP 요구사항', f.rfp,
    '', '## 핵심 질문의 답 (비어 있으면 [미정])',
    `- 평가위원·의사결정자: ${f.decider || '[미정]'}`,
    `- 납기와 예산: ${f.deadline || '[미정]'}`,
    `- 계약 유형: ${f.contract || '[미정]'}`,
    `- 평가 배점 기준: ${f.scoring || '[미정]'}`,
    `- 우리 차별점: ${f.strength || '[미정]'}`,
    `- 자사 서비스·실적: ${f.company || '[미정]'}`,
  ].join('\n'),
  quick: { KICKOFF: ['좋아요, 이대로 조사를 시작해 주세요'], DRAFT: ['좋아요, 이 방향으로 본문을 써 주세요'] },
};

SKILLS['build-context'] = {
  title: '스펙 만들기',
  summary: '서비스 기획서를 개발자가 바로 쓸 수 있는 스펙으로 정리해요. 데이터베이스, API, 정책, 화면, 비동기 작업을 담당 7명이 나눠 쓰고 서로 맞는지 검증해요.',
  plugin: 'context/.claude',
  newProject: false,
  taskKey: 'spec', taskLabel: '스펙',
  outDir: (slug) => `${slug}-context`,
  fields: [
    { id: 'project', label: '스펙으로 바꿀 기획서', type: 'plan', required: true, help: '서비스 기획서 쓰기로 만든 프로젝트만 고를 수 있어요. 스펙은 <폴더>-context/ 에 쌓여요.' },
    { id: 'target', label: '대상', type: 'select', required: true, options: [
      { value: 'app', label: '사용자 앱만' }, { value: 'app,admin', label: '사용자 앱과 관리자 웹' }] },
    { id: 'notes', label: '추가 요구사항', type: 'textarea', rows: 4, placeholder: '기획서에 없는 기술 조건, 연동 대상, 정해 둔 결정이 있으면 적어 주세요.' },
  ],
  stages: [
    { id: 'SCOPE', label: '분석', files: ['_meta/dispatch.md'] },
    { id: 'BASE', label: '구조·데이터', files: ['frontend/app/ia.md', 'backend/db'] },
    { id: 'API', label: 'API·정책', files: ['backend/api/app', 'backend/policy'] },
    { id: 'SCREEN', label: '화면', files: ['frontend/app/screen'] },
    { id: 'DONE', label: '검증', files: ['_qa/report.md'] },
  ],
  waits: { SCOPE: '범위 확인', DONE: '완료' },
  prompt: (f) => [
    'build-context 스킬로 스펙을 처음부터 만들어 줘.',
    '',
    `- 스펙 폴더(context-dir): ./${f.project}-context/`,
    `- 입력 문서: 서비스 기획서 폴더 ./${f.project}-plan/`,
    `- 대상: ${f.target}`,
    f.notes ? `\n## 추가 요구사항\n${f.notes}` : '',
  ].join('\n'),
  quick: { SCOPE: ['좋아요, 추천 답대로 정하고 작성해 주세요'] },
};

// ── 화면 시안: 디자인 폴더 준비 ──────────────────────────────
// 실행 전에 서버가 디자인 자원을 프로젝트로 복사한다. Claude 는 작업 폴더 밖을 읽지 못하기 때문이다.
const DESIGN_RES = path.join(ROOT, 'design', 'design-resources');
const SEED_CHECK = path.join(ROOT, 'design', '.claude', 'skills', 'build-screen-design', 'reference', 'seed_check.py');
function hexToRgb(h) { const m = /^#?([0-9a-f]{6})$/i.exec(String(h).trim()); if (!m) return null; const n = parseInt(m[1], 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
function mix(a, b, t) { return '#' + a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, '0')).join(''); }
// seed 의 brand 색은 carrot 램프(100~1000)를 참조한다. 램프 전체를 프로젝트 색으로 덮어야 버튼 색까지 바뀐다.
function brandCss(hex) {
  const base = hexToRgb(hex) || hexToRgb('#06C755');
  const W = [255, 255, 255], B = [0, 0, 0];
  const steps = { 100: mix(base, W, 0.9), 200: mix(base, W, 0.8), 300: mix(base, W, 0.6), 400: mix(base, W, 0.4), 500: mix(base, W, 0.2),
    600: mix(base, W, 0), 700: mix(base, B, 0.15), 800: mix(base, B, 0.3), 900: mix(base, B, 0.5), 1000: mix(base, B, 0.7) };
  const vars = Object.entries(steps).map(([k, v]) => `  --seed-color-palette-carrot-${k}: ${v};`).join('\n');
  return `/* 브랜드 색: seed 기본 주황(carrot) 램프를 프로젝트 색 ${hex} 로 바꾼다. 스튜디오가 만든다. */\n:root, [data-seed-color-mode] {\n${vars}\n  --seed-color-bg-brand-solid: var(--seed-color-palette-carrot-600);\n  --seed-color-fg-on-brand-solid: #ffffff;\n}\n`;
}
function copyDir(src, dst) {
  fs.mkdirSync(dst, { recursive: true });
  for (const n of fs.readdirSync(src)) {
    if (n.startsWith('_') || n === '.DS_Store') continue;
    const s = path.join(src, n), d = path.join(dst, n);
    if (isDir(s)) copyDir(s, d); else fs.copyFileSync(s, d);
  }
}
function prepareDesign(project, f) {
  const d = path.join(WORKSPACE, project, `${project}-design`);
  copyDir(path.join(DESIGN_RES, 'seed'), path.join(d, 'seed'));
  copyDir(path.join(DESIGN_RES, 'seed-ext'), path.join(d, 'seed-ext'));
  copyDir(path.join(DESIGN_RES, 'icon'), path.join(d, 'icon'));
  fs.copyFileSync(path.join(DESIGN_RES, 'NOTICES.md'), path.join(d, 'NOTICES.md'));
  fs.mkdirSync(path.join(d, '_tools'), { recursive: true });
  fs.copyFileSync(SEED_CHECK, path.join(d, '_tools', 'seed_check.py'));
  fs.writeFileSync(path.join(d, 'brand.css'), brandCss(f.color || '#06C755'));
}

SKILLS['build-screen-design'] = {
  title: '화면 시안 만들기',
  summary: '스펙이나 서비스 기획서의 화면을 seed 디자인 시스템으로 HTML 시안을 만들어요. 화면 유형별 골격을 먼저 잡고, 흐름마다 화면을 그린 뒤 자동 검사로 규칙을 확인해요.',
  plugin: 'design/.claude',
  newProject: false,
  taskKey: 'design', taskLabel: '화면 시안',
  outDir: (slug) => `${slug}-design`,
  fields: [
    { id: 'project', label: '시안을 만들 프로젝트', type: 'plan', required: true, help: '서비스 기획서가 있는 프로젝트를 골라요. 결과물은 <폴더>-design/ 에 쌓여요.' },
    { id: 'source', label: '원본', type: 'select', required: true, options: [
      { value: 'context', label: '스펙 (스펙 만들기를 먼저 했을 때)' }, { value: 'plan', label: '서비스 기획서' }] },
    { id: 'scope', label: '범위 (흐름)', type: 'text', placeholder: '예: find-run, onboarding (비우면 전체)', help: '화면이 많으면 비용이 커져요. 처음에는 흐름 한두 개로 시작해 보세요.' },
    { id: 'color', label: '브랜드 색', type: 'text', placeholder: '#06C755', help: '16진수 색 코드예요. 비우면 LINE Green(#06C755)을 써요.' },
  ],
  stages: [
    { id: 'SCOPE', label: '범위', files: ['_meta/plan.md'] },
    { id: 'LAYOUT', label: '레이아웃', files: ['layout/index.md'] },
    { id: 'SCREEN', label: '화면', files: ['screen/app'] },
    { id: 'DONE', label: '검사', files: ['_qa/report.md'] },
  ],
  waits: { SCOPE: '범위 확인', DONE: '완료' },
  validate: (f) => {
    if (f.color && !hexToRgb(f.color)) return "브랜드 색은 '#06C755'처럼 16진수 여섯 자리로 적어 주세요.";
    if (f.source === 'context' && !isDir(path.join(WORKSPACE, f.project, `${f.project}-context`, 'frontend', 'app', 'screen')))
      return '이 프로젝트에는 스펙이 없어요. 원본을 서비스 기획서로 고르거나, 스펙 만들기를 먼저 해 주세요.';
    return null;
  },
  prepare: (f) => prepareDesign(f.project, f),
  extraTools: (project) => [`Bash(python3 ${project}-design/_tools/seed_check.py:*)`],
  prompt: (f) => [
    'build-screen-design 스킬로 화면 시안을 만들어 줘.',
    '',
    `- 디자인 폴더: ./${f.project}-design/ (seed, seed-ext, brand.css, icon, _tools 는 준비돼 있어)`,
    `- 원본: ${f.source === 'context' ? `스펙 ./${f.project}-context/frontend/app/screen/ (정보 구조는 ./${f.project}-context/frontend/app/ia.md)` : `서비스 기획서 ./${f.project}-plan/screen/ (정보 구조는 ./${f.project}-plan/ia.md)`}`,
    `- 대상: app · 화면 크기: 모바일 390×844`,
    `- 범위: ${f.scope ? `흐름 ${f.scope}` : '전체'}`,
    `- 브랜드 색: ${f.color || '#06C755'}`,
  ].join('\n'),
  quick: { SCOPE: ['좋아요, 이대로 만들어 주세요'] },
};

// 새 작업 화면에서 스킬을 묶어 보여 줄 단계. 순서대로 이어 쓰면 기획부터 화면까지 이어진다.
const GROUPS = [
  { n: 1, title: '사업 문서', sub: '설득하고 수주하기', ids: ['build-business-plan', 'build-business-proposal'] },
  { n: 2, title: '서비스 기획', sub: '화면 단위로 설계하기', ids: ['build-service-plan', 'build-service-ideate'] },
  { n: 3, title: '개발 준비', sub: '스펙과 화면으로 넘기기', ids: ['build-context', 'build-screen-design'] },
];
// 스킬 카드에 보여 줄 안내. meta 는 실제로 돌려 본 결과 기준([전문가 수, 시간]),
// next 는 이 스킬이 끝난 작업에서 이어 할 스킬([스킬 id, 버튼 문구, 기획서를 미리 고를지]).
const SKILL_UI = {
  'build-business-plan':     { ic: 'chart',  line: '사업 테마를 의사결정자를 설득하는 기획서로 만들어요. 시장 자료는 웹에서 출처와 함께 찾아요.', meta: ['9명', '약 25분'], next: ['build-service-plan', '서비스 기획하기', false] },
  'build-business-proposal': { ic: 'check',  line: '고객사의 제안 요청서(RFP)에 맞춰 요구사항별 대응, 일정, 견적을 정리해요.', meta: ['9명', '약 25분'] },
  'build-service-plan':      { ic: 'phone',  line: '아이디어를 화면 단위 기획서로 만들어요. 조사, 작성, 검증을 전문가가 나눠 맡아요.', meta: ['7명', '약 25분'], next: ['build-context', '스펙 만들기', true] },
  'build-service-ideate':    { ic: 'bulb',   line: '이미 쓴 기획서에 더할 아이디어를 받고, 고른 것만 기획서에 반영해요.', meta: ['5명', '약 6분'], next: ['build-context', '스펙 만들기', true] },
  'build-context':           { ic: 'code',   line: '기획서를 데이터, API, 정책, 화면 스펙으로 나눠 개발자에게 넘길 문서로 만들어요.', meta: ['7명', '약 22분'], next: ['build-screen-design', '화면 시안 만들기', true] },
  'build-screen-design':     { ic: 'layout', line: '스펙이나 기획서의 화면을 디자인 시스템으로 그리고, 규칙을 자동으로 검사해요.', meta: ['2명', '화면 3개에 약 5분'], next: ['build-screen-design', '화면 더 그리기', true] },
};

// 화면에 "준비 중"으로 보여 줄 스킬. 스킬 본문을 다시 만들면 SKILLS 로 옮긴다.
const PLANNED = [];

// ── 작은 도구 ─────────────────────────────────────────────
const exists = (p) => { try { fs.accessSync(p); return true; } catch { return false; } };
const isDir = (p) => { try { return fs.statSync(p).isDirectory(); } catch { return false; } };
const isFile = (p) => { try { return fs.statSync(p).isFile(); } catch { return false; } };
const readJson = (p, d) => { try { return JSON.parse(fs.readFileSync(p, 'utf8')); } catch { return d; } };
const writeJson = (p, v) => { fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, JSON.stringify(v, null, 2)); };
// 작업 id: 첫 작업은 프로젝트 폴더 이름 그대로(runmate), 같은 폴더의 추가 작업은 runmate--idea-1 처럼 붙인다.
const validSlug = (s) => typeof s === 'string' && /^[a-z0-9][a-z0-9-]{1,59}$/.test(s);
const validProject = (s) => validSlug(s) && s.length <= 40 && !s.includes('--');
const projOf = (id) => id.split('--')[0];
function inside(base, rel) { // base 밖으로 나가는 경로를 막는다
  const p = path.resolve(base, rel);
  return p === base || p.startsWith(base + path.sep) ? p : null;
}

const projDir = (s) => path.join(WORKSPACE, projOf(s));
const metaDir = (s) => (s.includes('--') ? path.join(projDir(s), '.studio', 'tasks', s) : path.join(projDir(s), '.studio'));
const stateFile = (s) => path.join(metaDir(s), 'state.json');
const logFile = (s) => path.join(metaDir(s), 'log.jsonl');
const errFile = (s) => path.join(metaDir(s), 'stderr.txt');
const rawFile = (s) => path.join(metaDir(s), 'stream.jsonl');

function claudeVersion() {
  if (MOCK) return 'mock';
  const r = spawnSync(CLAUDE_BIN, ['--version'], { encoding: 'utf8' });
  return r.status === 0 ? r.stdout.trim() : null;
}

// ── 상태 ──────────────────────────────────────────────────
const runs = new Map();        // slug → child process (또는 mock 타이머)
const subscribers = new Map(); // slug → Set<res>

function emit(slug, ev) {
  ev.t = Date.now();
  fs.mkdirSync(metaDir(slug), { recursive: true });
  fs.appendFileSync(logFile(slug), JSON.stringify(ev) + '\n');
  for (const res of subscribers.get(slug) || []) res.write(`data: ${JSON.stringify(ev)}\n\n`);
}

function stages(slug) {
  const st = readJson(stateFile(slug), {});
  const sk = SKILLS[st.skill];
  if (!sk) return [];
  const out = path.join(projDir(slug), sk.outDir(projOf(slug), st));
  const p = projOf(slug);
  return sk.stages.map((g) => ({ id: g.id, label: g.label, done: g.files.every((f) => exists(path.join(out, typeof f === 'function' ? f(p) : f))) }));
}

function summary(slug) {
  const st = readJson(stateFile(slug), {});
  return {
    slug, project: projOf(slug), run: st.run || null, title: st.title || slug, skill: st.skill, skillTitle: (SKILLS[st.skill] || {}).title || st.skill,
    created: st.created, updated: st.updated, waiting: st.waiting || null,
    quick: st.waiting ? (((SKILLS[st.skill] || {}).quick || {})[st.waiting] || []) : [],
    waitLabel: st.waiting ? ((SKILLS[st.skill] || {}).waits || {})[st.waiting] || st.waiting : null,
    running: runs.has(slug), stopped: !!st.stopped, cost: st.cost || 0, error: st.error || null, stages: stages(slug),
  };
}

function listProjects() {
  if (!isDir(WORKSPACE)) return [];
  const ids = [];
  for (const n of fs.readdirSync(WORKSPACE)) {
    if (!validProject(n)) continue;
    if (isFile(stateFile(n))) ids.push(n);
    const td = path.join(WORKSPACE, n, '.studio', 'tasks');
    if (isDir(td)) for (const t of fs.readdirSync(td)) if (t.startsWith(n + '--') && validSlug(t) && isFile(stateFile(t))) ids.push(t);
  }
  return ids.map(summary).sort((a, b) => String(b.updated || b.created).localeCompare(String(a.updated || a.created)));
}

// 아이디어 제안처럼 기존 기획서에 붙는 작업이 고를 수 있는 프로젝트: <폴더>/<폴더>-plan/ia.md 가 있는 것.
function listPlans() {
  if (!isDir(WORKSPACE)) return [];
  return fs.readdirSync(WORKSPACE).filter((n) => validProject(n) && isFile(path.join(WORKSPACE, n, `${n}-plan`, 'ia.md')))
    .map((n) => ({ slug: n, title: readJson(stateFile(n), {}).title || n }));
}

function fileList(slug) {
  const base = projDir(slug), out = [];
  (function walk(d) {
    for (const n of fs.readdirSync(d).sort()) {
      if (n === '.studio' || n === '.DS_Store') continue;
      const p = path.join(d, n);
      if (isDir(p)) walk(p);
      else if (out.length < 800) { const s = fs.statSync(p); out.push({ path: path.relative(base, p), size: s.size, mtime: s.mtimeMs }); }
    }
  })(base);
  return out;
}

// ── claude 실행 ───────────────────────────────────────────
function systemAppend(slug, sk) {
  const waits = Object.keys(sk.waits).join(', ');
  return [
    '너는 minuet 스튜디오 안에서 실행된다. 사용자는 브라우저 화면으로 너의 답을 읽고, 답변 칸에 입력해서 대답한다.',
    '규칙:',
    '1. 사용자에게 하는 말은 처음부터 마지막 보고까지 모두 한국어 해요체(~해요, ~예요)로 쓴다. 합니다체를 섞지 않는다. 짧고 분명하게 쓰고, 파일 경로는 그대로 쓴다. 파일로 남기는 문서는 각 스킬의 규칙(서술체)을 따른다.',
    `2. 스킬의 확인 지점에 오면 질문을 본문에 쓰고 턴을 끝낸다. 답변의 마지막 줄에 반드시 [[MINUET-WAIT:지점]]을 쓴다. 지점은 ${waits} 중 하나다.`,
    '3. 모든 일이 끝났으면 마지막 줄에 [[MINUET-WAIT:DONE]]을 쓴다.',
    '4. AskUserQuestion 같은 대화형 도구는 쓸 수 없다. 선택지가 있으면 번호 목록으로 쓴다.',
    '5. 확인 지점을 건너뛰지 않는다. 사용자가 답하기 전에는 다음 단계로 가지 않는다.',
    `6. 현재 폴더(workspace/${projOf(slug)}) 밖에는 파일을 쓰지 않는다.`,
  ].join('\n');
}

function claudeArgs(slug, sk, prompt, resumeId) {
  const args = ['-p', prompt, '--output-format', 'stream-json', '--verbose',
    '--permission-mode', 'acceptEdits',
    '--disallowedTools', 'AskUserQuestion',
    '--allowedTools', 'Bash(mkdir:*)', 'Bash(ls:*)', 'WebSearch', 'WebFetch', // 웹 조사는 읽기만 하므로 허용한다
    ...(sk.extraTools ? sk.extraTools(projOf(slug)) : []),               // 스킬별로 꼭 필요한 명령만 더 허용한다
    '--plugin-dir', path.join(ROOT, sk.plugin),
    '--append-system-prompt', systemAppend(slug, sk)];
  if (MODEL) args.push('--model', MODEL);
  if (resumeId) args.push('--resume', resumeId);
  return args;
}

// claude stream-json 한 줄을 화면용 이벤트로 바꾼다.
function toEvents(slug, msg) {
  const base = projDir(slug);
  const rel = (p) => (p && path.isAbsolute(p) ? path.relative(base, p) : p) || '';
  const out = [];
  if (msg.type === 'system' && msg.subtype === 'init') out.push({ kind: 'init', sessionId: msg.session_id });
  if (msg.type === 'assistant' && msg.message && Array.isArray(msg.message.content)) {
    const sub = !!msg.parent_tool_use_id;
    // parent: 이 기록을 만든 전문가 호출의 id. 여러 전문가가 동시에 일해도 화면이 기록을 전문가별로 묶을 수 있다.
    const parent = msg.parent_tool_use_id || undefined;
    for (const c of msg.message.content) {
      if (c.type === 'text' && c.text.trim()) out.push({ kind: 'text', text: c.text, sub, parent });
      if (c.type === 'tool_use') {
        const i = c.input || {};
        let detail = '';
        if (c.name === 'Write' || c.name === 'Edit' || c.name === 'Read') detail = rel(i.file_path);
        else if (c.name === 'Agent' || c.name === 'Task') detail = `${i.subagent_type || ''} · ${i.description || ''}`;
        else if (c.name === 'Bash') detail = i.command || '';
        else if (c.name === 'Skill') detail = i.skill || '';
        else if (c.name === 'Glob' || c.name === 'Grep') detail = i.pattern || '';
        else if (c.name === 'WebSearch') detail = i.query || '';
        else if (c.name === 'WebFetch') detail = i.url || '';
        const ev = { kind: 'tool', name: c.name, detail: String(detail).slice(0, 200), sub, parent, id: c.id };
        if (c.name === 'Agent' || c.name === 'Task') { ev.agent = String(i.subagent_type || '').replace(/^[a-z-]+:/, ''); ev.desc = i.description || ''; }
        out.push(ev);
      }
    }
  }
  if (msg.type === 'result') {
    const text = msg.result || '';
    const m = text.match(/\[\[MINUET-WAIT:([A-Z0-9]+)\]\]/);
    out.push({ kind: 'result', cost: typeof msg.total_cost_usd === 'number' ? msg.total_cost_usd : 0, isError: !!msg.is_error, wait: m ? m[1] : null });
  }
  return out;
}

function applyEvent(slug, ev) {
  const st = readJson(stateFile(slug), {});
  if (ev.kind === 'init' && ev.sessionId) st.sessionId = ev.sessionId;
  if (ev.kind === 'result') {
    // 한 번의 실행(프로세스)에서 result 줄이 여러 번 올 수 있다(전문가가 끝날 때마다 다시 보고한다).
    // total_cost_usd 는 그 실행 안에서 누적된 값이므로, 실행마다 가장 큰 값만 센다. 이어 실행하면 새로 센다.
    if (ev.cost <= (st.runCost || 0) && !ev.wait) { st.updated = new Date().toISOString(); writeJson(stateFile(slug), st); return; }
    st.runCost = Math.max(st.runCost || 0, ev.cost || 0);
    st.cost = (st.baseCost || 0) + st.runCost;
    st.waiting = ev.wait || (ev.isError ? null : 'FREE');
    st.error = ev.isError ? '실행 중 오류가 났어요. 답변 칸에 "이어서 진행해 줘"라고 보내 보세요.' : null;
  }
  st.updated = new Date().toISOString();
  writeJson(stateFile(slug), st);
  emit(slug, ev);
}

function startRun(slug, prompt, { resume = false, userText = null } = {}) {
  const st = readJson(stateFile(slug), {});
  const sk = SKILLS[st.skill];
  if (!sk) throw new Error('모르는 스킬이에요.');
  if (runs.has(slug)) throw new Error('이미 실행 중이에요.');
  st.waiting = null; st.error = null; st.stopped = false; st.updated = new Date().toISOString();
  st.baseCost = st.cost || 0; st.runCost = 0;
  writeJson(stateFile(slug), st);
  if (userText) emit(slug, { kind: 'user', text: userText });
  emit(slug, { kind: 'status', running: true });
  if (MOCK) return mockRun(slug, sk);

  const child = spawn(CLAUDE_BIN, claudeArgs(slug, sk, prompt, resume ? st.sessionId : null), {
    cwd: projDir(slug), stdio: ['ignore', 'pipe', 'pipe'], env: { ...process.env },
  });
  runs.set(slug, child);
  let buf = '', sawResult = false;
  child.stdout.on('data', (d) => {
    buf += d;
    let i;
    while ((i = buf.indexOf('\n')) >= 0) {
      const line = buf.slice(0, i); buf = buf.slice(i + 1);
      if (!line.trim()) continue;
      fs.appendFileSync(rawFile(slug), line + '\n'); // 문제를 추적할 때 쓰는 원본 출력
      let msg; try { msg = JSON.parse(line); } catch { continue; }
      for (const ev of toEvents(slug, msg)) { if (ev.kind === 'result') sawResult = true; applyEvent(slug, ev); }
    }
  });
  child.stderr.on('data', (d) => fs.appendFileSync(errFile(slug), d));
  child.on('close', (code, signal) => {
    runs.delete(slug);
    if (!sawResult) {
      const st2 = readJson(stateFile(slug), {});
      const tail = exists(errFile(slug)) ? fs.readFileSync(errFile(slug), 'utf8').trim().split('\n').slice(-3).join(' / ') : '';
      st2.error = signal === 'SIGTERM' ? '실행을 멈췄어요.' : `실행이 끝까지 가지 못했어요 (종료 코드 ${code}). ${tail}`.trim();
      st2.waiting = 'FREE';
      writeJson(stateFile(slug), st2);
      emit(slug, { kind: 'error', text: st2.error });
    } else if (signal === 'SIGTERM') emit(slug, { kind: 'error', text: '실행을 멈췄어요.' });
    emit(slug, { kind: 'status', running: false });
  });
}

// 연습 모드: mock/<skill>.json 의 turns[n] 을 차례로 재생한다. Write 도구 호출은 실제로 파일을 만든다.
function mockRun(slug, sk) {
  const st = readJson(stateFile(slug), {});
  const rec = readJson(path.join(STUDIO, 'mock', `${st.skill}.json`), null);
  const turn = rec && rec.turns[st.mockTurn || 0];
  if (!turn) { emit(slug, { kind: 'error', text: '연습 모드 녹화본이 더 없어요.' }); emit(slug, { kind: 'status', running: false }); return; }
  let i = 0;
  const timer = setInterval(() => {
    if (i >= turn.length) {
      clearInterval(timer); runs.delete(slug);
      const s2 = readJson(stateFile(slug), {}); s2.mockTurn = (s2.mockTurn || 0) + 1; writeJson(stateFile(slug), s2);
      emit(slug, { kind: 'status', running: false });
      return;
    }
    const msg = JSON.parse(JSON.stringify(turn[i++]).replace(/<slug>/g, projOf(slug)).replace(/<run>/g, st.run || 'run'));
    if (msg.type === 'assistant') for (const c of msg.message.content) {
      if (c.type === 'tool_use' && c.name === 'Write' && c.input && c.input.file_path) {
        const p = inside(projDir(slug), c.input.file_path);
        if (p) { fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, c.input.content || ''); }
      }
    }
    for (const ev of toEvents(slug, msg)) applyEvent(slug, ev);
  }, 350);
  runs.set(slug, { kill: () => { clearInterval(timer); runs.delete(slug); emit(slug, { kind: 'error', text: '실행을 멈췄어요.' }); emit(slug, { kind: 'status', running: false }); } });
}

// ── HTTP ──────────────────────────────────────────────────
const TYPES = { '.html': 'text/html; charset=utf-8', '.md': 'text/plain; charset=utf-8', '.txt': 'text/plain; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp' };

function send(res, code, obj) { res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }); res.end(JSON.stringify(obj)); }
function sendFile(res, file, extra = {}) {
  if (!file || !isFile(file)) return send(res, 404, { error: '파일이 없어요.' });
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-store', ...extra });
  fs.createReadStream(file).pipe(res);
}
function body(req) {
  return new Promise((ok, no) => {
    let s = '';
    req.on('data', (d) => { s += d; if (s.length > 1e6) { no(new Error('입력이 너무 커요.')); req.destroy(); } });
    req.on('end', () => { try { ok(s ? JSON.parse(s) : {}); } catch { no(new Error('입력 형식이 올바르지 않아요.')); } });
  });
}
// 다른 사이트가 이 서버를 부르지 못하게: Host 는 이 컴퓨터만, POST 는 같은 출처만 받는다.
function trusted(req) {
  const host = (req.headers.host || '').replace(/:\d+$/, '');
  if (!['localhost', '127.0.0.1', '[::1]'].includes(host)) return false;
  if (req.method === 'POST') {
    const origin = req.headers.origin;
    if (origin && !/^http:\/\/(localhost|127\.0\.0\.1|\[::1\]):\d+$/.test(origin)) return false;
    if (!(req.headers['content-type'] || '').startsWith('application/json')) return false;
  }
  return true;
}

async function route(req, res) {
  if (!trusted(req)) return send(res, 403, { error: '허용되지 않은 요청이에요.' });
  const url = new URL(req.url, 'http://x');
  const parts = url.pathname.split('/').filter(Boolean).map(decodeURIComponent);
  const M = req.method;

  if (M === 'GET' && (url.pathname === '/' || url.pathname === '/app.html')) return sendFile(res, path.join(STUDIO, 'app.html'));
  if (M === 'GET' && (url.pathname === '/guide' || url.pathname === '/index.html')) return sendFile(res, path.join(STUDIO, 'index.html'));
  if (M === 'GET' && url.pathname === '/data.js') return sendFile(res, path.join(STUDIO, 'data.js'));
  if (M === 'GET' && parts[0] === 'raw') { // /raw/<slug>/<path...>
    if (!validSlug(parts[1])) return send(res, 404, { error: '없는 프로젝트예요.' });
    const file = inside(projDir(parts[1]), parts.slice(2).join('/'));
    if (!file || file.includes(`${path.sep}.studio`)) return send(res, 404, { error: '파일이 없어요.' });
    // 격리(sandbox)된 문서는 출처가 없어서 'self' 가 맞지 않는다. 이 서버 주소를 직접 적어 CSS·이미지·폰트만 허용하고,
    // 서버 API 호출(connect-src)과 다른 사이트 접속은 막는다.
    const self = `http://${req.headers.host}`;
    const csp = `sandbox allow-scripts; default-src 'none'; style-src ${self} 'unsafe-inline'; img-src ${self} data:; font-src ${self} data:; script-src ${self} 'unsafe-inline'; connect-src 'none'; frame-src ${self}`;
    return sendFile(res, file, { 'Content-Security-Policy': csp });
  }
  if (parts[0] !== 'api') return send(res, 404, { error: '없는 주소예요.' });

  if (M === 'GET' && parts[1] === 'env') {
    return send(res, 200, { claude: claudeVersion(), mock: MOCK, model: MODEL || null, workspace: path.relative(ROOT, WORKSPACE),
      skills: Object.entries(SKILLS).map(([id, s]) => ({ id, title: s.title, summary: s.summary, fields: s.fields, waits: s.waits || {}, ui: SKILL_UI[id] || null, stages: s.stages.map(({ id: i, label }) => ({ id: i, label })) })),
      groups: GROUPS, planned: PLANNED, plans: listPlans() });
  }
  if (M === 'GET' && parts[1] === 'projects' && parts.length === 2) return send(res, 200, { projects: listProjects() });
  if (M === 'POST' && parts[1] === 'projects' && parts.length === 2) {
    const b = await body(req);
    const sk = SKILLS[b.skill];
    if (!sk) return send(res, 400, { error: '아직 실행할 수 없는 스킬이에요.' });
    const f = b.fields || {};
    for (const fd of sk.fields) if (fd.required && !String(f[fd.id] || '').trim()) return send(res, 400, { error: `'${fd.label}' 항목을 입력해 주세요.` });
    let id, st;
    if (sk.newProject) {
      if (!validProject(f.slug)) return send(res, 400, { error: '폴더 이름은 영문 소문자, 숫자, 하이픈으로 2~40자여야 하고, 하이픈 두 개(--)는 쓸 수 없어요.' });
      if (exists(projDir(f.slug))) return send(res, 409, { error: '같은 이름의 프로젝트 폴더가 이미 있어요. 다른 폴더 이름을 써 주세요.' });
      id = f.slug;
      st = { skill: b.skill, title: f.title.trim(), created: new Date().toISOString(), cost: 0 };
    } else {
      if (!listPlans().some((p) => p.slug === f.project)) return send(res, 400, { error: '고른 프로젝트에 서비스 기획서가 없어요.' });
      const bad = sk.validate && sk.validate(f);
      if (bad) return send(res, 400, { error: bad });
      if (sk.prepare) sk.prepare(f);
      const key = sk.taskKey || 'task';
      let n = 1;
      while (isFile(stateFile(`${f.project}--${key}-${n}`))) n++;
      id = `${f.project}--${key}-${n}`;
      const projTitle = readJson(stateFile(f.project), {}).title || f.project;
      st = { skill: b.skill, title: `${projTitle} ${sk.taskLabel || '작업'} ${n}`, created: new Date().toISOString(), cost: 0,
        run: `${new Date().toISOString().slice(0, 10)}-${key}-${n}` };
    }
    fs.mkdirSync(metaDir(id), { recursive: true });
    const prompt = sk.prompt(f, st);
    fs.writeFileSync(path.join(metaDir(id), 'input.md'), prompt);
    writeJson(stateFile(id), st);
    startRun(id, prompt, { userText: `${sk.title}를 시작했어요.` });
    return send(res, 200, summary(id));
  }

  const slug = parts[2];
  if (parts[1] !== 'projects' || !validSlug(slug) || !isFile(stateFile(slug))) return send(res, 404, { error: '없는 프로젝트예요.' });
  const action = parts[3];
  if (M === 'GET' && !action) return send(res, 200, summary(slug));
  if (M === 'GET' && action === 'files') return send(res, 200, { files: fileList(slug) });
  if (M === 'GET' && action === 'events') {
    res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-store', Connection: 'keep-alive' });
    if (exists(logFile(slug))) for (const line of fs.readFileSync(logFile(slug), 'utf8').split('\n')) if (line) res.write(`data: ${line}\n\n`);
    res.write(`data: ${JSON.stringify({ kind: 'replayed', running: runs.has(slug) })}\n\n`);
    if (!subscribers.has(slug)) subscribers.set(slug, new Set());
    subscribers.get(slug).add(res);
    const ping = setInterval(() => res.write(': ping\n\n'), 20000);
    req.on('close', () => { clearInterval(ping); const set = subscribers.get(slug); if (set) set.delete(res); });
    return;
  }
  if (M === 'POST' && action === 'reply') {
    const { text } = await body(req);
    if (!text || !String(text).trim()) return send(res, 400, { error: '답변을 입력해 주세요.' });
    const st = readJson(stateFile(slug), {});
    try {
      if (st.sessionId || MOCK) startRun(slug, String(text), { resume: true, userText: String(text) });
      else startRun(slug, `${fs.readFileSync(path.join(metaDir(slug), 'input.md'), 'utf8')}\n\n(이어서 진행) ${text}`, { userText: String(text) });
    } catch (e) { return send(res, 409, { error: e.message }); }
    return send(res, 200, { ok: true });
  }
  if (M === 'POST' && action === 'stop') {
    const r = runs.get(slug);
    if (r) {
      // 결과 줄이 이미 왔더라도 멈춘 사실을 남겨 화면이 다시 시작 버튼을 보이게 한다.
      const st = readJson(stateFile(slug), {});
      st.stopped = true; st.waiting = 'FREE'; st.error = '실행을 멈췄어요.'; st.updated = new Date().toISOString();
      writeJson(stateFile(slug), st);
      r.kill('SIGTERM');
    }
    return send(res, 200, { stopped: !!r });
  }
  if (M === 'POST' && action === 'rename') {
    const title = String((await body(req)).title || '').trim();
    if (!title) return send(res, 400, { error: '이름을 입력해 주세요.' });
    if (title.length > 60) return send(res, 400, { error: '이름은 60자까지 쓸 수 있어요.' });
    const st = readJson(stateFile(slug), {});
    st.title = title; writeJson(stateFile(slug), st);
    return send(res, 200, summary(slug));
  }
  if (M === 'POST' && action === 'restart') {
    const st = readJson(stateFile(slug), {});
    const again = '사용자가 실행을 멈췄다가 다시 시작했어요. 이미 만든 파일은 그대로 두고, 멈춘 지점부터 이어서 진행해 주세요.';
    try {
      if (st.sessionId || MOCK) startRun(slug, again, { resume: true, userText: '다시 시작했어요.' });
      else startRun(slug, fs.readFileSync(path.join(metaDir(slug), 'input.md'), 'utf8'), { userText: '처음부터 다시 시작했어요.' });
    } catch (e) { return send(res, 409, { error: e.message }); }
    return send(res, 200, { ok: true });
  }
  if (M === 'POST' && action === 'delete') {
    if (runs.has(slug)) return send(res, 409, { error: '실행 중인 작업은 지울 수 없어요. 먼저 멈춰 주세요.' });
    // 바로 지우지 않고 결과물 폴더 안의 .trash 로 옮긴다. 잘못 지웠으면 그 폴더에서 되살릴 수 있다.
    // 프로젝트(기획서)를 지우면 그 폴더에 쌓인 작업과 결과물이 함께 옮겨지고, 이어 붙인 작업은 기록만 옮겨진다.
    const isTask = slug.includes('--');
    if (!isTask) for (const r of runs.keys()) if (projOf(r) === slug) return send(res, 409, { error: '이 프로젝트에서 실행 중인 작업이 있어요. 먼저 멈춰 주세요.' });
    const from = isTask ? metaDir(slug) : projDir(slug);
    const trash = path.join(WORKSPACE, '.trash');
    fs.mkdirSync(trash, { recursive: true });
    const to = path.join(trash, `${slug}-${new Date().toISOString().replace(/[:.]/g, '-')}`);
    fs.renameSync(from, to);
    for (const r of subscribers.get(slug) || []) r.end();
    subscribers.delete(slug);
    return send(res, 200, { ok: true, trash: path.relative(ROOT, to) });
  }
  return send(res, 404, { error: '없는 주소예요.' });
}

const server = http.createServer((req, res) => { route(req, res).catch((e) => send(res, 500, { error: e.message })); });
function listen() {
  server.once('error', (e) => { if (e.code === 'EADDRINUSE' && PORT < 4900) { PORT++; listen(); } else throw e; });
  server.listen(PORT, '127.0.0.1', () => {
    const url = `http://localhost:${PORT}/`;
    console.log(`\n  minuet 스튜디오: ${url}${MOCK ? '  (연습 모드: 토큰을 쓰지 않아요)' : ''}`);
    console.log(`  결과물 폴더: ${WORKSPACE}\n  끝내려면 Ctrl+C`);
    if (process.env.MINUET_STUDIO_NO_OPEN !== '1' && process.platform === 'darwin') spawn('open', [url], { stdio: 'ignore', detached: true }).unref();
  });
}
fs.mkdirSync(WORKSPACE, { recursive: true });
listen();
// 서버를 끄면 실행 중인 claude 도 함께 멈춘다. 멈춘 작업으로 기록해 두어 다시 켠 뒤 다시 시작할 수 있게 한다.
for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, () => {
  for (const [slug, r] of runs) {
    try { const st = readJson(stateFile(slug), {}); st.stopped = true; st.waiting = 'FREE'; st.error = '서버가 꺼지면서 실행을 멈췄어요.'; writeJson(stateFile(slug), st); } catch {}
    try { r.kill('SIGTERM'); } catch {}
  }
  process.exit(0);
});

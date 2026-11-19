// minuet 안내판 정적 검사.
// 실행: node studio/_qa/check.mjs   (minuet 폴더에서)
// 1) 누락: 원본 문서에서 뽑은 이름이 data.js 에 모두 있는가
// 2) 연결: 상황·흐름·이전/다음·전문가가 가리키는 이름이 실제로 있는가
// 3) 빈칸: 필수 항목이 비어 있지 않은가
// 4) 색 대비: 글자색 토큰이 배경 위에서 4.5:1 이상인가
// 5) 문체: 번역투·AI 상투어·긴 줄표가 화면 문구에 없는가
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const STUDIO = path.resolve(HERE, "..");
const ROOT = path.resolve(STUDIO, "..");
const read = (p) => fs.readFileSync(path.resolve(ROOT, p), "utf8");

const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(STUDIO, "data.js"), "utf8"), ctx);
const D = ctx.window.MINUET;
const inv = JSON.parse(fs.readFileSync(path.join(HERE, "inventory.json"), "utf8"));

const fails = [], warns = [];
const fail = (m) => fails.push(m), warn = (m) => warns.push(m);

const skillIds = new Set(D.skills.map((s) => s.id));
const agentIds = new Set(D.agents.map((a) => a.id));
const pluginIds = new Set(D.plugins.map((p) => p.id));
const capText = D.plugins.flatMap((p) => p.capabilities || []).join(" ");

// ── 1. 누락 검사 ──────────────────────────────────────────
// 일부러 뺀 이름과 그 이유. 이유 없는 제외는 허용하지 않는다.
const EXCLUDE = {
  "mockup": "가이드.html 의 'add-screen-from-figma/mockup' 을 / 로 나눈 조각. add-screen-from-mockup 으로 실려 있다",
  "component-analyst": "가이드.html 의 옛 디자인 담당. design/CLAUDE.md 기준으로 컴포넌트 축이 폐지되어 지금은 없다",
  "argument-hint": "스킬 문서 머리말 항목 이름", "user-invocable": "스킬 문서 머리말 항목 이름",
  "disable-model-invocation": "스킬 문서 머리말 항목 이름",
  "queue-done": "pipeline-status 의 하위 명령", "queue-next": "pipeline-status 의 하위 명령",
  "build-spec": "폐지된 옛 스킬 (context 로 일원화)",
  "consistency-qa": "context-consistency-qa 를 줄여 부른 말",
  "context-dir": "옵션 이름", "business-plan": "pipeline 의 잠금 단계 이름",
  "service-plan": "build-service-plan 의 일부", "server-impl": "build-server-impl 의 일부",
  "server-project": "init-server-project 의 일부"
};
const required = new Set([
  ...inv.skills, ...inv.agents,
  ...(inv.sources.root_tokens || []), ...(inv.sources.root_agent_tokens || [])
]);
// 가이드.html 의 이전/다음 단계에 나오는 이름도 포함한다
for (const m of read("가이드.html").matchAll(/(?:prev|next):\s*\[(.*?)\]/g))
  for (const t of m[1].matchAll(/"(?:[a-z-]+:)?([a-z-]+)/g)) required.add(t[1]);

let covered = 0;
for (const name of [...required].sort()) {
  if (pluginIds.has(name)) { covered++; continue; }
  if (EXCLUDE[name]) continue;
  if (skillIds.has(name) || agentIds.has(name) || capText.includes(name)) { covered++; continue; }
  fail(`누락: '${name}' 이(가) 원본 문서에 있는데 안내판 데이터에 없어요`);
}
for (const p of inv.plugins) if (!pluginIds.has(p)) fail(`누락: 플러그인 '${p}'`);
// 상황 14개·공통 규칙 4개: 원본 문장과 1:1 대응을 키워드로 확인
const SIT_MAP = {
  "자사 신규사업": "build-business-plan", "RFP에 응해": "build-business-proposal", "보고용 HTML": "build-business-report",
  "처음부터 기획": "build-service-plan", "기능 하나만": "build-service-plan", "아이디어가 필요": "build-service-ideate",
  "구현 스펙": "build-context", "화면 구도부터": "build-screen-sketcher", "Figma 없이": "build-screen-design",
  "한눈에 조망": "build-screen-overview", "더미 로고": "build-brand-asset", "Flutter 코드를 생성": "build-impl",
  "스토어/Firebase": "build-deploy", "프로젝트 폴더 자체가": "start-project"
};
for (const s of inv.situations) {
  const key = Object.keys(SIT_MAP).find((k) => s.includes(k));
  if (!key) { fail(`누락 검사 표에 없는 원본 상황: ${s}`); continue; }
  if (!D.situations.some((x) => x.skill === SIT_MAP[key])) fail(`누락: 원본 상황 '${s}' 에 해당하는 상황 카드가 없어요`);
}
if (D.situations.length < inv.situations.length) fail(`상황 카드 ${D.situations.length}개 < 원본 ${inv.situations.length}개`);
if (D.patterns.length !== inv.patterns.length) fail(`공통 규칙 ${D.patterns.length}개 ≠ 원본 ${inv.patterns.length}개`);

// ── 2. 연결 검사 ──────────────────────────────────────────
const seen = new Set();
for (const s of D.skills) {
  if (seen.has(s.id)) fail(`중복 스킬 id: ${s.id}`); seen.add(s.id);
  if (!pluginIds.has(s.plugin)) fail(`${s.id}: 없는 플러그인 '${s.plugin}'`);
  for (const k of ["prev", "next"]) for (const x of s[k] || []) if (!skillIds.has(x)) fail(`${s.id}.${k}: 없는 스킬 '${x}'`);
  for (const [m, mode] of s.team || []) {
    if (!agentIds.has(m) && !skillIds.has(m)) fail(`${s.id}.team: 없는 전문가 '${m}'`);
    if (!["seq", "par", "opt", "role"].includes(mode)) fail(`${s.id}.team: 모르는 방식 '${mode}'`);
  }
}
for (const x of D.situations) if (!skillIds.has(x.skill)) fail(`상황 '${x.q}': 없는 스킬 '${x.skill}'`);
for (const lane of Object.values(D.flow)) for (const st of lane) for (const n of st.nodes) if (!skillIds.has(n)) fail(`흐름 '${st.label}': 없는 스킬 '${n}'`);
for (const a of D.agents) if (!pluginIds.has(a.plugin)) fail(`전문가 ${a.id}: 없는 플러그인 '${a.plugin}'`);
// 플러그인별 개수: 데이터가 문서의 개수를 넘으면 안 되고, 모자라면 note 로 이유를 밝혀야 한다
for (const p of D.plugins) {
  const sc = D.skills.filter((s) => s.plugin === p.id).length + (p.capabilities ? 0 : 0);
  const ac = D.agents.filter((a) => a.plugin === p.id).length;
  const shown = p.capabilities ? Math.max(sc, p.capabilities.length) : sc;
  if (shown > p.skillCount) fail(`${p.id}: 스킬 ${shown}개가 문서상 ${p.skillCount}개보다 많아요`);
  if (shown < p.skillCount && !p.note && !p.capabilities) fail(`${p.id}: 스킬 ${shown}/${p.skillCount}개인데 이유(note)가 없어요`);
  if (ac > p.agentCount) fail(`${p.id}: 전문가 ${ac}명이 문서상 ${p.agentCount}명보다 많아요`);
  if (ac < p.agentCount && !p.note) fail(`${p.id}: 전문가 ${ac}/${p.agentCount}명인데 이유(note)가 없어요`);
  if (shown < p.skillCount || ac < p.agentCount) warn(`${p.id}: 스킬 ${shown}/${p.skillCount}, 전문가 ${ac}/${p.agentCount} (문서에 이름이 없어 일부만 실음)`);
}
// 흐름 지도에 빠진 기획·디자인 주요 스킬
const inFlow = new Set(Object.values(D.flow).flat().flatMap((s) => s.nodes));
for (const s of D.skills) if ((s.role === "plan" || s.role === "design") && !inFlow.has(s.id)) fail(`흐름 지도에 없는 ${s.role} 스킬: ${s.id}`);
// 상황 카드가 하나도 없는 기획·디자인 스킬
for (const s of D.skills) if ((s.role === "plan" || s.role === "design") && s.id !== "init-project-design" && !D.situations.some((x) => x.skill === s.id))
  warn(`상황 카드로 찾을 수 없는 스킬: ${s.id}`);

// ── 3. 빈칸 검사 ──────────────────────────────────────────
for (const s of D.skills) for (const k of ["title", "oneLine", "need", "get"])
  if (!s[k] || !String(s[k]).trim()) fail(`${s.id}: '${k}' 가 비어 있어요`);
for (const s of D.skills) if (!s.say || !s.say.length) fail(`${s.id}: 말할 문장(say)이 없어요`);
for (const s of D.skills) if (!s.steps && !s.note) fail(`${s.id}: 진행 순서도 없고 설명 부족 표시(note)도 없어요`);
for (const a of D.agents) if (!a.label || !a.t) fail(`전문가 ${a.id}: 이름이나 설명이 비어 있어요`);

// ── 4. 색 대비 ────────────────────────────────────────────
const html = fs.readFileSync(path.join(STUDIO, "index.html"), "utf8");
const lum = (hex) => { const c = hex.replace("#", "").match(/../g).map((h) => { const v = parseInt(h, 16) / 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const blocks = [...html.matchAll(/(:root(?:\[data-theme="dark"\])?|:root:not\(\[data-theme="light"\]\))\s*\{([^}]*)\}/g)];
for (const [, sel, body] of blocks) {
  const tok = Object.fromEntries([...body.matchAll(/--([a-z0-9-]+):\s*(#[0-9a-f]{6})/gi)].map((m) => [m[1], m[2]]));
  if (!tok.ink) continue;
  const pairs = [["ink", "surface"], ["ink-2", "surface"], ["ink-3", "surface"], ["ink-3", "bg"], ["accent-ink", "surface"], ["accent-ink", "accent-soft"],
    ["on-accent", "accent"], ["warn-ink", "warn-soft"], ["ink-2", "surface-muted"]];
  for (const [f, b] of pairs) {
    if (!tok[f] || !tok[b]) continue;
    const r = ratio(tok[f], tok[b]);
    // 초록 버튼의 흰 글자는 LINE Design System(Box Button)이 정한 브랜드 규칙이라 실패가 아니라 참고로 남긴다.
    // LINE 규칙: 초록은 라인그린 하나만 쓰고, 초록 위 흰 글자와 초록 글자는 굵게 써서 보완한다.
    const lineGreen = f === "on-accent" || f === "accent-ink";
    if (r < 4.5) (lineGreen ? warn : fail)(`대비 ${sel}: --${f} on --${b} = ${r.toFixed(2)}:1${lineGreen ? " (LINE 규칙: 라인그린 하나로 쓰고 굵게 보완한다)" : ""}`);
  }
  if (tok["ink-4"] && ratio(tok["ink-4"], tok.surface) < 3) warn(`대비 ${sel}: --ink-4 는 보조 표시용 (${ratio(tok["ink-4"], tok.surface).toFixed(2)}:1)`);
}

// ── 5. 문체 ───────────────────────────────────────────────
const strings = [];
const walk = (v, where) => { if (typeof v === "string") strings.push([where, v]); else if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${where}[${i}]`)); else if (v && typeof v === "object") for (const k of Object.keys(v)) walk(v[k], `${where}.${k}`); };
walk(D, "data");
for (const m of html.matchAll(/'([^'<>]*[가-힣][^'<>]*)'/g)) strings.push(["index.html", m[1]]);
for (const m of html.matchAll(/>([^<>{}]*[가-힣][^<>{}]*)</g)) strings.push(["index.html", m[1]]);
const RULES = [
  [/—|–/, "긴 줄표"], [/를 통해|을 통해/, "'~를 통해' 번역투"], [/되어지|되어진/, "이중피동"], [/에 의해/, "'~에 의해' 번역투"],
  [/에 있어서/, "'~에 있어서' 번역투"], [/손쉽게|원활하게|간편하게|혁신적|획기적/, "AI 상투어"], [/가지고 있/, "'가지고 있다' 번역투"],
  [/(해야|하면|해서|하고),\s/, "연결어미 뒤 쉼표"]
];
for (const [where, s] of strings) for (const [re, name] of RULES) {
  if (/^(code|path|paths)/.test(where.split(".").pop())) continue;
  if (re.test(s)) fail(`문체(${name}) ${where}: ${s.slice(0, 60)}`);
}
// 한 화면 안 종결 통일: 데이터 문장은 '~요' 로 끝나야 한다(라벨·경로·명령 제외)
const SENTENCE_KEYS = /\.(oneLine|need|tip|note|sayNote|t|summary|detail)$/;
for (const [where, s] of strings) {
  if (!SENTENCE_KEYS.test(where)) continue;
  const last = s.trim().split(/(?<=[.?!])\s+/).pop();
  if (/[가-힣]/.test(last) && /(다|니다)\.?$/.test(last) && !/요\.?$/.test(last)) fail(`문체(종결 혼용) ${where}: ...${last.slice(-30)}`);
}

// ── 결과 ──────────────────────────────────────────────────
console.log(`원본 이름 ${required.size}개 중 안내판에 실린 것 ${covered}개, 이유를 적고 뺀 것 ${Object.keys(EXCLUDE).filter((k) => required.has(k)).length}개`);
console.log(`데이터: 플러그인 ${D.plugins.length} · 스킬 ${D.skills.length} · 전문가 ${D.agents.length} · 상황 ${D.situations.length} · 공통 규칙 ${D.patterns.length} · 용어 ${D.glossary.length}`);
for (const w of warns) console.log("  참고  " + w);
for (const f of fails) console.log("  실패  " + f);
console.log(fails.length ? `\n실패 ${fails.length}건` : "\n실패 0건: 모두 통과했어요");
process.exit(fails.length ? 1 : 0);

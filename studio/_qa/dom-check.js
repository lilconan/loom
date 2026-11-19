// 브라우저 화면 검사. 안내판(index.html)을 브라우저로 연 뒤, 개발자 도구 콘솔에 이 파일 내용을 붙여 넣고 실행한다.
// 모든 페이지를 돌면서 data.js 의 항목이 화면에 실제로 보이는지, 깨진 링크·빈 화면·가로 넘침이 없는지 확인한다.
(() => {
  const D = window.MINUET, P = [];
  const go = (r) => { history.replaceState(null, "", r); window.dispatchEvent(new HashChangeEvent("hashchange")); };
  const T = () => document.getElementById("view").innerText;
  const title = (id) => D.skills.find((x) => x.id === id).title;
  let n = 0;
  for (const r of window.__MINUET_ROUTES()) {
    go(r); n++;
    const t = T();
    if (!document.querySelector("#view h1")) P.push(r + ": 제목(h1)이 없어요");
    if (/undefined|null|NaN|\[object/.test(t)) P.push(r + ": 빈 값이 그대로 보여요");
    if (t.includes("페이지를 찾지 못했어요")) P.push(r + ": 없는 페이지예요");
    if (document.documentElement.scrollWidth > innerWidth + 1) P.push(r + ": 화면이 가로로 넘쳐요");
    if (r.startsWith("#/skill/")) {
      const s = D.skills.find((x) => "#/skill/" + x.id === r);
      [s.title, s.oneLine, s.need, s.get, s.tip, s.note, s.sayNote, ...s.say, ...(s.steps || []).map((x) => x.t),
        ...(s.team || []).map((x) => x[0]), ...(s.paths || []), ...(s.modes || []).flatMap((m) => [m.name, m.t]),
        ...(s.prev || []).concat(s.next || []).map(title)].filter(Boolean)
        .forEach((x) => { if (!t.includes(x)) P.push(r + ": 안 보이는 항목 - " + x.slice(0, 40)); });
    }
  }
  go("#/agents"); D.agents.forEach((a) => { if (!T().includes(a.t)) P.push("전문가 안 보임: " + a.id); });
  go("#/glossary"); D.glossary.forEach((g) => { if (!T().includes(g.t)) P.push("용어 안 보임: " + g.term); });
  go("#/flow"); Object.values(D.flow).flat().forEach((st) => st.nodes.forEach((x) => { if (!T().includes(x)) P.push("흐름에 안 보임: " + x); }));
  D.patterns.forEach((p) => { if (!T().includes(p.t)) P.push("공통 규칙 안 보임: " + p.title); });
  go("#/start"); [...D.install, ...D.workspace, ...D.update].forEach((x) => { if (!T().includes(x.t)) P.push("시작하기에 안 보임: " + x.t.slice(0, 30)); });
  D.plugins.forEach((p) => { go("#/plugin/" + p.id); [p.summary, p.detail, p.note, ...(p.capabilities || [])].filter(Boolean)
    .forEach((x) => { if (!T().includes(x)) P.push("플러그인 " + p.id + " 안 보임: " + x.slice(0, 30)); }); });
  go("#/"); let sit = 0;
  document.querySelectorAll("#roleChips button").forEach((b) => { b.click(); sit += document.querySelectorAll("#sitGrid [data-sit]").length; });
  if (sit !== D.situations.length) P.push(`상황 카드 ${sit}/${D.situations.length}개만 보여요`);
  go("#/");
  console.log(`페이지 ${n}개 확인. ` + (P.length ? `문제 ${P.length}건` : "문제 0건"));
  P.forEach((x) => console.log("  " + x));
  return P.length;
})();

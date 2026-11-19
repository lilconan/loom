# -*- coding: utf-8 -*-
"""seed 화면 검사기. 의존성 없음(표준 라이브러리만).
사용: python3 <design>/_tools/seed_check.py <design 폴더> [--gallery]
  - screen/**/*.html 을 검사해 문제를 출력한다. 실패가 있으면 종료 코드 1.
  - --gallery 를 주면 screen/<target>/_review/index.html (전체 화면 모아 보기)도 만든다."""
import html, json, pathlib, re, sys

root = pathlib.Path(sys.argv[1]).resolve()
want_gallery = "--gallery" in sys.argv
css_text = (root / "seed/css/all.css").read_text(encoding="utf-8")
ext_path = root / "seed-ext/css/ext.css"
ext_text = ext_path.read_text(encoding="utf-8") if ext_path.exists() else ""
known = set(re.findall(r"\.(seed-[a-zA-Z0-9_-]+)", css_text)) | set(re.findall(r"\.(seed-x-[a-zA-Z0-9_-]+)", ext_text))

HINT = {
  "seed-unknown": "catalog.md 에 있는 클래스로 바꾼다. 지어낸 클래스는 스타일이 통째로 빠진다.",
  "combo-orphan": "조합 클래스를 걸었으면 같은 요소에 단독 축 클래스도 건다. 예: --size_large 와 --size_large-layout_withText 를 둘 다.",
  "missing-link": "<head> 에 ../../../seed/css/all.css, ../../../seed-ext/css/ext.css, ../../../brand.css 를 링크한다.",
  "screen-title": "화면 제목 <h1> 을 정확히 하나 둔다.",
  "emphasis-budget": "brandSolid·criticalSolid 버튼은 화면당 하나만 쓴다.",
  "remote-url": "외부 주소를 불러오지 않는다. 아이콘은 ../../../icon/ 의 파일을 쓴다.",
  "raw-color": "16진수 색 대신 var(--seed-color-…) 토큰을 쓴다.",
}
FAIL = {"seed-unknown", "combo-orphan", "missing-link", "screen-title", "remote-url"}

screens = sorted(p for p in (root / "screen").rglob("*.html") if "_review" not in p.parts)
problems = []
for p in screens:
    t = p.read_text(encoding="utf-8")
    rel = p.relative_to(root).as_posix()
    for need in ("seed/css/all.css", "seed-ext/css/ext.css", "brand.css"):
        if need not in t: problems.append((rel, "missing-link", need))
    for m in re.finditer(r'class="([^"]*)"', t):
        cls = m.group(1).split()
        for c in cls:
            if c.startswith("seed-") and c not in known: problems.append((rel, "seed-unknown", c))
        for c in cls:
            mm = re.match(r"(seed-[a-z0-9-]+(?:__[a-zA-Z0-9]+)?)--([a-zA-Z0-9]+)_([^-]+)-[a-zA-Z0-9]+_", c)
            if mm:
                single = f"{mm.group(1)}--{mm.group(2)}_{mm.group(3)}"
                if single in known and single not in cls: problems.append((rel, "combo-orphan", f"{c} 에 {single} 없음"))
    h1n = len(re.findall(r"<h1[\s>]", t))
    if h1n != 1: problems.append((rel, "screen-title", "h1 %d개" % h1n))
    em = len(re.findall(r"--variant_(brandSolid|criticalSolid)\b", t))
    if em > 1: problems.append((rel, "emphasis-budget", f"{em}개"))
    if re.search(r'(src|href)="https?://', t): problems.append((rel, "remote-url", "외부 주소"))
    body_styles = " ".join(re.findall(r'style="([^"]*)"', t))
    if re.search(r"#[0-9a-fA-F]{3,6}\b", body_styles): problems.append((rel, "raw-color", "style 속성"))

fails = [x for x in problems if x[1] in FAIL]
print(f"seed 검사: 화면 {len(screens)}개 · 실패 {len(fails)}건 · 참고 {len(problems) - len(fails)}건")
for rel, code, info in problems:
    print(f"  {'실패' if code in FAIL else '참고'} [{code}] {rel}: {info}  → {HINT[code]}")

if want_gallery:
    by_target = {}
    for p in screens:
        parts = p.relative_to(root / "screen").parts
        if len(parts) < 3 or ".state-" in p.name: continue
        by_target.setdefault(parts[0], {}).setdefault(parts[1], []).append(p)
    for target, flows in by_target.items():
        out = root / "screen" / target / "_review" / "index.html"
        out.parent.mkdir(parents=True, exist_ok=True)
        rows = []
        for flow, files in sorted(flows.items()):
            cards = "".join(
                f'<figure><iframe src="../{flow}/{f.name}" title="{html.escape(f.stem)}" loading="lazy"></iframe>'
                f'<figcaption><a href="../{flow}/{f.name}" target="_blank">{html.escape(f.stem)}</a></figcaption></figure>'
                for f in sorted(files))
            rows.append(f'<section><h2>{html.escape(flow)} <small>{len(files)}개</small></h2><div class="row">{cards}</div></section>')
        out.write_text(f"""<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{html.escape(target)} 화면 모아 보기</title>
<style>body{{margin:0;padding:32px;background:#f5f5f5;font:14px/1.5 -apple-system,"Apple SD Gothic Neo",sans-serif;color:#111}}
h1{{font-size:24px;margin:0 0 24px}}h2{{font-size:17px;margin:32px 0 12px}}h2 small{{color:#616161;font-weight:400}}
.row{{display:flex;gap:24px;overflow-x:auto;padding-bottom:12px}}figure{{margin:0;flex:0 0 auto}}
iframe{{width:390px;height:844px;border:0;border-radius:24px;background:#fff;box-shadow:0 0 0 1px #dfdfdf;transform:scale(.6);transform-origin:0 0;margin:0 -156px -337px 0}}
figcaption{{margin-top:8px;font-size:13px}}a{{color:#037c34}}</style></head>
<body><h1>{html.escape(target)} 화면 모아 보기 · {sum(len(v) for v in flows.values())}개</h1>{''.join(rows)}</body></html>""", encoding="utf-8")
        print("모아 보기:", out.relative_to(root).as_posix())

sys.exit(1 if fails else 0)

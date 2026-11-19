# -*- coding: utf-8 -*-
"""seed/css/all.css 에서 컴포넌트 클래스 목록(catalog.md)을 만든다.
화면 디자인 담당은 이 목록에 있는 클래스만 쓴다. 목록은 CSS에서 기계적으로 뽑으므로, 여기 있는 클래스는 실제로 스타일이 있다.
실행: python3 design/design-resources/seed/_build_catalog.py"""
import re, pathlib
from collections import defaultdict, OrderedDict

HERE = pathlib.Path(__file__).parent
css = (HERE / "css" / "all.css").read_text(encoding="utf-8")
version = (HERE / "VERSION").read_text(encoding="utf-8").strip() if (HERE / "VERSION").exists() else "?"

classes = sorted(set(re.findall(r"\.(seed-[a-zA-Z0-9_-]+)", css)))
comp = OrderedDict()
for c in classes:
    m = re.match(r"seed-([a-z0-9]+(?:-[a-z0-9]+)*)(?:__([a-zA-Z0-9]+))?(?:--(.+))?$", c)
    if not m: continue
    name, slot, mod = m.group(1), m.group(2) or "", m.group(3)
    d = comp.setdefault(name, OrderedDict())
    e = d.setdefault(slot, {"single": defaultdict(list), "combo": []})
    if mod:
        if "-" in mod and re.search(r"_[^-]+-[a-zA-Z]+_", mod):
            e["combo"].append(mod)
        else:
            axis, _, val = mod.partition("_")
            e["single"][axis].append(val)

def root_class(name, slots):
    if "" in slots: return f"seed-{name}"
    if "root" in slots: return f"seed-{name}__root"
    return None

lines = [f"# seed 컴포넌트 목록 (seed-design/css {version})", "",
"이 목록은 `seed/css/all.css`에서 기계적으로 뽑았다. **여기 없는 `seed-` 클래스는 존재하지 않는다.** 지어내면 스타일이 빠진 채 조용히 깨진다.", "",
"## 쓰는 법", "",
"- 클래스는 `seed-<컴포넌트>__<슬롯>--<축>_<값>` 모양이다. 슬롯이 없는 컴포넌트는 루트가 `seed-<컴포넌트>`, 슬롯이 있으면 루트가 `seed-<컴포넌트>__root`다.",
"- **단독 축과 조합을 둘 다 건다.** 조합(`--size_large-layout_withText`)은 단독(`--size_large`)을 대신하지 않는다. 하나만 걸면 높이·테두리·글자 크기가 빠진다.",
"  예: `<button class=\"seed-action-button seed-action-button--variant_brandSolid seed-action-button--size_large seed-action-button--size_large-layout_withText\">시작하기</button>`",
"- 슬롯에 모디파이어를 걸 때는 같은 요소에 베이스 슬롯 클래스도 함께 건다.",
"- 강조 버튼(`brandSolid`, `criticalSolid`)은 화면당 하나만 쓴다.",
"- 레이아웃과 여백은 토큰으로 쓴다: 간격 `var(--seed-dimension-x1)`(4px)~`x16`, 화면 좌우 여백 `var(--seed-dimension-spacing-x-global-gutter)`, 모서리 `var(--seed-radius-r1)`~`r6`·`var(--seed-radius-full)`.",
"- 색은 의미 토큰만 쓴다: 배경 `--seed-color-bg-layer-default`·`-basement`·`-floating`, `--seed-color-bg-neutral-weak`, `--seed-color-bg-brand-solid`, 글자 `--seed-color-fg-neutral`·`-muted`·`-subtle`·`--seed-color-fg-brand`, 선 `--seed-color-stroke-neutral-muted`·`-weak`. 16진수 색을 직접 쓰지 않는다.",
"- 글자는 `seed-text` 컴포넌트(`--textStyle_t5Bold` 등)나 `var(--seed-font-size-t1)`~`t14`, `var(--seed-font-weight-bold)`로 쓴다. 화면 제목은 `textStyle_screenTitle`.",
"", f"## 컴포넌트 {len(comp)}종", ""]
for name, slots in comp.items():
    rc = root_class(name, slots)
    lines.append(f"### {name}")
    if rc: lines.append(f"- 루트: `{rc}`")
    for slot, e in slots.items():
        label = "루트" if slot in ("", "root") else f"슬롯 `__{slot}`"
        parts = []
        for axis, vals in e["single"].items():
            parts.append(f"{axis} = " + " | ".join(sorted(set(vals))))
        if parts: lines.append(f"- {label} 축: " + "; ".join(parts))
        if e["combo"]:
            combos = sorted(set(e["combo"]))
            shown = combos[:12]
            lines.append(f"- {label} 조합({len(combos)}): " + ", ".join(f"`{x}`" for x in shown) + (" …" if len(combos) > 12 else ""))
    slot_names = [s for s in slots if s not in ("", "root")]
    if slot_names: lines.append("- 슬롯: " + ", ".join(f"`__{s}`" for s in slot_names))
    lines.append("")
(HERE / "catalog.md").write_text("\n".join(lines), encoding="utf-8")
print("catalog.md:", len(comp), "종,", len(classes), "클래스,", len("\n".join(lines)) // 1024, "KB")

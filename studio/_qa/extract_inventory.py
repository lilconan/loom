"""원본 문서에서 스킬·에이전트·플러그인 이름을 자동으로 뽑아 inventory.json 으로 저장한다.
사람이 손으로 고른 목록이 아니라 문서에서 기계적으로 추출한 목록이 누락 검사의 기준이 된다."""
import json, re, sys
from pathlib import Path

ROOT = Path(sys.argv[1]).resolve()          # minuet 저장소 루트
OUT = Path(sys.argv[2]).resolve()

def read(p): return (ROOT / p).read_text(encoding="utf-8")

inv = {"plugins": [], "skills": set(), "agents": set(), "situations": [], "patterns": [], "sources": {}}

# 1) 플러그인: marketplace.json
mp = json.loads(read(".claude-plugin/marketplace.json"))
inv["plugins"] = [p["name"] for p in mp["plugins"]]

# 2) 가이드.html 의 스킬 카드 데이터
g = read("가이드.html")
for m in re.finditer(r'name:\s*"([a-z-]+):([a-z-]+)"', g):
    inv["skills"].add(m.group(2))
for m in re.finditer(r'workers:\s*\[(.*?)\]\s*,\s*\n', g, re.S):
    for w in re.findall(r'\["([a-z/-]+)"', m.group(1)):
        for part in w.split("/"):
            inv["agents"].add(part if part.startswith(("add-screen", "flutter", "business", "service", "context", "deploy", "screen", "resource", "asset", "design", "brand", "component")) else part)
ref = re.search(r'const REF_ROWS = \[(.*?)\];', g, re.S).group(1)
inv["situations"] = re.findall(r'\["([^"]+)",', ref)
pat = re.search(r'const PATTERNS = \[(.*?)\];', g, re.S).group(1)
inv["patterns"] = re.findall(r'\["([^"]+)",', pat)

# 3) 카테고리 CLAUDE.md 의 스킬·에이전트 표 (첫 칸의 이름)
def table_names(text, header_word):
    names, on = [], False
    for line in text.splitlines():
        if line.startswith("|") and header_word in line.split("|")[1]:
            on = True; continue
        if on:
            if not line.startswith("|"): on = False; continue
            cell = line.split("|")[1].strip()
            if set(cell) <= set("-: "): continue
            names.append(cell.strip("` "))
    return names
for f in ["design/CLAUDE.md", "context/CLAUDE.md"]:
    t = read(f)
    inv["skills"].update(table_names(t, "스킬"))
    inv["agents"].update(table_names(t, "에이전트"))

# 4) 루트 저장소 도구 스킬: 실제 폴더
for d in (ROOT / ".claude/skills").iterdir():
    if d.is_dir(): inv["skills"].add(d.name)

# 5) 루트 CLAUDE.md·marketplace 설명에 등장하는 스킬/에이전트 식별자(백틱 안 kebab, 콜론 접두 포함)
text = read("CLAUDE.md") + json.dumps(mp, ensure_ascii=False)
for tok in re.findall(r'`([a-z]+(?:-[a-z]+)*:)?([a-z]+(?:-[a-z]+)+)`', text):
    inv["sources"].setdefault("root_tokens", []).append(tok[1])
for tok in re.findall(r'\b((?:server|deploy|flutter|business|service|context)-[a-z-]+(?:-composer|-qa|-writer|-curator|-analyst|-android|-ios)?)\b', text):
    inv["sources"].setdefault("root_agent_tokens", []).append(tok)

# 6) Git 기록(인덱스)의 파일 목록: 본문 파일이 없어도 이름은 남아 있다. 가장 완전한 이름 출처다.
import subprocess
try:
    files = subprocess.run(["git", "-C", str(ROOT), "ls-files"], capture_output=True, text=True, check=True).stdout.splitlines()
except Exception:
    files = []
inv["git_skills"] = sorted({m.group(1) for f in files if (m := re.search(r'/skills/([^/]+)/SKILL\.md$', f))})
inv["git_agents"] = sorted({m.group(1) for f in files if (m := re.search(r'/agents/([^/]+)\.md$', f))})
inv["skills"].update(inv["git_skills"]); inv["agents"].update(inv["git_agents"])

inv["skills"] = sorted(inv["skills"]); inv["agents"] = sorted(inv["agents"])
for k in inv["sources"]: inv["sources"][k] = sorted(set(inv["sources"][k]))
OUT.write_text(json.dumps(inv, ensure_ascii=False, indent=2), encoding="utf-8")
print(f"플러그인 {len(inv['plugins'])} · 스킬 {len(inv['skills'])} · 에이전트 {len(inv['agents'])} · 상황 {len(inv['situations'])} · 공통 규칙 {len(inv['patterns'])}")
print("스킬:", inv["skills"]); print("에이전트:", inv["agents"])
print("루트 토큰:", inv["sources"].get("root_tokens")); print("루트 에이전트 토큰:", inv["sources"].get("root_agent_tokens"))

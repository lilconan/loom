# workspace — 프로젝트 폴더

`pipeline:start-project` 가 여는 프로젝트가 여기 쌓인다. 규약은 `<git-toplevel>/workspace/<project_name>/` 이다(`--parent` 로 바꿀 수 있다).

```
workspace/<name>/
├── concept-brief.md      start-project 산출 — 무엇을 만들지 1장
├── pipeline/             단계 정합 보드(.pipeline.json · notes/)
├── <name>-plan/          plan-service 산출 (ia.md · screen/ · foundation/)
├── <name>-context/       build-context 산출 (스펙)
└── <name>-design/        build-screen-design 산출 (화면 HTML · seed CSS 사본 · layout)
```

**커밋 범위** — `pipeline/` 과 `concept-brief.md` 만 추적한다. `-plan/`·`-context/`·`-design/` 은 각 프로젝트 저장소 소관이라 `.gitignore` 로 제외한다.

## 지금 들어 있는 것

`runmate/기획안.md` 하나다.

seed 이식을 검증하려고 손으로 만든 화면 산출물(seatly·runmate·fridge-rescue)이 한때 여기 있었지만 **남아 있지 않다** — `.gitignore` 가 `-design/` 을 제외해 추적되지 않았고, 그 워킹트리가 정리되면서 함께 사라졌다. 그 시절 검증 결과는 커밋 이력에만 남아 있다.

**교훈**: 검증 산출물을 근거로 삼으려면 추적하거나(예외 규칙 추가), 결과를 `pipeline/notes/` 에 수치로 남긴다. 추적되지 않는 산출물은 주장만 남고 재현이 안 된다.

## 보는 법

화면 HTML 은 상위 폴더의 seed CSS 를 상대경로로 링크하므로 **서버로 열어야** 한다.

```bash
cd workspace && python3 -m http.server 8080
# → http://localhost:8080/<project>/<project>-design/screen/<target>/_review/index.html
```

- `file://` 로 직접 열면 크롬이 로컬 상위 폴더 접근을 막아 CSS 가 안 걸린다.
- **고친 뒤 다시 열 때는 `?v=2` 를 붙인다** — 캐시가 결과를 가린다.

# design-resources 출처와 라이선스

| 폴더 | 출처 | 버전 | 라이선스 |
|---|---|---|---|
| `seed/css/all.css`, `seed/LICENSE`, `seed/NOTICE` | npm `@seed-design/css` (SEED Design, 주식회사 당근마켓) | 3.2.1 (`seed/VERSION`) | Apache-2.0 |
| `seed/catalog.md` | `seed/_build_catalog.py`가 `all.css`에서 만든 목록 | 같음 | minuet 자체 저작 |
| `seed-ext/css/ext.css` | minuet 자체 저작. seed 토큰만 참조 | | minuet 자체 저작 |
| `icon/*.svg`, `icon/LICENSE` | npm `lucide-static` (Lucide Icons) 중 78개 | 1.72.0 | ISC |

## 지켜야 할 것

- **seed 원본 파일(`seed/css/all.css`)은 고치지 않는다.** 브랜드 색은 프로젝트의 `brand.css`로 덮는다.
- 재배포할 때 `seed/LICENSE`와 `seed/NOTICE`를 함께 둔다(Apache-2.0 제4조).
- **당근마켓 브랜드 리소스(로고, 상호, 캐릭터)는 쓰지 않는다.** seed NOTICE에 따라 상표법 보호 대상이다. CSS와 토큰만 쓴다.
- seed를 새 버전으로 바꾸면 `python3 design/design-resources/seed/_build_catalog.py`로 목록을 다시 만든다.

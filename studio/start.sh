#!/usr/bin/env bash
# minuet 스튜디오 실행: 로컬 서버를 켜고 브라우저를 연다.
#   ./studio/start.sh          실제 실행 (claude CLI 사용)
#   ./studio/start.sh --mock   연습 모드 (녹화본 재생, 토큰 0)
set -e
DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
if ! command -v node >/dev/null 2>&1; then
  echo "  Node.js 18 이상이 필요합니다: https://nodejs.org" >&2
  exit 1
fi
if [ "$1" = "--mock" ]; then export MINUET_STUDIO_MOCK=1; fi
exec node "$DIR/server.js"

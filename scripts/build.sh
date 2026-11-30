#!/usr/bin/env bash
# Monta dist/ só com os arquivos públicos do site (sem docs, .md, originais).
set -euo pipefail
cd "$(dirname "$0")/.."
rm -rf dist && mkdir dist
cp index.html style.css app.js _headers dist/
cp -r assets dist/
[ -f _redirects ] && cp _redirects dist/ || true
echo "dist/ pronto:"; find dist -type f | sort

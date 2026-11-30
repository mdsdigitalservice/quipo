#!/usr/bin/env bash
# Monta dist/ só com os arquivos públicos do site (sem docs, .md, originais).
set -euo pipefail
cd "$(dirname "$0")/.."
rm -rf dist && mkdir dist
cp index.html style.css app.js _headers dist/
cp -r assets dist/
[ -f _redirects ] && cp _redirects dist/ || true
# Cache-busting: versão única por build em style.css e app.js
V=$(date +%s)
sed -i "s|href=\"style.css\"|href=\"style.css?v=$V\"|; s|src=\"app.js\"|src=\"app.js?v=$V\"|" dist/index.html
grep -q "style.css?v=$V" dist/index.html || { echo "ERRO: cache-busting falhou"; exit 1; }
echo "dist/ pronto:"; find dist -type f | sort

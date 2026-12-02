#!/usr/bin/env bash
# Monta dist/ só com os arquivos públicos do site (sem docs, .md, originais).
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p dist && find dist -mindepth 1 -delete   # não remove a pasta (o wrangler dev pode estar usando)
cp index.html style.css app.js _headers dist/
cp -r assets dist/
[ -f _redirects ] && cp _redirects dist/ || true
# Cache-busting: versão única por build nos arquivos próprios (CSS/JS)
V=$(date +%s)
for f in style.css app.js assets/early.js assets/motion.js; do
  sed -i "s|\"$f\"|\"$f?v=$V\"|" dist/index.html
  grep -q "\"$f?v=$V\"" dist/index.html || { echo "ERRO: cache-busting falhou em $f"; exit 1; }
done
echo "dist/ pronto:"; find dist -type f | sort

# TAREFAS — QUIPO

> Leia este arquivo e o `AGENTS.md` no início de cada rodada. Atualize **apenas** o status da sua frente.
> Status: `A FAZER` · `EM ANDAMENTO` · `FEITO` · `BLOQUEADO (motivo)`

## Prioridade atual

**Publicar no Cloudflare Pages com estabilidade.** Só entra na 1ª passada o que está marcado como **1ª PASSADA**. Nada de refatoração, redesign ou funcionalidade nova.

### ⚠️ PRIORIDADE IMEDIATA: teste 100% local (sem push, sem repo remoto)

- **Proibido agora:** `git push`, criar repositório remoto ou deploy. Commits locais continuam liberados.
- O usuário está validando no navegador em **http://127.0.0.1:8788** (`wrangler pages dev dist`, que imita o Cloudflare Pages, incluindo `_headers`/CSP).
- O servidor serve a pasta `dist/`, que é uma **cópia**. Depois de editar `index.html`, `app.js` ou `style.css`, rode `bash scripts/build.sh` para a mudança aparecer no navegador (o servidor recarrega sozinho).
- Se algo for bloqueado pela CSP, aparece no console do navegador. Registre em "Pedidos entre frentes" e não remova a CSP.
- Ordem: Codex (X0–X3) e Gemini (G1–G3) concluem → `bash scripts/build.sh` → usuário valida local → Claude revisa (C5) → só então push/deploy (C7).

### Publicação (Cloudflare Pages)

- Site estático, sem framework. `scripts/build.sh` monta `dist/` só com `index.html`, `style.css`, `app.js`, `_headers` e `assets/`.
- Configuração do Pages via Git: build command `bash scripts/build.sh` · output `dist` · raiz `/`.
- Via CLI: `bash scripts/build.sh && npx wrangler pages deploy dist --project-name quipo`.
- `_headers` tem CSP restrita (`'self'`): **não** adicionar scripts, estilos inline, fontes ou imagens externas sem avisar o Claude em "Pedidos entre frentes".
- Caminhos sempre relativos (`style.css`, `assets/...`), nunca começando com `/`.
- E-mail: o Pages não hospeda e-mail. Se o domínio for para a Cloudflare, os registros MX/SPF/DKIM do provedor atual precisam ser mantidos.

## Regras de execução

- **Arquivos por IA (não editar arquivos de outra frente):**
  - **Claude:** coordenação, `TAREFAS.md`, `CLAUDE.md`, `.gitignore`, `.vercelignore`, revisão final, checagem de caminhos/links/assets e deploy.
  - **Gemini (Antigravity):** visual e responsividade, somente `style.css`.
  - **Codex:** conteúdo, estrutura e scripts, somente `index.html` e `app.js`.
- Precisa de mudança em arquivo de outra frente? **Não edite.** Escreva em "Pedidos entre frentes".
- **Skills sob demanda:** veja só os nomes em `~/.claude/skills/` e abra apenas a ligada à tarefa (ex.: `mobile-native` para responsividade, `seo` para meta tags).
- **Economia de contexto:** sem varreduras amplas; abra só os arquivos e as linhas da tarefa.
- **Respostas curtas:** o que foi feito, arquivos alterados, commit, próximo passo.
- **Git:** um commit pequeno por tarefa, prefixado pela frente. Ex.: `codex: X1 meta Open Graph`.
- Respeite as decisões aprovadas no `AGENTS.md` (círculo até a moldura, hover só `scale(1.09)`, carrossel sem autoplay, não inventar dados).

---

## Frente Claude — coordenação, revisão e deploy

| # | Tarefa | Passada | Status |
|---|---|---|---|
| C1 | `git init` e commit da base | 1ª PASSADA | FEITO |
| C2 | `CLAUDE.md`, `TAREFAS.md`, `.gitignore` | 1ª PASSADA | FEITO |
| C3 | Limpeza: removidos a pasta `QUIPO/` vazia, o logo duplicado da raiz e os ZIPs idênticos (`QUIPO-Projeto-Completo.zip`, `web/web.zip`). Mantidos `web/` (originais) e a foto da dupla | 1ª PASSADA | FEITO |
| C4 | Checagem de caminhos, links e assets (todas as `assets/` existem) | 1ª PASSADA | FEITO (refazer após X1–X3) |
| C5 | Revisar os commits de Gemini e Codex pelo diff e o estado final dos 3 arquivos | 1ª PASSADA | A FAZER (aguardando G1–G3 e X1–X3) |
| C6 | Config do Cloudflare Pages: `_headers` (segurança + cache), `wrangler.toml`, `scripts/build.sh` → `dist/`. Build testado localmente | 1ª PASSADA | FEITO |
| C6b | Teste local: build OK, `wrangler pages dev dist` em http://127.0.0.1:8788, CSP/headers aplicados, todos os assets respondendo 200 | IMEDIATO | FEITO (aguardando validação do usuário no navegador) |
| C7 | Repositório no GitHub + push (ou deploy via Wrangler) | 1ª PASSADA | FEITO (deploy direto pelo Wrangler, sem GitHub) |
| C8 | Validar a URL `*.pages.dev` no desktop e no celular, checar os headers e marcar a publicação como FEITO | 1ª PASSADA | FEITO (desktop + mobile, sem erros) |
| C9 | Domínio próprio no Pages, mantendo MX/SPF/DKIM do e-mail | DEPOIS | A FAZER |

## Frente Gemini — `style.css`

| # | Tarefa | Passada | Status |
|---|---|---|---|
| G-1 | **URGENTE, pedido do usuário (depende do X-1):** (a) estilizar `.pf-arrow`: posição absoluta no **meio vertical** do cartão, `.pf-arrow-prev` na lateral esquerda e `.pf-arrow-next` na direita, acima do círculo (z-index), área de toque ≥ 44px, preto `#111` com seta clara (mesmo estilo do botão de expandir), hover discreto, `:focus-visible` visível. Não podem cobrir os textos laterais (`.pf-description` e `.pf-side`): ajuste a posição deles se for preciso. (b) **Diminuir os títulos dos projetos** (`.pf-title`, "WEST / SCOUT"), de modo que não encostem no círculo nem em outros textos de 360 a 1440 px. (c) Remover as regras órfãs de `.pf-navigation`, `.pf-tabs` e `.pf-step`. No mobile, setas menores (o swipe continua). Depois: `bash scripts/build.sh` | IMEDIATO | FEITO (pelo Claude, a pedido direto do usuário) |
| G1 | Conferir 360, 390, 768, 1024 e 1440 px: **sem overflow horizontal**, hero e títulos do portfólio sem corte | 1ª PASSADA | A FAZER |
| G2 | Corrigir só os bugs achados em G1, sem redesign | 1ª PASSADA | A FAZER |
| G3 | `prefers-reduced-motion` funcionando e `:focus-visible` visível em links, botões, abas e galeria | 1ª PASSADA | A FAZER |
| G4 | Refinos estéticos (espaçamentos, tipografia, fonte própria) | DEPOIS | A FAZER |

## Frente Codex — `index.html` e `app.js`

| # | Tarefa | Passada | Status |
|---|---|---|---|
| X-1 | **URGENTE, pedido do usuário:** (a) remover de `index.html` a barra preta `<div class="pf-navigation">` inteira (frase "Diseño que se ve…", abas e botões de texto). (b) No lugar, dentro de `.portfolio-showcase` e logo após `.pf-viewport`, adicionar **duas setas** com **os mesmos ids** para o `app.js` continuar funcionando: `<button type="button" class="pf-arrow pf-arrow-prev" id="pf-prev" aria-label="Proyecto anterior">` e `<button type="button" class="pf-arrow pf-arrow-next" id="pf-next" aria-label="Proyecto siguiente">`, cada uma com um SVG de seta inline (`aria-hidden="true"`, `focusable="false"`, sem estilo inline, por causa da CSP). (c) Em `app.js`, conferir que nada quebra sem `[data-pf-select]` (o `forEach` em lista vazia é ok; não pode sobrar `querySelector` nulo). Manter teclado, swipe, `#pf-status` e galeria. Depois: `node --check app.js` + `bash scripts/build.sh` | IMEDIATO | FEITO (pelo Claude, a pedido direto do usuário) |
| X0 | Caminhos relativos (`style.css`, `app.js`, `assets/...`), sem `/` inicial nem links quebrados; favicon e título OK; sem formulário ou script dependente de backend | 1ª PASSADA | A FAZER |
| X1 | Meta Open Graph/Twitter (`og:title`, `og:description`, `og:type`, `og:image` = `assets/work/west-scout.webp`, `twitter:card`). Sem `og:url` até haver domínio | 1ª PASSADA | A FAZER |
| X2 | Validar o HTML (tags fechadas, ids únicos, `alt`, `rel="noopener noreferrer"`) e corrigir só o que estiver errado | 1ª PASSADA | A FAZER |
| X3 | `node --check app.js` + teste do menu mobile, do carrossel (botões, abas, teclado, swipe) e da galeria (Escape, clique fora, foco de volta) | 1ª PASSADA | A FAZER |
| X4 | Novos projetos no portfólio a partir de `web/` (Escapadas, Enveloped etc.), com o array `webProjects` sincronizado | DEPOIS | A FAZER |
| X5 | Foto da dupla na seção Estúdio (precisa de otimização em WebP + CSS do Gemini) | DEPOIS | A FAZER |
| X6 | `og:url`, `canonical`, `sitemap.xml` e `robots.txt` quando o domínio estiver definido | DEPOIS | A FAZER |

---

## Pedidos entre frentes

_(formato: `[de → para] descrição — status`)_

- [Claude → Codex/Gemini] X-1 e G-1 já foram feitos pelo Claude (commit "portfolio: setas laterais"). **Não refazer**; só revisar no G1/X3 — FEITO

## Registro de decisões

- 02/12/2026 — Código no GitHub (`mdsdigitalservice/quipo`, público: exigência do Pages gratuito) com deploy automático no GitHub Pages por `.github/workflows/pages.yml` (build.sh com SITE_URL do Pages). Cloudflare Pages (`quipopublicidad.pages.dev`) segue como endereço principal de revisão.

- 02/12/2026 — **Endereço oficial de revisão: https://quipopublicidad.pages.dev** (projeto Cloudflare `quipopublicidad`). `quipo.pages.dev` já pertence a terceiros. Projeto antigo `quipo` (quipo-cwh.pages.dev) segue no ar até confirmar se o link já foi enviado ao cliente; depois remover. Deploy: `bash scripts/build.sh && npx wrangler@3.114.0 pages deploy dist --project-name quipopublicidad --branch main`. Para domínio final: `SITE_URL=https://dominio bash scripts/build.sh`.

- 02/12/2026 — **Publicado** no Cloudflare Pages: https://quipo-cwh.pages.dev (projeto `quipo`, branch `main`). Atualizar: `bash scripts/build.sh && npx wrangler@3.114.0 pages deploy dist --project-name quipo --branch main`. Domínio próprio ainda não ligado (C9: aguarda confirmação do domínio e do e-mail).

- 02/12/2026 — Menu mobile estilo app: barra inferior fixa (Inicio, Servicios, Proyectos, Nosotros, Contacto), hambúrguer removido. Testado com toque em viewport 390px.

- 02/12/2026 — Header fixo: transparente no topo, translúcido com blur após 24px de rolagem (`.is-scrolled`), compacto (72px). Hero agora ocupa 100svh por baixo do header. Âncoras usam `scroll-padding-top:76px`.

- 02/12/2026 — Animações GSAP em todo o site (`assets/motion.js`): entrada do hero, revelações por rolagem, carrosséis (círculo abre, títulos entram e derivam), parallax da foto, movimento contínuo leve das formas. Testado com puppeteer: sem erros de console, sem overflow, reduced-motion OK. Detalhes e regras no `AGENTS.md` (seção Movimento).

- 02/12/2026 — Seção Redes sociales (`#redes-sociales`: intro + carrossel de 6 cartões/12 imagens em `assets/social/`) antes de Diseño textil. Ordem: hero → serviços → web → logotipos → gráfico → redes → textil → estúdio → quiénes somos → contato.

- 02/12/2026 — Seção Quiénes somos (`#quienes-somos`): texto de apresentação, foto de Flor e Carlos em 100vh (`assets/about/flor-y-carlos.webp`) e a história do casal. Ordem final: … diseño textil → estúdio → quiénes somos → contato.

- 02/12/2026 — Rodapé preto com formulário (Nombre*, Email*, Mensaje*). Sem servidor: usa `mailto:` para hola@quipopublicidad.com. Envio real (Pages Function + serviço de e-mail) fica como item DEPOIS, depende de decisão do usuário.
- 02/12/2026 — Serviços com fundo amarelo, menor e acordeão exclusivo.

- 02/12/2026 — Introdução "Diseño web / UX UI" (`#diseno-web`) antes do carrossel do portfólio web, no mesmo padrão das demais seções.

- 02/12/2026 — Nova seção Diseño textil (intro + carrossel de 11 designs, 13 imagens em `assets/textile/`) depois de Diseño gráfico. Ordem: hero → serviços → portfólio web → logotipos → diseño gráfico → diseño textil → estúdio → contato.

- 02/12/2026 — Nova seção Diseño gráfico (intro + carrossel de 14 peças, imagens da página original em `assets/graphic/`) depois de Logotipos. Ordem da home: hero → serviços → portfólio web → logotipos → diseño gráfico → estúdio → contato.

- 01/12/2026 — Nova seção Logotipos (intro + carrossel com 9 marcas da página original quipopublicidad.com/Logotipos…) logo abaixo do portfólio web. `app.js` generalizado para N carrosséis. Feito pelo Claude a pedido direto do usuário.

- 30/11/2026 — Prioridade do usuário: publicar com estabilidade.
- 30/11/2026 — Usuário pediu remover a barra de navegação do portfólio (abas + Anterior/Siguiente). No lugar: setas ← → nas laterais do cartão (mesmos ids `#pf-prev`/`#pf-next`) e títulos dos projetos menores. Teclado e swipe continuam.
- 30/11/2026 — Originais (`web/` e a foto da dupla) ficam fora do Git e do deploy; servem para os itens DEPOIS.

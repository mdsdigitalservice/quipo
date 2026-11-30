# TAREFAS — QUIPO

> Leia este arquivo e o `AGENTS.md` no início de cada rodada. Atualize **apenas** o status da sua frente.
> Status: `A FAZER` · `EM ANDAMENTO` · `FEITO` · `BLOQUEADO (motivo)`

## Prioridade atual

**Publicar o site com estabilidade.** Só entra na 1ª passada o que está marcado como **1ª PASSADA**. Nada de refatoração, redesign ou funcionalidade nova.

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
| C2 | `CLAUDE.md`, `TAREFAS.md`, `.gitignore`, `.vercelignore` | 1ª PASSADA | FEITO |
| C3 | Limpeza: removidos a pasta `QUIPO/` vazia, o logo duplicado da raiz e os ZIPs idênticos (`QUIPO-Projeto-Completo.zip`, `web/web.zip`). Mantidos `web/` (originais) e a foto da dupla | 1ª PASSADA | FEITO |
| C4 | Checagem de caminhos, links e assets (todas as `assets/` existem) | 1ª PASSADA | FEITO (refazer após X1–X3) |
| C5 | Revisar os commits de Gemini e Codex pelo diff | 1ª PASSADA | A FAZER |
| C6 | Deploy (Vercel sugerido; destino e domínio a confirmar com o usuário) e validação da URL no desktop e no celular | 1ª PASSADA | BLOQUEADO (aguardando aprovação do destino) |

## Frente Gemini — `style.css`

| # | Tarefa | Passada | Status |
|---|---|---|---|
| G1 | Conferir 360, 390, 768, 1024 e 1440 px: **sem overflow horizontal**, hero e títulos do portfólio sem corte | 1ª PASSADA | A FAZER |
| G2 | Corrigir só os bugs achados em G1, sem redesign | 1ª PASSADA | A FAZER |
| G3 | `prefers-reduced-motion` funcionando e `:focus-visible` visível em links, botões, abas e galeria | 1ª PASSADA | A FAZER |
| G4 | Refinos estéticos (espaçamentos, tipografia, fonte própria) | DEPOIS | A FAZER |

## Frente Codex — `index.html` e `app.js`

| # | Tarefa | Passada | Status |
|---|---|---|---|
| X1 | Meta Open Graph/Twitter (`og:title`, `og:description`, `og:type`, `og:image` = `assets/work/west-scout.webp`, `twitter:card`). Sem `og:url` até haver domínio | 1ª PASSADA | A FAZER |
| X2 | Validar o HTML (tags fechadas, ids únicos, `alt`, `rel="noopener noreferrer"`) e corrigir só o que estiver errado | 1ª PASSADA | A FAZER |
| X3 | `node --check app.js` + teste do menu mobile, do carrossel (botões, abas, teclado, swipe) e da galeria (Escape, clique fora, foco de volta) | 1ª PASSADA | A FAZER |
| X4 | Novos projetos no portfólio a partir de `web/` (Escapadas, Enveloped etc.), com o array `webProjects` sincronizado | DEPOIS | A FAZER |
| X5 | Foto da dupla na seção Estúdio (precisa de otimização em WebP + CSS do Gemini) | DEPOIS | A FAZER |
| X6 | `og:url`, `canonical`, `sitemap.xml` e `robots.txt` quando o domínio estiver definido | DEPOIS | A FAZER |

---

## Pedidos entre frentes

_(formato: `[de → para] descrição — status`)_

- nenhum

## Registro de decisões

- 30/11/2026 — Prioridade do usuário: publicar com estabilidade.
- 30/11/2026 — Originais (`web/` e a foto da dupla) ficam fora do Git e do deploy; servem para os itens DEPOIS.

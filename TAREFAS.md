# TAREFAS — QUIPO

> Leia este arquivo e o `AGENTS.md` no início de cada rodada. Atualize **apenas** o status da sua frente.
> Status válidos: `A FAZER` · `EM ANDAMENTO` · `FEITO` · `BLOQUEADO (motivo)`

## Prioridade atual

**Publicar o site com estabilidade.** Nada de refatoração, redesign ou funcionalidade nova fora do escopo abaixo.

## Regras de execução

- **Arquivos por IA (não editar arquivos de outra frente):**
  - **Claude:** coordenação, `TAREFAS.md`, `.gitignore`, `.vercelignore`, revisão, limpeza aprovada e publicação.
  - **Gemini (Antigravity):** visual e estilos — somente `style.css`.
  - **Codex:** conteúdo, estrutura e lógica — somente `index.html` e `app.js`.
- Se precisar de mudança em arquivo de outra frente, **não edite**: escreva o pedido na seção "Pedidos entre frentes".
- **Skills sob demanda:** consulte os nomes em `~/.claude/skills/` (e `.claude/skills/` se existir) e abra só a skill ligada à tarefa (ex.: `mobile-app-ui-craft` para layout/mobile).
- **Economia de contexto:** sem varreduras amplas; abra apenas os arquivos/linhas da sua tarefa.
- **Respostas curtas:** o que foi feito, arquivos alterados, commit, próximo passo.
- **Git:** commits pequenos e claros, prefixados com a frente. Ex.: `codex: adiciona meta Open Graph`.
- Respeite as decisões aprovadas no `AGENTS.md` (círculo até a moldura, hover só `scale(1.09)`, carrossel sem autoplay etc.).

---

## Frente Claude — coordenação e publicação

| # | Tarefa | Status |
|---|---|---|
| C1 | `git init`, `.gitignore`, `.vercelignore` e commit da base atual | FEITO |
| C2 | Criar `TAREFAS.md` com divisão e regras | FEITO |
| C3 | Revisar commits de Gemini e Codex (diff + checagem de regressões) | A FAZER |
| C4 | Limpeza de sobras (`QUIPO/` vazia, `quipo-logo.png` da raiz, `web/`, ZIP) — **somente após aprovação do usuário** | BLOQUEADO (aguardando aprovação) |
| C5 | Publicar (destino a confirmar com o usuário: Vercel sugerido) e validar URL em desktop e mobile | A FAZER |

## Frente Gemini — `style.css`

| # | Tarefa | Status |
|---|---|---|
| G1 | Conferir larguras 360, 390, 768, 1024 e 1440 px: **sem overflow horizontal**, textos do hero e títulos do portfólio sem cortar | A FAZER |
| G2 | Corrigir apenas bugs encontrados em G1 (sem redesign). Preservar regras do círculo/moldura e hover | A FAZER |
| G3 | Conferir `prefers-reduced-motion` e estados de foco visíveis (`:focus-visible`) em links, botões, abas e galeria | A FAZER |

## Frente Codex — `index.html` e `app.js`

| # | Tarefa | Status |
|---|---|---|
| X1 | Adicionar meta Open Graph/Twitter (`og:title`, `og:description`, `og:type`, `og:image` usando `assets/work/west-scout.webp`, `twitter:card`). Sem URL absoluta inventada: deixar `og:url` de fora até o domínio ser definido | A FAZER |
| X2 | Validar HTML (tags fechadas, ids únicos, `alt` em todas as imagens, links externos com `rel="noopener noreferrer"`) e corrigir só o que estiver errado | A FAZER |
| X3 | `node --check app.js` + teste manual: menu mobile, carrossel (botões, abas, teclado, swipe), galeria (abrir, navegar, Escape, clique fora, foco volta ao botão) | A FAZER |

---

## Pedidos entre frentes

_(formato: `[de → para] descrição — status`)_

- nenhum

## Registro de decisões

- 30/11/2026 — Prioridade definida pelo usuário: publicar com estabilidade.
- 30/11/2026 — Arquivos originais (`web/`, ZIP, logo duplicada, foto da dupla) ficam fora do Git e do deploy até decisão do usuário.

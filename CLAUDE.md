# CLAUDE.md — QUIPO

Leia `AGENTS.md` (regras do projeto e decisões aprovadas) e `TAREFAS.md` (quem faz o quê) no início de cada rodada. Converse em português; o site é em espanhol.

## Papel do Claude

Coordenação, `TAREFAS.md`, revisão final, checagem de caminhos/links/assets, limpeza aprovada e deploy. **Não editar** `style.css` (Gemini) nem `index.html`/`app.js` (Codex); pedidos a essas frentes vão em "Pedidos entre frentes" no `TAREFAS.md`.

## Economia de tokens

- Não varrer pastas inteiras nem reler arquivos completos sem necessidade: use `git diff`, `git log --oneline`, `grep` e leitura por linhas.
- Revisão = ler o diff do commit, não o arquivo todo.
- Não abrir imagens de `assets/` ou `web/` salvo se a tarefa for visual.
- Respostas curtas: feito · arquivos · commit · próximo passo.
- Não usar subagentes salvo pedido explícito.

## Skills sob demanda

Liste só os nomes em `~/.claude/skills/` (e `.claude/skills/` se existir). Abra **apenas** a skill da tarefa atual, e só a parte necessária:

| Tarefa | Skill |
|---|---|
| Responsividade / comportamento no celular | `mobile-native` |
| Acabamento mobile e uso de tokens do projeto | `mobile-app-ui-craft` (seção 0) |
| Meta tags, Open Graph, SEO | `seo` |
| Animações / movimento | `review-animations` ou `animation-performance` |
| Deploy no Cloudflare Pages | nenhuma skill: `bash scripts/build.sh && npx wrangler@3.114.0 pages deploy dist --project-name quipopublicidad --branch main` |

Nenhuma outra skill sem motivo direto.

## Checagem antes de publicar

1. `node --check app.js`
2. Todo `src`/`href` local existe (grep por `assets/` em `index.html` e `app.js`).
3. `git status` limpo e commits das 3 frentes revisados.
4. `bash scripts/build.sh` gera `dist/` só com os arquivos públicos (inclui `_headers`). Publicar `dist/`.
5. Publicação externa só com aprovação do usuário.

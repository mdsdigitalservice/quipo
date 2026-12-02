# Instruções do projeto QUIPO

## Contexto

Projeto de site institucional de um estúdio de design. Leia `CONTEXTO-PARA-IA.md` e inspecione os três arquivos de código antes de editar. Converse com o usuário em português brasileiro; os textos públicos do site estão em espanhol.

## Arquitetura

Site estático sem framework, build ou dependências npm. `index.html`, `style.css`, `app.js` e imagens locais em `assets/`. Preserve caminhos relativos para funcionar também por abertura direta do HTML.

Há cinco carrosséis com o mesmo componente (`[data-showcase]`): portfólio web (`webProjects`, `assets/work/`), logotipos (`logoProjects`, `assets/brand/`) diseño gráfico (`graphicProjects`, `assets/graphic/`) redes sociales (`socialProjects`, `assets/social/`) e diseño textil (`textileProjects`, `assets/textile/`). Os cartões estão no HTML; os arrays em `app.js` contêm os dados da galeria. Ao mudar projetos, mantenha ambos sincronizados, incluindo índices, abas, nomes e imagens.

## Decisões aprovadas

- Fundo branco, hero com tipografia grande preta/cinza; logo original amarela.
- Grafismos geométricos coloridos fornecidos pelo usuário.
- Portfólio web imediatamente após o hero, antes do estúdio.
- Portfólio com moldura preta, fundo colorido, título grande e imagem circular central.
- O círculo deve alcançar a moldura preta. O CSS permite overflow do cartão e recorta no limite externo usando `--portfolio-frame` e `clip-path` com inset negativo. Não voltar a cortar a imagem no limite do fundo colorido.
- Hover da imagem circular deve somente ampliar: `scale(1.09)`. Não adicionar rotação.
- Carrossel sem autoplay. Preserve navegação por teclado, botões, toque, foco e fechamento da galeria com Escape.
- Preserve menu mobile, serviços expansíveis, acessibilidade e redução de movimento.
- Não invente clientes, resultados, contatos ou funcionalidades não implementadas.

## Validação

Após mudanças, conferir desktop e mobile, carregamento de imagens, ausência de overflow horizontal e funcionamento de menu/carrossel/galeria. Se Node estiver disponível, `node --check app.js` verifica a sintaxe. Não existe suíte automatizada ou comando de build.

## Publicação

Esta cópia é independente e editável. Alterações locais não são publicadas automaticamente no site do ChatGPT. Não há credenciais neste pacote; configure o destino com o usuário quando necessário.

## Movimento (GSAP)

- Animações em `assets/motion.js` (GSAP 3.13 + ScrollTrigger hospedados em `assets/vendor/`, por causa da CSP `script-src 'self'`). `assets/early.js` esconde só header/hero até iniciar (failsafe de 4s). Sem GSAP ou com `prefers-reduced-motion`, tudo aparece estático.
- Só `transform`, `opacity` e `clip-path`. Não adicionar `transform` por CSS nos elementos que o GSAP anima (o GSAP sobrescreve o `transform` inline). Já têm transform por CSS e **não** são animados em transform: `.pf-orb`, `.pf-open`, `.pf-arrow`, `.contact-shape`, `.ff-actions button`.
- Carrossel: `app.js` dispara o evento `showcase:change` ao trocar de slide e `gallery:open` ao abrir a galeria; o `motion.js` escuta os dois. Não remover esses eventos.
- Seção nova com carrossel: basta o HTML padrão (`data-showcase`, `.pf-slide`, `.pf-orb`, `.pf-title-top/bottom`). Seção de texto: classe `studio-section`. O `motion.js` pega por seletor.

## Navegação

- Desktop: links no header. Celular (≤600px): barra inferior estilo app (`.app-nav`, 5 abas com ícone, aba ativa por IntersectionObserver em `app.js`; some quando um campo do formulário recebe foco). O menu hambúrguer foi removido. Ao criar seção nova, mapear no array `map` do `app.js` para a aba certa.

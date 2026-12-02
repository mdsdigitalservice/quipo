# QUIPO — projeto completo

Versão exportada em 30/11/2026. Home responsiva em espanhol, com HTML, CSS e JavaScript puro. Todos os arquivos usados pelo site estão neste pacote. Não precisa de instalação de dependências nem compilação.

## Abrir no Windows

1. Extraia este ZIP em `C:\hd`. O ZIP já contém a pasta `QUIPO`.
2. A pasta final será `C:\hd\QUIPO`.
3. Abra `index.html` no navegador para visualizar o site.
4. Abra a pasta inteira no VS Code, Cursor ou outra ferramenta de IA.
5. Peça à IA para ler `AGENTS.md` e `CONTEXTO-PARA-IA.md` antes de editar.

Opcional: com Python instalado, abra um terminal nesta pasta e rode `py -m http.server 8000 --bind 127.0.0.1`. Acesse `http://localhost:8000`.

## Arquivos

| Arquivo/pasta | Função |
| --- | --- |
| index.html | Estrutura e conteúdo das seções e dos cartões do portfólio |
| style.css | Layout, cores, responsividade, grafismos e animações |
| app.js | Menu mobile, carrossel e galeria do portfólio |
| assets/quipo-logo.png | Logo original |
| assets/work/ | Dez imagens WebP dos quatro projetos |
| AGENTS.md | Instruções para continuar com outra IA |
| CONTEXTO-PARA-IA.md | Decisões de design, estado atual e limitações |
| docs/ | Extração da identidade original e referências enviadas |

## Publicação

O conteúdo desta pasta pode ser enviado para a raiz de uma hospedagem estática, mantendo os caminhos relativos. A versão desenvolvida no ChatGPT usa a mesma estrutura dentro de `dist/`; esta exportação coloca os arquivos diretamente na raiz para facilitar o uso local. Este ZIP não inclui credenciais de hospedagem ou histórico Git.

Prévia do projeto (acesso restrito ao proprietário): https://quipo-estudio-creativo.mds-digital.chatgpt.site

## Estado atual

Hero, portfólio web, estúdio, serviços e contato. Carrossel com quatro projetos e galeria ampliada; botões, teclado e gesto de deslizar. Círculo do portfólio atravessa o limite colorido até a moldura preta. Hover aplica apenas zoom, sem girar a imagem.

Sem painel administrativo, banco de dados ou rastreamento. O formulário do rodapé não tem servidor: ao enviar, abre o programa de correio do visitante (`mailto:`) com o texto preenchido.

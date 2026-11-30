# QUIPO Publicidad — identidade visual, conteúdo e especificações do site

Data da extração: 29/11/2026.

## 1. Escopo e origem das informações

Documento elaborado a partir do HTML fornecido em `Texto colado.txt` e complementado pela leitura dos arquivos CSS públicos referenciados nesse HTML, no domínio https://quipopublicidad.com/.

O HTML é uma captura do DOM da página inicial, com estilos calculados por scripts e elementos de extensões. Os estilos externos foram consultados na data acima; podem ter sido atualizados depois da captura. Este documento descreve regras declaradas no código, sem afirmar que houve validação visual em navegador ou teste funcional do formulário e do Analytics.

**Escopo:** página inicial fornecida, seus conteúdos, recursos referenciados e estilos aplicáveis. As páginas internas do portfólio estão inventariadas pelos links; seu conteúdo não estava no anexo e não foi extraído. A paleta abaixo corresponde ao CSS da interface; não é uma amostragem das cores internas das imagens nem um manual oficial da marca.

Fontes complementares consultadas:

- [CSS personalizado Mobirise](https://quipopublicidad.com/assets/mobirise/css/mbr-additional.css)
- [CSS do tema](https://quipopublicidad.com/assets/theme/css/style.css)
- [Bootstrap](https://quipopublicidad.com/assets/bootstrap/css/bootstrap.min.css)
- [Navegação e dropdown](https://quipopublicidad.com/assets/dropdown/css/style.css)

Conversões de `rem` para pixels neste documento consideram a base padrão de 16 px. Os valores originais em CSS prevalecem.

## 2. Marca, posicionamento e dados comerciais

| Informação | Valor extraído |
|---|---|
| Marca | QUIPO Publicidad |
| Domínio | https://quipopublicidad.com/ |
| Variante presente no rodapé | https://www.quipopublicidad.com |
| Idioma do conteúdo | Espanhol |
| Localidade mencionada | Calpe, Espanha — título, metadados e nomes de arquivos |
| Responsáveis citados | Flor y Carlos |
| E-mail | hola@quipopublicidad.com |
| Telefone 1 | +34 658 348 686 |
| Telefone 2 | +34 658 348 626 |
| Endereço físico | Não informado no HTML |
| Copyright exibido | © Copyright 2022 Quipo - All Rights Reserved |
| Proposta de valor | Diseño e comunicação visual integral para marcas, do impresso ao computador e ao celular |

Serviços identificados: branding e logotipos; design gráfico; materiais impressos e editoriais; sinalização; design têxtil; design web responsivo; UX/UI; sites institucionais; lojas online; gestão e criação de conteúdo para redes sociais; vídeo marketing e produção audiovisual.

## 3. Direção visual extraída

A interface utiliza blocos de cor saturada: rosa na apresentação dos serviços, verde-turquesa no contato e azul no rodapé. A abertura combina imagem de fundo com sobreposição branca, títulos azuis e texto rosa. Os ícones de serviço são amarelo-limão, grandes e lineares. O conjunto usa fontes sem serifa, cards transparentes sem borda, botões com cantos discretamente arredondados e espaços internos amplos.

Esta descrição é uma síntese das regras CSS e da estrutura HTML, não uma diretriz adicional criada para a marca.

## 4. Cores da página inicial

| Cor | HEX | RGB | Uso confirmado no código |
|---|---|---|---|
| Azul | `#4469CA` | `68, 105, 202` | Fundo do rodapé; texto da faixa final; hover dos links do menu |
| Azul claro | `#5C7ED6` | `92, 126, 214` | H1 e H3 da abertura, nas regras finais da seção |
| Rosa | `#FA3578` | `250, 53, 120` | Fundo de “Qué Hacemos” e dos quatro serviços |
| Rosa de destaque | `#FF33A4` | `255, 51, 164` | Parágrafo da abertura |
| Magenta | `#FF33EB` | `255, 51, 235` | Botões de design gráfico e design web (`btn-danger`) |
| Magenta escuro | `#E500CF` | `229, 0, 207` | Hover, foco e variantes desabilitadas desses botões |
| Azul-ciano | `#149DCC` | `20, 157, 204` | Botões de redes sociais e vídeo (`btn-primary`) |
| Azul-ciano escuro | `#0D6786` | `13, 103, 134` | Hover, foco e variantes desabilitadas desses botões |
| Verde-turquesa | `#11DEAE` | `17, 222, 174` | Fundo da seção de contato |
| Verde médio | `#2DA186` | `45, 161, 134` | Card “Hablemos” |
| Verde dos links | `#40AFAA` | `64, 175, 170` | Texto do menu com `text-secondary` |
| Amarelo-limão | `#F7FF23` | `247, 255, 35` | Quatro ícones de serviços, via estilo inline |
| Azul profundo | `#253F83` | `37, 63, 131` | Texto e contorno inicial do botão “Contacto” |
| Azul do menu mobile | `#2D52B3` | `45, 82, 179` | Linhas do botão hambúrguer |
| Azul-petróleo | `#286A81` | `40, 106, 129` | Texto e placeholder dos campos |
| Branco | `#FFFFFF` | `255, 255, 255` | Textos dos serviços, contato e rodapé; campos; faixa final; fundo declarado da navbar |
| Cinza claro | `#EFEFEF` | `239, 239, 239` | Bordas iniciais dos campos |
| Cinza claro de interação | `#E8E8E8` | `232, 232, 232` | Borda dos campos em hover/foco |
| Cinza escuro | `#333333` | `51, 51, 51` | Texto no hover do botão branco de envio |

### Transparências e efeitos de cor

| Elemento | Regra |
|---|---|
| Sobreposição da abertura | Branco com `opacity: 0.2` |
| Sombra do card “Hablemos” | `0px 0px 30px rgba(115, 128, 157, 0.1)` |
| Máscara abaixo do menu aberto | `rgba(0, 0, 0, 0.1)` |
| Divisor no rodapé | Branco com `opacity: .05` |
| Links sociais | `opacity: .5`; hover `1` |

### Cores globais adicionais e cuidados com a cascata

- `btn-secondary` usa `#22E1B5`, com hover `#16A181`; **não é a mesma cor de `text-secondary`**, que usa `#40AFAA`.
- `success` usa `#F7ED4A`, diferente do amarelo dos ícones `#F7FF23`.
- O tema declara texto geral `#232323`, além de utilitários preto/branco.
- A abertura tem declarações anteriores `#616161` e `#767676`, substituídas por regras posteriores mais específicas ou equivalentes na cascata. Não usá-las como cores finais dos títulos e parágrafo.
- Os ícones dos serviços têm cor branca no CSS da seção, mas os estilos inline aplicam `rgb(247, 255, 35)` a `color` e `fill`.
- Dois links do rodapé combinam `text-white text-primary`; o CSS adicional declara `text-white` depois de `text-primary`, ambos com `!important`.
- O arquivo personalizado contém estilos de outras páginas. Cores encontradas apenas nesses seletores não foram tratadas como paleta da página inicial.

## 5. Fontes e tipografia

### Famílias importadas

| Família | Pesos importados | Aplicação |
|---|---|---|
| Noto Sans JP | 100, 300, 400, 500, 700, 900 | H1, menus, botões, textos, títulos dos cards e campos |
| Rubik | 300, 400, 500, 700, 900; versões itálicas desses pesos | Fonte base do `body`, títulos de seção e subtítulo principal |

Importações originais:

```css
@import url(https://fonts.googleapis.com/css?family=Noto+Sans+JP:100,300,400,500,700,900&display=swap);
@import url(https://fonts.googleapis.com/css?family=Rubik:300,300i,400,400i,500,500i,700,700i,900,900i&display=swap);
```

### Escala desktop declarada

| Classe | Família | Tamanho | Equivalência | Uso no HTML |
|---|---|---|---|---|
| `display-1` | Noto Sans JP | `4.2rem` | 67,2 px | H1 de abertura |
| `display-2` | Rubik | `2.5rem` | 40 px | H3 de abertura; “Qué Hacemos”; “Hablemos” |
| `display-4` | Noto Sans JP | `1.1rem` | 17,6 px | Menu e botões |
| `display-5` | Noto Sans JP | `1.6rem` | 25,6 px | Parágrafo da abertura, subtítulo de serviços e títulos de cards |
| `display-7` | Noto Sans JP | `1.1rem` | 17,6 px | Descrições, rodapé e contato |
| Campos do formulário | Noto Sans JP pela classe | `1rem` | 16 px | Regra específica substitui `display-7` |

### Pesos, entrelinhas e alinhamentos

- `mbr-light`: 300; `mbr-regular`: 400; `mbr-semibold`: 500; `mbr-bold`: 700.
- H1 de abertura: 700. Subtítulos com `mbr-light`: 300.
- Títulos dos cards: 500. Botões: 500, `letter-spacing: 1px`.
- Base do corpo: entrelinha 1,5; `.mbr-section-title`: 1,2; `.mbr-section-subtitle`: 1,3; `.mbr-text`: 1,6; campos: 1,43. Media queries podem substituir esses valores.
- Abertura: alinhamento à esquerda pelas regras específicas; serviços: centralizados; contato: alinhamento à esquerda no painel.
- O CSS define itálico para o subtítulo da abertura, mas o texto está dentro de um `span` com `font-style: normal`, que o apresenta sem itálico.

### Tipografia responsiva

Até 768 px, o CSS usa interpolação entre 320 e 768 px:

| Classe | Valor em 320 px | Valor em 768 px | Observação |
|---|---|---|---|
| `display-1` | `2.12rem` / 33,92 px | `4.2rem` / 67,2 px | Entrelinha calculada em 1,4 × tamanho |
| `display-2` | `1.525rem` / 24,4 px | `2.5rem` / 40 px | Entrelinha calculada em 1,4 × tamanho |
| `display-4` | `1.035rem` / 16,56 px | `1.1rem` / 17,6 px | Botões têm exceção abaixo |
| `display-5` | `1.175rem` / 18,8 px | `1.5rem` / 24 px | A fórmula usa 1,5rem, embora desktop declare 1,6rem |

Até 767 px, `.btn` recebe `font-size: .75rem !important` (12 px). `display-7` não tem interpolação nessa regra global.

## 6. Estrutura, medidas e responsividade

| Ordem | Seção / ID | Fundo | Organização | Padding vertical |
|---|---|---|---|---|
| 1 | Menu — `menu2-30` | Branco declarado; estado transparente via classes | Logo à esquerda, navegação à direita, menu recolhível | `.5rem` na navbar |
| 2 | Abertura — `header9-28` | Imagem + branco a 20% | Conteúdo `col-lg-8 col-md-10`, altura mínima de tela | `3rem` em cima/baixo no tema |
| 3 | Introdução — `content4-t` | `#FA3578` | `col-12 col-md-8`, centralizado | 75 px / 60 px |
| 4 | Serviços — `features8-1h` | `#FA3578` | Quatro cards responsivos | 0 / 90 px |
| 5 | Contato — `extForm7-1c` | `#11DEAE` | Formulário e painel lateral | 90 px / 90 px |
| 6 | Rodapé — `footer1-b9` | `#4469CA` | Quatro colunas; copyright e redes abaixo | 60 px / 60 px |
| 7 | Contato direto — `footer6-9m` | Branco | Texto centralizado | 30 px / 30 px |

### Grid

Bootstrap identificado pelo cabeçalho do arquivo como **v4.5.0**. Grid de 12 colunas, com breakpoints `sm 576`, `md 768`, `lg 992`, `xl 1200` px. Containers padrão: 540, 720, 960 e 1140 px nessas faixas; largura fluida abaixo de 576 px.

- Serviços: `col-12 col-md-6 col-lg-3` → 1, 2 e 4 cards por linha.
- Contato: formulário `col-sm-12 col-lg-8 col-md-6`; painel `col-sm-12 col-lg-4 col-md-6`.
- Até 768 px, a linha principal do contato usa `column-reverse`, colocando o painel antes do formulário. A combinação com as larguras `col-md-6` no limite de 768 px merece validação visual se reproduzida.
- Nome e e-mail: `col-md-12 col-lg-6` → lado a lado a partir de 992 px.
- Rodapé: quatro colunas `col-12 col-md-3`; abaixo de 768 px ficam empilhadas e centralizadas.

### Header e navegação

- Navbar fixa no topo; altura mínima declarada de 77 px.
- Logo: altura inline `5.1rem` (81,6 px); a altura mínima da navbar não é uma altura final fixa.
- Marca com margem esquerda de `5rem`; navegação com padding direito de `5rem` no desktop.
- Links: padding `.7rem 0`; margem `0 .65rem`.
- Dropdown: branco, padding vertical `1.4rem`, visibilidade controlada pela classe `open`.
- Até 1023 px: menu mobile, logo com altura `3.8rem !important` (60,8 px), margem esquerda de `1rem`.
- Estado de navbar curta: mínimo 60 px; logo com `3rem !important` (48 px).
- Botão hambúrguer: 31 × 18 px; quatro spans de 30 × 2 px; posições verticais 0, 8, 8 e 16 px. Ao abrir, os dois spans centrais giram ±45°.
- Transições do hambúrguer: aproximadamente 0,15 a 0,25 s; dropdown mobile: 0,5 s.
- A transparência depende das classes e regras do dropdown, não apenas do fundo branco da seção.

### Abertura

- `min-height: 100vh`, conteúdo alinhado verticalmente pelo flex.
- Fundo centralizado (`50% 50%`), `cover`, sem repetição.
- Parallax por Jarallax; sem botão CTA no HTML dessa seção.
- As dimensões de 320 px e aproximadamente 524–526 px presentes no container do Jarallax pertencem ao estado da captura. Não são medidas fixas de projeto.

### Cards de serviços

- Transparentes e sem borda; margem inferior `2rem`.
- Ícones: 100 px, amarelo-limão.
- Área do ícone: padding `2rem 2rem 0 2rem`.
- Títulos e descrições: padding `2rem 2rem 0 2rem`.
- Corpo do card: padding inferior `2rem`.
- Área de botões: padding superior `1rem`; links com margem superior `1rem`.

### Botões

| Botão | Estado inicial | Hover/foco | Medidas relevantes |
|---|---|---|---|
| Contacto | Transparente, texto/borda `#253F83` | Fundo/borda `#4469CA`, texto branco | Padding específico `.4rem 1.5rem` |
| ver casos — gráfico e web | Fundo/borda `#FF33EB`, texto branco | `#E500CF` | Padding global `1rem 3rem` |
| ver casos — redes e vídeo | Fundo/borda `#149DCC`, texto branco | `#0D6786` | Padding global `1rem 3rem` |
| ENVIAR | Transparente, texto/borda brancos | Fundo branco, texto `#333333` | Classe `btn-white-outline` |

Base: raio 3 px, borda 2 px, margem `.4rem .8rem`, transição `all .3s ease-in-out`. A classe global `btn-sm` define `.6rem 1.5rem`, substituída pela regra mais específica do header.

### Contato e campos

- Painel “Hablemos”: padding `2rem`, raio `.25rem` (4 px), sombra suave, fundo `#2DA186`.
- Campos: fundo branco, borda 1 px, raio `.25rem`, padding `.5rem 1rem`, altura mínima 40 px.
- Textarea: altura mínima 170 px.
- Grupos: margem inferior `1rem`; em desktop ≥992 px, padding lateral `.5rem`.
- Painel textual em mobile: margem inferior `2rem`.

### Rodapé

- Logo com altura `6rem` (96 px).
- Ícones sociais: `1.3rem` (20,8 px), brancos.
- Itens sociais: margem lateral `.5rem`; transição de opacidade `.2s linear`.
- Redes alinhadas à direita no desktop e centralizadas no mobile.
- Divisor: margem `1rem 0`, borda branca com opacidade 0,05.

## 7. Conteúdo integral visível por seção

A transcrição abaixo preserva o conteúdo em espanhol, inclusive grafia original. Quebras de linha e espaços foram normalizados. Texto oculto de configuração não é conteúdo editorial.

### menu2-30

Portfolio

Diseño de logotiposDiseño gráficoDiseño Web I UX / UIGestión Redes SocialesVideo MarketingDiseño Textil

Qué hacemos

Contacto

### header9-28

Diseño Gráfico

Diseño Web

Diseño Digital

Comunicación visual que lleva tu marca a otro nivel.

Tenemos las Ideas y la Experiencia.

Creamos Marcas Fuertes y Valiosas.

### content4-t

Qué Hacemos

Desarrollamos el Diseño y la Comunicación Visual Integral de tu marca desde el papel al ordenador y el móvil

### features8-1h

Diseño Gráfico

Logos, tarjetas, menúes, revistas, rótulos, proyectos editorales, diseño para camisetas o estampados textiles. Todo lo que respecta a diseño gráfico con resultados profesionales.

ver casos

Redes Sociales

Creamos contenido original e innovador para captar potenciales clientes que se enamoren de tu marca. Forjamos una relación de fidelidad para convertir a tus clientes en fans de tu marca.

ver casos

Diseño Web

Desarrollamos tu negocio en internet. Diseño Web responsive para obtener la mejor experiencia de usuario para tu sitio web. Diseño UX / UI. Sitios institucionales.

Shops online.

ver casos

Video Marketing

Le damos vida a tu marca y a tus productos con videos profesionales. Contamos historias que llegan al corazón y se convierten en éxitos con excelentes resultados!

ver casos

### extForm7-1c

Muchas gracias, te responderemos a la brevedad!

ENVIAR

Hablemos

Cuéntanos qué hace y qué necesita tu empresa y trabajemos juntos!

### footer1-b9

Servicios Gráficos

Branding

Diseño Gráfico

Diseño Textil

Servicios Digitales

Video, Producciones Audiovisuales

Diseño para Redes sociales

Diseño Web / Diseño UX I UI

Contacto

hola@quipopublicidad.com

+34658348686

+34658348626

© Copyright 2022 Quipo - All Rights Reserved

### footer6-9m

Contacto directo Flor y Carlos / +34658348686 / +34658348626

## 8. Navegação e destinos

Links relativos foram resolvidos sobre `https://quipopublicidad.com/`. A tabela é um inventário dos destinos no HTML, sem garantia de disponibilidade das páginas de destino.

| Texto ou função | Destino |
|---|---|
| Imagem / ícone sem texto | [index.html](https://quipopublicidad.com/index.html) |
| Portfolio | [disenoweb-webdesign-espana-calpe.html](https://quipopublicidad.com/disenoweb-webdesign-espana-calpe.html) |
| Diseño de logotipos | [Logotipos-diseno-logos-calpe.html](https://quipopublicidad.com/Logotipos-diseno-logos-calpe.html) |
| Diseño gráfico | [diseño-grafico-diseño-digital-calpe-espana.html](https://quipopublicidad.com/diseño-grafico-diseño-digital-calpe-espana.html) |
| Diseño Web I UX / UI | [disenoweb-webdesign-espana-calpe.html](https://quipopublicidad.com/disenoweb-webdesign-espana-calpe.html) |
| Gestión Redes Sociales | [contenido-redes-sociales-calpe.html](https://quipopublicidad.com/contenido-redes-sociales-calpe.html) |
| Video Marketing | [videos-publicitarios-institucionales-espana-calpe.html](https://quipopublicidad.com/videos-publicitarios-institucionales-espana-calpe.html) |
| Diseño Textil | [diseno-textil-camisetas.html](https://quipopublicidad.com/diseno-textil-camisetas.html) |
| Qué hacemos | [index.html#content4-t](https://quipopublicidad.com/index.html#content4-t) |
| Contacto | [index.html#extForm7-1c](https://quipopublicidad.com/index.html#extForm7-1c) |
| Imagem / ícone sem texto | [diseño-grafico-diseño-digital-calpe-espana.html](https://quipopublicidad.com/diseño-grafico-diseño-digital-calpe-espana.html) |
| ver casos | [diseño-grafico-diseño-digital-calpe-espana.html](https://quipopublicidad.com/diseño-grafico-diseño-digital-calpe-espana.html) |
| Imagem / ícone sem texto | [contenido-redes-sociales-calpe.html](https://quipopublicidad.com/contenido-redes-sociales-calpe.html) |
| ver casos | [contenido-redes-sociales-calpe.html](https://quipopublicidad.com/contenido-redes-sociales-calpe.html) |
| Imagem / ícone sem texto | [disenoweb-webdesign-espana-calpe.html](https://quipopublicidad.com/disenoweb-webdesign-espana-calpe.html) |
| ver casos | [disenoweb-webdesign-espana-calpe.html](https://quipopublicidad.com/disenoweb-webdesign-espana-calpe.html) |
| Imagem / ícone sem texto | [videos-publicitarios-institucionales-espana-calpe.html](https://quipopublicidad.com/videos-publicitarios-institucionales-espana-calpe.html) |
| ver casos | [videos-publicitarios-institucionales-espana-calpe.html](https://quipopublicidad.com/videos-publicitarios-institucionales-espana-calpe.html) |
| Imagem / ícone sem texto | [https://www.quipopublicidad.com](https://www.quipopublicidad.com) |
| Branding | [Logotipos-diseno-logos-calpe.html](https://quipopublicidad.com/Logotipos-diseno-logos-calpe.html) |
| Diseño Gráfico | [diseño-grafico-diseño-digital-calpe-espana.html](https://quipopublicidad.com/diseño-grafico-diseño-digital-calpe-espana.html) |
| Video, Producciones Audiovisuales | [videos-publicitarios-institucionales-espana-calpe.html](https://quipopublicidad.com/videos-publicitarios-institucionales-espana-calpe.html) |
| Diseño para Redes sociales | [contenido-redes-sociales-calpe.html](https://quipopublicidad.com/contenido-redes-sociales-calpe.html) |
| Diseño Web / Diseño UX I UI | [disenoweb-webdesign-espana-calpe.html](https://quipopublicidad.com/disenoweb-webdesign-espana-calpe.html) |
| Imagem / ícone sem texto | [https://www.instagram.com/quipopublicidad](https://www.instagram.com/quipopublicidad) |
| Imagem / ícone sem texto | [https://www.facebook.com/pages/quipopublicidad](https://www.facebook.com/pages/quipopublicidad) |
| Imagem / ícone sem texto | [https://www.youtube.com/channel/UCgeafQevDdQRcv7WpJExtdg](https://www.youtube.com/channel/UCgeafQevDdQRcv7WpJExtdg) |
| Imagem / ícone sem texto | [https://www.linkedin.com/company/quipopublicidad/](https://www.linkedin.com/company/quipopublicidad/) |

### Perfis sociais

- [Instagram — quipopublicidad](https://www.instagram.com/quipopublicidad)
- [Facebook — quipopublicidad](https://www.facebook.com/pages/quipopublicidad)
- [YouTube](https://www.youtube.com/channel/UCgeafQevDdQRcv7WpJExtdg)
- [LinkedIn — Quipo Publicidad](https://www.linkedin.com/company/quipopublicidad/)

Os telefones e o e-mail aparecem como texto no HTML, sem links `tel:` ou `mailto:`. Não há botão ou URL de WhatsApp no material fornecido. Os links sociais usam `target="_blank"`.

## 9. Imagens e iconografia

| Recurso | Caminho | Aplicação |
|---|---|---|
| Logo pequeno | [quipo-publicidad-2-122x122.png](https://quipopublicidad.com/assets/images/quipo-publicidad-2-122x122.png) | Favicon e header |
| Logo maior | [quipo-publicidad-2-192x192.png](https://quipopublicidad.com/assets/images/quipo-publicidad-2-192x192.png) | Rodapé |
| Capa | [cover-inside-1640x924.png](https://quipopublicidad.com/assets/images/cover-inside-1640x924.png) | Fundo da abertura |

As dimensões sugeridas pelos nomes dos arquivos não foram verificadas nos bytes das imagens. A família tipográfica usada dentro da logo não pode ser identificada pelo HTML; não deve ser confundida com as fontes da interface.

| Serviço / rede | Classe do ícone |
|---|---|
| Diseño Gráfico | `mbrib-website-theme` |
| Redes Sociales | `mbri-touch` |
| Diseño Web | `mbri-responsive` |
| Video Marketing | `mbri-video` |
| Instagram | `socicon-instagram` |
| Facebook | `socicon-facebook` |
| YouTube | `socicon-youtube` |
| LinkedIn | `socicon-linkedin` |

Bibliotecas: Mobirise Icons, Mobirise Icons Bold e Socicon. São fontes de ícones, não famílias para o texto editorial.

A imagem do header tem `alt="Mobirise"` e `title` vazio. A do rodapé tem `alt="Tiendas Online Calpe , Espana"` e `title="Cómo vender más, con QUIPO Publicidad"`.

## 10. Formulário e funcionamento declarado

| Item | Valor |
|---|---|
| Identificação | `data-form-title="contacto Quipo"` |
| Integração | `data-form-type="formoid"` e script Formoid |
| Método | POST |
| Action HTML | `https://mobirise.com/` |
| Nome | `firstname`, tipo `text`, placeholder `Nombre*`, obrigatório |
| E-mail | `email`, tipo `email`, placeholder `Email*`, obrigatório |
| Mensagem | `message`, textarea, placeholder `Deja tu mensaje*` |
| Envio | `ENVIAR`, botão `submit` |
| Confirmação | `Muchas gracias, te responderemos a la brevedad!` |
| Erro | Container de alerta presente, inicialmente vazio |

A mensagem tem asterisco no placeholder, mas não tem atributo `required` no HTML. Nome e e-mail têm `required`. Existe um campo oculto de configuração do Formoid com valor opaco; seu conteúdo não foi reproduzido como credencial ou contato e não permite identificar o destinatário real. O `action` é o fallback declarado; o processamento efetivo depende do JavaScript e não foi testado.

## 11. Tecnologia, scripts e comportamento

- HTML estático com estrutura e classes de Mobirise; o cabeçalho do CSS do tema menciona **Mobirise v4**.
- Meta generator sobrescrito como `quipo publicidad`.
- Bootstrap **4.5.0**, jQuery, Popper e Tether referenciados.
- Jarallax para o fundo com parallax.
- Smooth Scroll para navegação suave; scripts próprios de dropdown/navbar.
- Animate.css e ViewportChecker para animações ao entrar na área visível. O DOM contém `hidden animated` e um elemento com `fadeInUp`; não há confirmação de que todos os elementos usem o mesmo efeito.
- TouchSwipe incluído; sua presença não comprova a existência de carrossel nesta página.
- Scripts de cookies incluídos; o HTML não fornece o texto nem o estado final de um banner.
- Formoid para integração do formulário.
- Não há evidência no anexo de WordPress, React, Next.js, CMS, banco de dados ou painel administrativo.

### CSS referenciados, na ordem do HTML

- [assets/web/assets/mobirise-icons/mobirise-icons.css](https://quipopublicidad.com/assets/web/assets/mobirise-icons/mobirise-icons.css)
- [assets/web/assets/mobirise-icons-bold/mobirise-icons-bold.css](https://quipopublicidad.com/assets/web/assets/mobirise-icons-bold/mobirise-icons-bold.css)
- [assets/bootstrap/css/bootstrap.min.css](https://quipopublicidad.com/assets/bootstrap/css/bootstrap.min.css)
- [assets/bootstrap/css/bootstrap-grid.min.css](https://quipopublicidad.com/assets/bootstrap/css/bootstrap-grid.min.css)
- [assets/bootstrap/css/bootstrap-reboot.min.css](https://quipopublicidad.com/assets/bootstrap/css/bootstrap-reboot.min.css)
- [assets/socicon/css/styles.css](https://quipopublicidad.com/assets/socicon/css/styles.css)
- [assets/dropdown/css/style.css](https://quipopublicidad.com/assets/dropdown/css/style.css)
- [assets/animatecss/animate.min.css](https://quipopublicidad.com/assets/animatecss/animate.min.css)
- [assets/tether/tether.min.css](https://quipopublicidad.com/assets/tether/tether.min.css)
- [assets/theme/css/style.css](https://quipopublicidad.com/assets/theme/css/style.css)
- [assets/mobirise/css/mbr-additional.css](https://quipopublicidad.com/assets/mobirise/css/mbr-additional.css)

### Scripts externos referenciados, na ordem do HTML

- [https://www.googletagmanager.com/gtag/js?id=G-WKG2EZWHGX&cx=c&gtm=4e6bh1](https://www.googletagmanager.com/gtag/js?id=G-WKG2EZWHGX&cx=c&gtm=4e6bh1)
- [https://www.googletagmanager.com/gtag/js?id=UA-180557333-1&cx=c&gtm=4e6bh1](https://www.googletagmanager.com/gtag/js?id=UA-180557333-1&cx=c&gtm=4e6bh1)
- [https://www.googletagmanager.com/gtag/js?id=G-3VL205KB9C&cx=c&gtm=4e6bh1](https://www.googletagmanager.com/gtag/js?id=G-3VL205KB9C&cx=c&gtm=4e6bh1)
- [https://www.googletagmanager.com/gtag/js?id=UA-166539717-1](https://www.googletagmanager.com/gtag/js?id=UA-166539717-1)
- [https://www.googletagmanager.com/gtag/js?id=UA-180557333-1](https://www.googletagmanager.com/gtag/js?id=UA-180557333-1)
- [assets/web/assets/jquery/jquery.min.js](https://quipopublicidad.com/assets/web/assets/jquery/jquery.min.js)
- [assets/popper/popper.min.js](https://quipopublicidad.com/assets/popper/popper.min.js)
- [assets/bootstrap/js/bootstrap.min.js](https://quipopublicidad.com/assets/bootstrap/js/bootstrap.min.js)
- [assets/smoothscroll/smooth-scroll.js](https://quipopublicidad.com/assets/smoothscroll/smooth-scroll.js)
- [assets/dropdown/js/nav-dropdown.js](https://quipopublicidad.com/assets/dropdown/js/nav-dropdown.js)
- [assets/dropdown/js/navbar-dropdown.js](https://quipopublicidad.com/assets/dropdown/js/navbar-dropdown.js)
- [assets/web/assets/cookies-alert-plugin/cookies-alert-core.js](https://quipopublicidad.com/assets/web/assets/cookies-alert-plugin/cookies-alert-core.js)
- [assets/web/assets/cookies-alert-plugin/cookies-alert-script.js](https://quipopublicidad.com/assets/web/assets/cookies-alert-plugin/cookies-alert-script.js)
- [assets/viewportchecker/jquery.viewportchecker.js](https://quipopublicidad.com/assets/viewportchecker/jquery.viewportchecker.js)
- [assets/parallax/jarallax.min.js](https://quipopublicidad.com/assets/parallax/jarallax.min.js)
- [assets/touchswipe/jquery.touch-swipe.min.js](https://quipopublicidad.com/assets/touchswipe/jquery.touch-swipe.min.js)
- [assets/tether/tether.min.js](https://quipopublicidad.com/assets/tether/tether.min.js)
- [assets/theme/js/script.js](https://quipopublicidad.com/assets/theme/js/script.js)
- [assets/formoid/formoid.min.js](https://quipopublicidad.com/assets/formoid/formoid.min.js)

### Analytics

| Identificador | Evidência no HTML |
|---|---|
| `UA-166539717-1` | Script gtag e chamada explícita `gtag('config', ...)` |
| `UA-180557333-1` | Script gtag e chamada explícita `gtag('config', ...)`; aparece também em script carregado com parâmetros adicionais |
| `G-WKG2EZWHGX` | Referenciado em script gtag carregado |
| `G-3VL205KB9C` | Referenciado em script gtag carregado |

O código inicializa `window.dataLayer` e define a função `gtag`. Estes identificadores demonstram presença na captura, não recebimento de eventos, propriedade das contas ou funcionamento atual. O hostname `googletagmanager.com` é usado pelo gtag; não há ID de container `GTM-...` no HTML fornecido.

## 12. SEO e metadados

| Campo | Valor |
|---|---|
| Title | Diseño Gráfico QUIPO PUBLICIDAD, Calpe, Diseño web |
| Description | diseño gráfico, tiendas online, ecommerce, diseño web, gestion de redes sociales, video marketing |
| Charset | UTF-8 |
| Compatibilidade | X-UA-Compatible: IE=edge |
| Viewport | width=device-width, initial-scale=1, minimum-scale=1 |
| Generator | quipo publicidad |
| Favicon | assets/images/quipo-publicidad-2-122x122.png |
| H1 | Diseño Gráfico / Diseño Web / Diseño Digital |

Não foram encontrados no anexo: atributo `lang` no elemento `html`, canonical, metadados Open Graph/Twitter ou dados estruturados JSON-LD. Essa constatação se limita ao arquivo fornecido.

## 13. Elementos da captura que não pertencem à identidade do site

- `<plasmo-csui id="plasmo-inspector">`: elemento inserido por extensão.
- `.imageye-selected`: contorno preto e sombra de seleção da extensão; não é estilo da marca.
- `#bottomBar` com imagem `chrome-extension://.../icon_32.png`: controle da extensão, não CTA do site.
- `cz-shortcut-listen`: atributo de ambiente/extensão.
- `#jarallax-container-0` e `#jarallax-clip-0`: estrutura e medidas geradas pelo parallax para a viewport da captura; o comportamento é do site, mas seus valores posicionais não são tokens fixos de layout.

## 14. Tokens para reutilização

Os nomes abaixo foram organizados para reutilização; não existem como variáveis CSS no código original. Os valores vêm da extração.

```css
:root {
  --quipo-blue: #4469ca;
  --quipo-blue-hero: #5c7ed6;
  --quipo-pink-section: #fa3578;
  --quipo-pink-hero: #ff33a4;
  --quipo-magenta-button: #ff33eb;
  --quipo-magenta-hover: #e500cf;
  --quipo-cyan-button: #149dcc;
  --quipo-cyan-hover: #0d6786;
  --quipo-mint-section: #11deae;
  --quipo-green-panel: #2da186;
  --quipo-menu-link: #40afaa;
  --quipo-lime-icon: #f7ff23;
  --quipo-outline-blue: #253f83;
  --quipo-hamburger: #2d52b3;
  --quipo-field-text: #286a81;
  --quipo-field-border: #efefef;
  --quipo-field-border-active: #e8e8e8;
  --quipo-white: #ffffff;
  --quipo-font-body: 'Noto Sans JP', sans-serif;
  --quipo-font-heading: 'Rubik', sans-serif;
  --quipo-font-hero: 'Noto Sans JP', sans-serif;
  --quipo-radius-button: 3px;
  --quipo-radius-panel: .25rem;
  --quipo-panel-shadow: 0 0 30px rgba(115, 128, 157, .1);
  --quipo-button-transition: all .3s ease-in-out;
}
```

A variável sugerida `--quipo-font-body` representa os textos visíveis em `display-7`; o `body` original, sem classes específicas, usa Rubik. Não uniformizar títulos automaticamente: H1 e títulos dos cards usam Noto Sans JP, enquanto os títulos de seção usam Rubik.

## 15. Limites e pontos para uma reprodução fiel

- Preservar separadamente os três rosas, os verdes de seção/painel/links e os azuis de título/rodapé/botão.
- Usar os arquivos originais da logo; a tipografia da logo não foi identificada.
- Reproduzir o layout pela cascata CSS, não pelas medidas transitórias do Jarallax no DOM.
- O envio do formulário, consentimento de cookies e eventos de Analytics precisam de teste funcional próprio; esta extração não os valida.
- O material não fornece preços, CNPJ/NIF, endereço, horários, equipe completa, termos legais ou políticas de privacidade.
- Os textos originais contêm grafias como “editorales” e “menúes”; foram preservadas na transcrição.
- Não se deve assumir que as imagens ou textos das páginas internas foram incluídos neste documento.

## 16. Apêndice técnico — CSS original pertinente

Os blocos abaixo preservam os valores originais e condições de media queries para consulta técnica. O CSS personalizado foi recortado para manter regras globais e seletores das sete seções presentes no HTML. Regras globais podem contemplar componentes que não aparecem na página; sua inclusão não comprova uso. Repetições do arquivo original foram preservadas. O CSS do tema e da navegação é incluído integralmente como base; o Bootstrap está referenciado pela URL na seção de fontes.

### CSS personalizado: regras globais e seções da home

```css
@import url(https://fonts.googleapis.com/css?family=Noto+Sans+JP:100,300,400,500,700,900&display=swap);
@import url(https://fonts.googleapis.com/css?family=Rubik:300,300i,400,400i,500,500i,700,700i,900,900i&display=swap);





body {
  font-family: Rubik;
}

.display-1 {
  font-family: 'Noto Sans JP', sans-serif;
  font-size: 4.2rem;
  font-display: swap;
}

.display-1 > .mbr-iconfont {
  font-size: 6.72rem;
}

.display-2 {
  font-family: 'Rubik', sans-serif;
  font-size: 2.5rem;
  font-display: swap;
}

.display-2 > .mbr-iconfont {
  font-size: 4rem;
}

.display-4 {
  font-family: 'Noto Sans JP', sans-serif;
  font-size: 1.1rem;
  font-display: swap;
}

.display-4 > .mbr-iconfont {
  font-size: 1.76rem;
}

.display-5 {
  font-family: 'Noto Sans JP', sans-serif;
  font-size: 1.6rem;
  font-display: swap;
}

.display-5 > .mbr-iconfont {
  font-size: 2.4rem;
}

.display-7 {
  font-family: 'Noto Sans JP', sans-serif;
  font-size: 1.1rem;
  font-display: swap;
}

.display-7 > .mbr-iconfont {
  font-size: 1.6rem;
}

@media (max-width: 768px) {
.display-1 {
    font-size: 3.36rem;
    font-size: calc( 2.12rem + (4.2 - 2.12) * ((100vw - 20rem) / (48 - 20)));
    line-height: calc( 1.4 * (2.12rem + (4.2 - 2.12) * ((100vw - 20rem) / (48 - 20))));
  }

.display-2 {
    font-size: 2rem;
    font-size: calc( 1.525rem + (2.5 - 1.525) * ((100vw - 20rem) / (48 - 20)));
    line-height: calc( 1.4 * (1.525rem + (2.5 - 1.525) * ((100vw - 20rem) / (48 - 20))));
  }

.display-4 {
    font-size: 0.88rem;
    font-size: calc( 1.0350000000000001rem + (1.1 - 1.0350000000000001) * ((100vw - 20rem) / (48 - 20)));
    line-height: calc( 1.4 * (1.0350000000000001rem + (1.1 - 1.0350000000000001) * ((100vw - 20rem) / (48 - 20))));
  }

.display-5 {
    font-size: 1.2rem;
    font-size: calc( 1.175rem + (1.5 - 1.175) * ((100vw - 20rem) / (48 - 20)));
    line-height: calc( 1.4 * (1.175rem + (1.5 - 1.175) * ((100vw - 20rem) / (48 - 20))));
  }
}

.btn {
  padding: 1rem 3rem;
  border-radius: 3px;
}

.btn-sm {
  padding: 0.6rem 1.5rem;
  border-radius: 3px;
}

.btn-md {
  padding: 1rem 3rem;
  border-radius: 3px;
}

.btn-lg {
  padding: 1.2rem 3.2rem;
  border-radius: 3px;
}

.bg-primary {
  background-color: #149dcc !important;
}

.bg-success {
  background-color: #f7ed4a !important;
}

.bg-info {
  background-color: #4469ca !important;
}

.bg-warning {
  background-color: #ffffff !important;
}

.bg-danger {
  background-color: #ff33eb !important;
}

.btn-primary,
.btn-primary:active {
  background-color: #149dcc !important;
  border-color: #149dcc !important;
  color: #ffffff !important;
}

.btn-primary:hover,
.btn-primary:focus,
.btn-primary.focus,
.btn-primary.active {
  color: #ffffff !important;
  background-color: #0d6786 !important;
  border-color: #0d6786 !important;
}

.btn-primary.disabled,
.btn-primary:disabled {
  color: #ffffff !important;
  background-color: #0d6786 !important;
  border-color: #0d6786 !important;
}

.btn-secondary,
.btn-secondary:active {
  background-color: #22e1b5 !important;
  border-color: #22e1b5 !important;
  color: #ffffff !important;
}

.btn-secondary:hover,
.btn-secondary:focus,
.btn-secondary.focus,
.btn-secondary.active {
  color: #ffffff !important;
  background-color: #16a181 !important;
  border-color: #16a181 !important;
}

.btn-secondary.disabled,
.btn-secondary:disabled {
  color: #ffffff !important;
  background-color: #16a181 !important;
  border-color: #16a181 !important;
}

.btn-info,
.btn-info:active {
  background-color: #4469ca !important;
  border-color: #4469ca !important;
  color: #ffffff !important;
}

.btn-info:hover,
.btn-info:focus,
.btn-info.focus,
.btn-info.active {
  color: #ffffff !important;
  background-color: #2b4997 !important;
  border-color: #2b4997 !important;
}

.btn-info.disabled,
.btn-info:disabled {
  color: #ffffff !important;
  background-color: #2b4997 !important;
  border-color: #2b4997 !important;
}

.btn-success,
.btn-success:active {
  background-color: #f7ed4a !important;
  border-color: #f7ed4a !important;
  color: #3f3c03 !important;
}

.btn-success:hover,
.btn-success:focus,
.btn-success.focus,
.btn-success.active {
  color: #3f3c03 !important;
  background-color: #eadd0a !important;
  border-color: #eadd0a !important;
}

.btn-success.disabled,
.btn-success:disabled {
  color: #3f3c03 !important;
  background-color: #eadd0a !important;
  border-color: #eadd0a !important;
}

.btn-warning,
.btn-warning:active {
  background-color: #ffffff !important;
  border-color: #ffffff !important;
  color: #808080 !important;
}

.btn-warning:hover,
.btn-warning:focus,
.btn-warning.focus,
.btn-warning.active {
  color: #808080 !important;
  background-color: #d9d9d9 !important;
  border-color: #d9d9d9 !important;
}

.btn-warning.disabled,
.btn-warning:disabled {
  color: #808080 !important;
  background-color: #d9d9d9 !important;
  border-color: #d9d9d9 !important;
}

.btn-danger,
.btn-danger:active {
  background-color: #ff33eb !important;
  border-color: #ff33eb !important;
  color: #ffffff !important;
}

.btn-danger:hover,
.btn-danger:focus,
.btn-danger.focus,
.btn-danger.active {
  color: #ffffff !important;
  background-color: #e500cf !important;
  border-color: #e500cf !important;
}

.btn-danger.disabled,
.btn-danger:disabled {
  color: #ffffff !important;
  background-color: #e500cf !important;
  border-color: #e500cf !important;
}

.btn-white {
  color: #333333 !important;
}

.btn-white,
.btn-white:active {
  background-color: #ffffff !important;
  border-color: #ffffff !important;
  color: #808080 !important;
}

.btn-white:hover,
.btn-white:focus,
.btn-white.focus,
.btn-white.active {
  color: #808080 !important;
  background-color: #d9d9d9 !important;
  border-color: #d9d9d9 !important;
}

.btn-white.disabled,
.btn-white:disabled {
  color: #808080 !important;
  background-color: #d9d9d9 !important;
  border-color: #d9d9d9 !important;
}

.btn-black,
.btn-black:active {
  background-color: #333333 !important;
  border-color: #333333 !important;
  color: #ffffff !important;
}

.btn-black:hover,
.btn-black:focus,
.btn-black.focus,
.btn-black.active {
  color: #ffffff !important;
  background-color: #0d0d0d !important;
  border-color: #0d0d0d !important;
}

.btn-black.disabled,
.btn-black:disabled {
  color: #ffffff !important;
  background-color: #0d0d0d !important;
  border-color: #0d0d0d !important;
}

.btn-primary-outline,
.btn-primary-outline:active {
  background: none;
  border-color: #0b566f;
  color: #0b566f;
}

.btn-primary-outline:hover,
.btn-primary-outline:focus,
.btn-primary-outline.focus,
.btn-primary-outline.active {
  color: #ffffff;
  background-color: #149dcc;
  border-color: #149dcc;
}

.btn-primary-outline.disabled,
.btn-primary-outline:disabled {
  color: #ffffff !important;
  background-color: #149dcc !important;
  border-color: #149dcc !important;
}

.btn-secondary-outline,
.btn-secondary-outline:active {
  background: none;
  border-color: #138a6f;
  color: #138a6f;
}

.btn-secondary-outline:hover,
.btn-secondary-outline:focus,
.btn-secondary-outline.focus,
.btn-secondary-outline.active {
  color: #ffffff;
  background-color: #22e1b5;
  border-color: #22e1b5;
}

.btn-secondary-outline.disabled,
.btn-secondary-outline:disabled {
  color: #ffffff !important;
  background-color: #22e1b5 !important;
  border-color: #22e1b5 !important;
}

.btn-info-outline,
.btn-info-outline:active {
  background: none;
  border-color: #253f83;
  color: #253f83;
}

.btn-info-outline:hover,
.btn-info-outline:focus,
.btn-info-outline.focus,
.btn-info-outline.active {
  color: #ffffff;
  background-color: #4469ca;
  border-color: #4469ca;
}

.btn-info-outline.disabled,
.btn-info-outline:disabled {
  color: #ffffff !important;
  background-color: #4469ca !important;
  border-color: #4469ca !important;
}

.btn-success-outline,
.btn-success-outline:active {
  background: none;
  border-color: #d2c609;
  color: #d2c609;
}

.btn-success-outline:hover,
.btn-success-outline:focus,
.btn-success-outline.focus,
.btn-success-outline.active {
  color: #3f3c03;
  background-color: #f7ed4a;
  border-color: #f7ed4a;
}

.btn-success-outline.disabled,
.btn-success-outline:disabled {
  color: #3f3c03 !important;
  background-color: #f7ed4a !important;
  border-color: #f7ed4a !important;
}

.btn-warning-outline,
.btn-warning-outline:active {
  background: none;
  border-color: #cccccc;
  color: #cccccc;
}

.btn-warning-outline:hover,
.btn-warning-outline:focus,
.btn-warning-outline.focus,
.btn-warning-outline.active {
  color: #808080;
  background-color: #ffffff;
  border-color: #ffffff;
}

.btn-warning-outline.disabled,
.btn-warning-outline:disabled {
  color: #808080 !important;
  background-color: #ffffff !important;
  border-color: #ffffff !important;
}

.btn-danger-outline,
.btn-danger-outline:active {
  background: none;
  border-color: #cc00b8;
  color: #cc00b8;
}

.btn-danger-outline:hover,
.btn-danger-outline:focus,
.btn-danger-outline.focus,
.btn-danger-outline.active {
  color: #ffffff;
  background-color: #ff33eb;
  border-color: #ff33eb;
}

.btn-danger-outline.disabled,
.btn-danger-outline:disabled {
  color: #ffffff !important;
  background-color: #ff33eb !important;
  border-color: #ff33eb !important;
}

.btn-black-outline,
.btn-black-outline:active {
  background: none;
  border-color: #000000;
  color: #000000;
}

.btn-black-outline:hover,
.btn-black-outline:focus,
.btn-black-outline.focus,
.btn-black-outline.active {
  color: #ffffff;
  background-color: #333333;
  border-color: #333333;
}

.btn-black-outline.disabled,
.btn-black-outline:disabled {
  color: #ffffff !important;
  background-color: #333333 !important;
  border-color: #333333 !important;
}

.btn-white-outline,
.btn-white-outline:active,
.btn-white-outline.active {
  background: none;
  border-color: #ffffff;
  color: #ffffff;
}

.btn-white-outline:hover,
.btn-white-outline:focus,
.btn-white-outline.focus {
  color: #333333;
  background-color: #ffffff;
  border-color: #ffffff;
}

.text-primary {
  color: #149dcc !important;
}

.text-secondary {
  color: #40afaa !important;
}

.text-success {
  color: #f7ed4a !important;
}

.text-info {
  color: #4469ca !important;
}

.text-warning {
  color: #ffffff !important;
}

.text-danger {
  color: #ff33eb !important;
}

.text-white {
  color: #ffffff !important;
}

.text-black {
  color: #000000 !important;
}

a.text-primary:hover,
a.text-primary:focus {
  color: #0b566f !important;
}

a.text-secondary:hover,
a.text-secondary:focus {
  color: #138a6f !important;
}

a.text-success:hover,
a.text-success:focus {
  color: #d2c609 !important;
}

a.text-info:hover,
a.text-info:focus {
  color: #253f83 !important;
}

a.text-warning:hover,
a.text-warning:focus {
  color: #cccccc !important;
}

a.text-danger:hover,
a.text-danger:focus {
  color: #cc00b8 !important;
}

a.text-white:hover,
a.text-white:focus {
  color: #3af5c9 !important;
}

a.text-black:hover,
a.text-black:focus {
  color: #4d4d4d !important;
}

.alert-success {
  background-color: #70c770;
}

.alert-info {
  background-color: #4469ca;
}

.alert-warning {
  background-color: #ffffff;
}

.alert-danger {
  background-color: #ff33eb;
}

.mbr-section-btn a.btn:not(.btn-form) {
  border-radius: 100px;
}

.mbr-section-btn a.btn:not(.btn-form):hover,
.mbr-section-btn a.btn:not(.btn-form):focus {
  box-shadow: none !important;
}

.mbr-section-btn a.btn:not(.btn-form):hover,
.mbr-section-btn a.btn:not(.btn-form):focus {
  box-shadow: 0 10px 40px 0 rgba(0, 0, 0, 0.2) !important;
  -webkit-box-shadow: 0 10px 40px 0 rgba(0, 0, 0, 0.2) !important;
}

.mbr-gallery-filter li a {
  border-radius: 100px !important;
}

.mbr-gallery-filter li.active .btn {
  background-color: #149dcc;
  border-color: #149dcc;
  color: #ffffff;
}

.mbr-gallery-filter li.active .btn:focus {
  box-shadow: none;
}

.nav-tabs .nav-link {
  border-radius: 100px !important;
}

a,
a:hover {
  color: #149dcc;
}

.mbr-plan-header.bg-primary .mbr-plan-subtitle,
.mbr-plan-header.bg-primary .mbr-plan-price-desc {
  color: #b4e6f8;
}

.mbr-plan-header.bg-success .mbr-plan-subtitle,
.mbr-plan-header.bg-success .mbr-plan-price-desc {
  color: #ffffff;
}

.mbr-plan-header.bg-info .mbr-plan-subtitle,
.mbr-plan-header.bg-info .mbr-plan-price-desc {
  color: #e3e9f7;
}

.mbr-plan-header.bg-warning .mbr-plan-subtitle,
.mbr-plan-header.bg-warning .mbr-plan-price-desc {
  color: #ffffff;
}

.mbr-plan-header.bg-danger .mbr-plan-subtitle,
.mbr-plan-header.bg-danger .mbr-plan-price-desc {
  color: #ffffff;
}

.scrollToTop_wraper {
  display: none;
}

.form-control {
  font-family: 'Noto Sans JP', sans-serif;
  font-size: 1rem;
  font-display: swap;
}

.form-control > .mbr-iconfont {
  font-size: 1.6rem;
}

blockquote {
  border-color: #149dcc;
}

.mbr-form .btn {
  margin: .4rem 0;
}

.mbr-form .input-group-btn a.btn {
  border-radius: 100px !important;
}

.mbr-form .input-group-btn a.btn:hover {
  box-shadow: 0 10px 40px 0 rgba(0, 0, 0, 0.2);
}

.mbr-form .input-group-btn button[type="submit"] {
  border-radius: 100px !important;
  padding: 1rem 3rem;
}

.mbr-form .input-group-btn button[type="submit"]:hover {
  box-shadow: 0 10px 40px 0 rgba(0, 0, 0, 0.2);
}

@media (max-width: 767px) {
.btn {
    font-size: .75rem !important;
  }

.btn .mbr-iconfont {
    font-size: 1rem !important;
  }
}

.mbr-footer-content li::before,
.mbr-footer .mbr-contacts li::before {
  background: #149dcc;
}

.mbr-footer-content li a:hover,
.mbr-footer .mbr-contacts li a:hover {
  color: #149dcc;
}

.footer3 input[type="email"],
.footer4 input[type="email"] {
  border-radius: 100px !important;
}

.footer3 .input-group-btn a.btn,
.footer4 .input-group-btn a.btn {
  border-radius: 100px !important;
}

.footer3 .input-group-btn button[type="submit"],
.footer4 .input-group-btn button[type="submit"] {
  border-radius: 100px !important;
}

.header13 .form-inline input[type="email"],
.header14 .form-inline input[type="email"] {
  border-radius: 100px;
}

.header13 .form-inline input[type="text"],
.header14 .form-inline input[type="text"] {
  border-radius: 100px;
}

.header13 .form-inline input[type="tel"],
.header14 .form-inline input[type="tel"] {
  border-radius: 100px;
}

.header13 .form-inline a.btn,
.header14 .form-inline a.btn {
  border-radius: 100px;
}

.header13 .form-inline button,
.header14 .form-inline button {
  border-radius: 100px !important;
}

@media screen and (-ms-high-contrast: active), (-ms-high-contrast: none) {
.card-wrapper {
    flex: auto !important;
  }
}

.jq-selectbox li:hover,
.jq-selectbox li.selected {
  background-color: #149dcc;
  color: #ffffff;
}

.jq-selectbox .jq-selectbox__trigger-arrow,
.jq-number__spin.minus:after,
.jq-number__spin.plus:after {
  transition: 0.4s;
  border-top-color: currentColor;
  border-bottom-color: currentColor;
}

.jq-selectbox:hover .jq-selectbox__trigger-arrow,
.jq-number__spin.minus:hover:after,
.jq-number__spin.plus:hover:after {
  border-top-color: #149dcc;
  border-bottom-color: #149dcc;
}

.xdsoft_datetimepicker .xdsoft_calendar td.xdsoft_default,
.xdsoft_datetimepicker .xdsoft_calendar td.xdsoft_current,
.xdsoft_datetimepicker .xdsoft_timepicker .xdsoft_time_box > div > div.xdsoft_current {
  color: #ffffff !important;
  background-color: #149dcc !important;
  box-shadow: none !important;
}

.xdsoft_datetimepicker .xdsoft_calendar td:hover,
.xdsoft_datetimepicker .xdsoft_timepicker .xdsoft_time_box > div > div:hover {
  color: #000000 !important;
  background: #22e1b5 !important;
  box-shadow: none !important;
}

.lazy-bg {
  background-image: none !important;
}

.lazy-placeholder:not(section),
.lazy-none {
  display: block;
  position: relative;
  padding-bottom: 56.25%;
}

iframe.lazy-placeholder,
.lazy-placeholder:after {
  content: '';
  position: absolute;
  width: 100px;
  height: 100px;
  background: transparent no-repeat center;
  background-size: contain;
  top: 50%;
  left: 50%;
  transform: translateX(-50%) translateY(-50%);
  background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg width='32' height='32' viewBox='0 0 64 64' xmlns='http://www.w3.org/2000/svg' stroke='%23149dcc' %3e%3cg fill='none' fill-rule='evenodd'%3e%3cg transform='translate(16 16)' stroke-width='2'%3e%3ccircle stroke-opacity='.5' cx='16' cy='16' r='16'/%3e%3cpath d='M32 16c0-9.94-8.06-16-16-16'%3e%3canimateTransform attributeName='transform' type='rotate' from='0 16 16' to='360 16 16' dur='1s' repeatCount='indefinite'/%3e%3c/path%3e%3c/g%3e%3c/g%3e%3c/svg%3e");
}

section.lazy-placeholder:after {
  opacity: 0.3;
}

.cid-rXtBV8dXgF .navbar {
  background: #ffffff;
  transition: none;
  min-height: 77px;
  padding: .5rem 0;
}

.cid-rXtBV8dXgF .navbar-dropdown.bg-color.transparent.opened {
  background: #ffffff;
}

.cid-rXtBV8dXgF a {
  font-style: normal;
}

.cid-rXtBV8dXgF .nav-item span {
  padding-right: 0.4em;
  line-height: 0.5em;
  vertical-align: text-bottom;
  position: relative;
  text-decoration: none;
}

.cid-rXtBV8dXgF .nav-item a {
  display: -webkit-flex;
  align-items: center;
  justify-content: center;
  padding: 0.7rem 0 !important;
  margin: 0rem .65rem !important;
  -webkit-align-items: center;
  -webkit-justify-content: center;
}

.cid-rXtBV8dXgF .nav-item:focus,
.cid-rXtBV8dXgF .nav-link:focus {
  outline: none;
}

.cid-rXtBV8dXgF .btn {
  padding: 0.4rem 1.5rem;
  display: -webkit-inline-flex;
  align-items: center;
  -webkit-align-items: center;
}

.cid-rXtBV8dXgF .btn .mbr-iconfont {
  font-size: 1.6rem;
}

.cid-rXtBV8dXgF .menu-logo {
  margin-right: auto;
}

.cid-rXtBV8dXgF .menu-logo .navbar-brand {
  display: flex;
  margin-left: 5rem;
  padding: 0;
  transition: padding .2s;
  min-height: 3.8rem;
  -webkit-align-items: center;
  align-items: center;
}

.cid-rXtBV8dXgF .menu-logo .navbar-brand .navbar-caption-wrap {
  display: flex;
  -webkit-align-items: center;
  align-items: center;
  word-break: break-word;
  min-width: 7rem;
  margin: .3rem 0;
}

.cid-rXtBV8dXgF .menu-logo .navbar-brand .navbar-caption-wrap .navbar-caption {
  line-height: 1.2rem !important;
  padding-right: 2rem;
}

.cid-rXtBV8dXgF .menu-logo .navbar-brand .navbar-logo {
  font-size: 4rem;
  transition: font-size 0.25s;
}

.cid-rXtBV8dXgF .menu-logo .navbar-brand .navbar-logo img {
  display: flex;
}

.cid-rXtBV8dXgF .menu-logo .navbar-brand .navbar-logo .mbr-iconfont {
  transition: font-size 0.25s;
}

.cid-rXtBV8dXgF .menu-logo .navbar-brand .navbar-logo a {
  display: inline-flex;
}

.cid-rXtBV8dXgF .navbar-toggleable-sm .navbar-collapse {
  justify-content: flex-end;
  -webkit-justify-content: flex-end;
  padding-right: 5rem;
  width: auto;
}

.cid-rXtBV8dXgF .navbar-toggleable-sm .navbar-collapse .navbar-nav {
  flex-wrap: wrap;
  -webkit-flex-wrap: wrap;
  padding-left: 0;
}

.cid-rXtBV8dXgF .navbar-toggleable-sm .navbar-collapse .navbar-nav .nav-item {
  -webkit-align-self: center;
  align-self: center;
}

.cid-rXtBV8dXgF .navbar-toggleable-sm .navbar-collapse .navbar-buttons {
  padding-left: 0;
  padding-bottom: 0;
}

.cid-rXtBV8dXgF .dropdown .dropdown-menu {
  background: #ffffff;
  visibility: hidden;
  display: block;
  position: absolute;
  min-width: 5rem;
  padding-top: 1.4rem;
  padding-bottom: 1.4rem;
  text-align: left;
}

.cid-rXtBV8dXgF .dropdown .dropdown-menu .dropdown-item {
  width: auto;
  padding: 0.235em 1.5385em 0.235em 1.5385em !important;
}

.cid-rXtBV8dXgF .dropdown .dropdown-menu .dropdown-item::after {
  right: 0.5rem;
}

.cid-rXtBV8dXgF .dropdown .dropdown-menu .dropdown-submenu {
  margin: 0;
}

.cid-rXtBV8dXgF .dropdown.open > .dropdown-menu {
  visibility: visible;
}

.cid-rXtBV8dXgF .navbar-toggleable-sm.opened:after {
  position: absolute;
  width: 100vw;
  height: 100vh;
  content: '';
  background-color: rgba(0, 0, 0, 0.1);
  left: 0;
  bottom: 0;
  transform: translateY(100%);
  -webkit-transform: translateY(100%);
  z-index: 1000;
}

.cid-rXtBV8dXgF .navbar.navbar-short {
  min-height: 60px;
  transition: all .2s;
}

.cid-rXtBV8dXgF .navbar.navbar-short .navbar-toggler-right {
  top: 20px;
}

.cid-rXtBV8dXgF .navbar.navbar-short .navbar-logo a {
  font-size: 2.5rem !important;
  line-height: 2.5rem;
  transition: font-size 0.25s;
}

.cid-rXtBV8dXgF .navbar.navbar-short .navbar-logo a .mbr-iconfont {
  font-size: 2.5rem !important;
}

.cid-rXtBV8dXgF .navbar.navbar-short .navbar-logo a img {
  height: 3rem !important;
}

.cid-rXtBV8dXgF .navbar.navbar-short .navbar-brand {
  min-height: 3rem;
}

.cid-rXtBV8dXgF button.navbar-toggler {
  width: 31px;
  height: 18px;
  cursor: pointer;
  transition: all .2s;
  top: 1.5rem;
  right: 1rem;
}

.cid-rXtBV8dXgF button.navbar-toggler:focus {
  outline: none;
}

.cid-rXtBV8dXgF button.navbar-toggler .hamburger span {
  position: absolute;
  right: 0;
  width: 30px;
  height: 2px;
  border-right: 5px;
  background-color: #2d52b3;
}

.cid-rXtBV8dXgF button.navbar-toggler .hamburger span:nth-child(1) {
  top: 0;
  transition: all .2s;
}

.cid-rXtBV8dXgF button.navbar-toggler .hamburger span:nth-child(2) {
  top: 8px;
  transition: all .15s;
}

.cid-rXtBV8dXgF button.navbar-toggler .hamburger span:nth-child(3) {
  top: 8px;
  transition: all .15s;
}

.cid-rXtBV8dXgF button.navbar-toggler .hamburger span:nth-child(4) {
  top: 16px;
  transition: all .2s;
}

.cid-rXtBV8dXgF nav.opened .hamburger span:nth-child(1) {
  top: 8px;
  width: 0;
  opacity: 0;
  right: 50%;
  transition: all .2s;
}

.cid-rXtBV8dXgF nav.opened .hamburger span:nth-child(2) {
  -webkit-transform: rotate(45deg);
  transform: rotate(45deg);
  transition: all .25s;
}

.cid-rXtBV8dXgF nav.opened .hamburger span:nth-child(3) {
  -webkit-transform: rotate(-45deg);
  transform: rotate(-45deg);
  transition: all .25s;
}

.cid-rXtBV8dXgF nav.opened .hamburger span:nth-child(4) {
  top: 8px;
  width: 0;
  opacity: 0;
  right: 50%;
  transition: all .2s;
}

.cid-rXtBV8dXgF .collapsed.navbar-expand {
  flex-direction: column;
  -webkit-flex-direction: column;
}

.cid-rXtBV8dXgF .collapsed .btn {
  display: -webkit-flex;
}

.cid-rXtBV8dXgF .collapsed .navbar-collapse {
  display: none !important;
  padding-right: 0 !important;
}

.cid-rXtBV8dXgF .collapsed .navbar-collapse.collapsing,
.cid-rXtBV8dXgF .collapsed .navbar-collapse.show {
  display: block !important;
}

.cid-rXtBV8dXgF .collapsed .navbar-collapse.collapsing .navbar-nav,
.cid-rXtBV8dXgF .collapsed .navbar-collapse.show .navbar-nav {
  display: block;
  text-align: center;
}

.cid-rXtBV8dXgF .collapsed .navbar-collapse.collapsing .navbar-nav .nav-item,
.cid-rXtBV8dXgF .collapsed .navbar-collapse.show .navbar-nav .nav-item {
  clear: both;
}

.cid-rXtBV8dXgF .collapsed .navbar-collapse.collapsing .navbar-buttons,
.cid-rXtBV8dXgF .collapsed .navbar-collapse.show .navbar-buttons {
  text-align: center;
}

.cid-rXtBV8dXgF .collapsed .navbar-collapse.collapsing .navbar-buttons:last-child,
.cid-rXtBV8dXgF .collapsed .navbar-collapse.show .navbar-buttons:last-child {
  margin-bottom: 1rem;
}

@media (min-width: 1024px) {
.cid-rXtBV8dXgF .collapsed:not(.navbar-short) .navbar-collapse {
    max-height: calc(98.5vh - 5.1rem);
  }
}

.cid-rXtBV8dXgF .collapsed button.navbar-toggler {
  display: block;
}

.cid-rXtBV8dXgF .collapsed .navbar-brand {
  margin-left: 1rem !important;
}

.cid-rXtBV8dXgF .collapsed .navbar-toggleable-sm {
  flex-direction: column;
  -webkit-flex-direction: column;
}

.cid-rXtBV8dXgF .collapsed .dropdown .dropdown-menu {
  width: 100%;
  text-align: center;
  position: relative;
  opacity: 0;
  overflow: hidden;
  display: block;
  height: 0;
  visibility: hidden;
  padding: 0;
  transition-duration: .5s;
  transition-property: opacity,padding,height;
}

.cid-rXtBV8dXgF .collapsed .dropdown.open > .dropdown-menu {
  position: relative;
  opacity: 1;
  height: auto;
  padding: 1.4rem 0;
  visibility: visible;
}

.cid-rXtBV8dXgF .collapsed .dropdown .dropdown-submenu {
  left: 0;
  text-align: center;
  width: 100%;
}

.cid-rXtBV8dXgF .collapsed .dropdown .dropdown-toggle[data-toggle="dropdown-submenu"]::after {
  margin-top: 0;
  position: inherit;
  right: 0;
  top: 50%;
  display: inline-block;
  width: 0;
  height: 0;
  margin-left: .3em;
  vertical-align: middle;
  content: "";
  border-top: .30em solid;
  border-right: .30em solid transparent;
  border-left: .30em solid transparent;
}

@media (max-width: 1023px) {
.cid-rXtBV8dXgF.navbar-expand {
    flex-direction: column;
    -webkit-flex-direction: column;
  }

.cid-rXtBV8dXgF img {
    height: 3.8rem !important;
  }

.cid-rXtBV8dXgF .btn {
    display: -webkit-flex;
  }

.cid-rXtBV8dXgF button.navbar-toggler {
    display: block;
  }

.cid-rXtBV8dXgF .navbar-brand {
    margin-left: 1rem !important;
  }

.cid-rXtBV8dXgF .navbar-toggleable-sm {
    flex-direction: column;
    -webkit-flex-direction: column;
  }

.cid-rXtBV8dXgF .navbar-collapse {
    display: none !important;
    padding-right: 0 !important;
  }

.cid-rXtBV8dXgF .navbar-collapse.collapsing,
  .cid-rXtBV8dXgF .navbar-collapse.show {
    display: block !important;
  }

.cid-rXtBV8dXgF .navbar-collapse.collapsing .navbar-nav,
  .cid-rXtBV8dXgF .navbar-collapse.show .navbar-nav {
    display: block;
    text-align: center;
  }

.cid-rXtBV8dXgF .navbar-collapse.collapsing .navbar-nav .nav-item,
  .cid-rXtBV8dXgF .navbar-collapse.show .navbar-nav .nav-item {
    clear: both;
  }

.cid-rXtBV8dXgF .navbar-collapse.collapsing .navbar-buttons,
  .cid-rXtBV8dXgF .navbar-collapse.show .navbar-buttons {
    text-align: center;
  }

.cid-rXtBV8dXgF .navbar-collapse.collapsing .navbar-buttons:last-child,
  .cid-rXtBV8dXgF .navbar-collapse.show .navbar-buttons:last-child {
    margin-bottom: 1rem;
  }

.cid-rXtBV8dXgF .dropdown .dropdown-menu {
    width: 100%;
    text-align: center;
    position: relative;
    opacity: 0;
    overflow: hidden;
    display: block;
    height: 0;
    visibility: hidden;
    padding: 0;
    transition-duration: .5s;
    transition-property: opacity,padding,height;
  }

.cid-rXtBV8dXgF .dropdown.open > .dropdown-menu {
    position: relative;
    opacity: 1;
    height: auto;
    padding: 1.4rem 0;
    visibility: visible;
  }

.cid-rXtBV8dXgF .dropdown .dropdown-submenu {
    left: 0;
    text-align: center;
    width: 100%;
  }

.cid-rXtBV8dXgF .dropdown .dropdown-toggle[data-toggle="dropdown-submenu"]::after {
    margin-top: 0;
    position: inherit;
    right: 0;
    top: 50%;
    display: inline-block;
    width: 0;
    height: 0;
    margin-left: .3em;
    vertical-align: middle;
    content: "";
    border-top: .30em solid;
    border-right: .30em solid transparent;
    border-left: .30em solid transparent;
  }
}

@media (min-width: 767px) {
.cid-rXtBV8dXgF .menu-logo {
    flex-shrink: 0;
    -webkit-flex-shrink: 0;
  }
}

.cid-rXtBV8dXgF .navbar-collapse {
  flex-basis: auto;
  -webkit-flex-basis: auto;
}

.cid-rXtBV8dXgF .nav-link:hover,
.cid-rXtBV8dXgF .dropdown-item:hover {
  color: #4469ca !important;
}

.cid-rXmx2khKG7 {
  background-image: url("../../../assets/images/cover-inside-1640x924.png");
}

.cid-rXmx2khKG7 h1 {
  color: #616161;
}

.cid-rXmx2khKG7 h2,
.cid-rXmx2khKG7 h3,
.cid-rXmx2khKG7 p {
  color: #767676;
}

.cid-rXmx2khKG7 .mbr-section-subtitle {
  font-style: italic;
}

.cid-rXmx2khKG7 H1 {
  color: #5c7ed6;
  text-align: left;
}

.cid-rXmx2khKG7 H3 {
  color: #5c7ed6;
  text-align: left;
}

.cid-rXmx2khKG7 .mbr-text,
.cid-rXmx2khKG7 .mbr-section-btn {
  color: #ff33a4;
  text-align: left;
}

.cid-rWZ30R2uuz {
  padding-top: 75px;
  padding-bottom: 60px;
  background-color: #fa3578;
}

.cid-rWZ30R2uuz .mbr-section-subtitle {
  color: #ffffff;
}

.cid-rWZ30R2uuz H2 {
  color: #ffffff;
}

.cid-rX5mSU3H78 {
  padding-top: 0px;
  padding-bottom: 90px;
  background-color: #fa3578;
}

.cid-rX5mSU3H78 h4 {
  font-weight: 500;
  color: #ffffff;
}

.cid-rX5mSU3H78 p {
  color: #ffffff;
}

.cid-rX5mSU3H78 .card {
  margin-bottom: 2rem;
}

.cid-rX5mSU3H78 .card-img {
  border-radius: 0;
  padding: 2rem 2rem 0 2rem;
}

.cid-rX5mSU3H78 .card-img span {
  font-size: 100px;
  color: #ffffff;
}

.cid-rX5mSU3H78 .card-box {
  padding-bottom: 2rem;
}

.cid-rX5mSU3H78 .card-box .card-title {
  margin: 0;
  padding: 2rem 2rem 0 2rem;
}

.cid-rX5mSU3H78 .card-box .mbr-text {
  margin-bottom: 0;
  padding: 2rem 2rem 0 2rem;
}

.cid-rX5mSU3H78 .card-box .mbr-section-btn {
  padding-top: 1rem;
}

.cid-rX5mSU3H78 .card-box .mbr-section-btn a {
  margin-top: 1rem;
  margin-bottom: 0;
}

.cid-rX5mSU3H78 .card-title,
.cid-rX5mSU3H78 .card-img {
  color: #ffffff;
}

.cid-rX5mSU3H78 P {
  color: #ffffff;
}

.cid-rX4vVI2RcT {
  padding-top: 90px;
  padding-bottom: 90px;
  background-color: #11deae;
}

.cid-rX4vVI2RcT .row {
  -webkit-justify-content: flex-end;
  justify-content: flex-end;
  -webkit-align-items: stretch;
  align-items: stretch;
}

.cid-rX4vVI2RcT .content-panel {
  padding: 2rem;
  background-color: #2da186;
  border-radius: .25rem;
  overflow: hidden;
  -webkit-box-shadow: 0px 0px 30px rgba(115, 128, 157, 0.1);
  box-shadow: 0px 0px 30px rgba(115, 128, 157, 0.1);
}

@media (min-width: 992px) {
.cid-rX4vVI2RcT .form-group,
  .cid-rX4vVI2RcT .input-group-btn {
    padding-left: .5rem;
    padding-right: .5rem;
  }
}

.cid-rX4vVI2RcT .form-control {
  min-height: 40px;
  padding: .5rem 1rem;
  background-color: #ffffff;
  border: 1px solid #efefef;
  color: #286a81;
  border-radius: .25rem;
  font-size: 1rem;
  line-height: 1.43;
}

.cid-rX4vVI2RcT .form-control:focus,
.cid-rX4vVI2RcT .form-control:hover {
  border: 1px solid #e8e8e8;
  background-color: #ffffff;
}

.cid-rX4vVI2RcT textarea.form-control {
  min-height: 170px;
}

.cid-rX4vVI2RcT .form-group {
  margin-bottom: 1rem;
}

.cid-rX4vVI2RcT input::-webkit-input-placeholder,
.cid-rX4vVI2RcT textarea::-webkit-input-placeholder {
  color: #286a81;
}

.cid-rX4vVI2RcT input:-moz-placeholder,
.cid-rX4vVI2RcT textarea:-moz-placeholder {
  color: #286a81;
}

.cid-rX4vVI2RcT .jq-selectbox li,
.cid-rX4vVI2RcT .jq-selectbox li {
  background-color: #ffffff;
  color: #000000;
}

.cid-rX4vVI2RcT .jq-selectbox li:hover,
.cid-rX4vVI2RcT .jq-selectbox li.selected {
  background-color: #ffffff;
  color: #000000;
}

.cid-rX4vVI2RcT .jq-selectbox:hover .jq-selectbox__trigger-arrow {
  border-top-color: #ffffff;
}

.cid-rX4vVI2RcT .jq-selectbox .jq-selectbox__trigger-arrow {
  border-top-color: #ffffff;
}

@media (max-width: 768px) {
.cid-rX4vVI2RcT .main-row {
    -webkit-flex-direction: column-reverse;
    flex-direction: column-reverse;
  }

.cid-rX4vVI2RcT .text-block {
    margin-bottom: 2rem;
  }
}

.cid-rX4vVI2RcT .mbr-section-title {
  color: #ffffff;
}

.cid-rX4vVI2RcT .content-block {
  color: #ffffff;
}

.cid-sWyXZTi1Sz {
  padding-top: 60px;
  padding-bottom: 60px;
  background-color: #4469ca;
}

@media (max-width: 767px) {
.cid-sWyXZTi1Sz .content {
    text-align: center;
  }

.cid-sWyXZTi1Sz .content > div:not(:last-child) {
    margin-bottom: 2rem;
  }
}

@media (max-width: 767px) {
.cid-sWyXZTi1Sz .media-wrap {
    margin-bottom: 1rem;
  }
}

.cid-sWyXZTi1Sz .media-wrap .mbr-iconfont-logo {
  font-size: 7.5rem;
  color: #f36;
}

.cid-sWyXZTi1Sz .media-wrap img {
  height: 6rem;
}

@media (max-width: 767px) {
.cid-sWyXZTi1Sz .footer-lower .copyright {
    margin-bottom: 1rem;
    text-align: center;
  }
}

.cid-sWyXZTi1Sz .footer-lower hr {
  margin: 1rem 0;
  border-color: #fff;
  opacity: .05;
}

.cid-sWyXZTi1Sz .footer-lower .social-list {
  padding-left: 0;
  margin-bottom: 0;
  list-style: none;
  display: flex;
  -webkit-flex-wrap: wrap;
  flex-wrap: wrap;
  -webkit-justify-content: flex-end;
  justify-content: flex-end;
}

.cid-sWyXZTi1Sz .footer-lower .social-list .mbr-iconfont-social {
  font-size: 1.3rem;
  color: #fff;
}

.cid-sWyXZTi1Sz .footer-lower .social-list .soc-item {
  margin: 0 .5rem;
}

.cid-sWyXZTi1Sz .footer-lower .social-list a {
  margin: 0;
  opacity: .5;
  -webkit-transition: .2s linear;
  transition: .2s linear;
}

.cid-sWyXZTi1Sz .footer-lower .social-list a:hover {
  opacity: 1;
}

@media (max-width: 767px) {
.cid-sWyXZTi1Sz .footer-lower .social-list {
    -webkit-justify-content: center;
    justify-content: center;
  }
}

.cid-smDtIkaEEg {
  padding-top: 30px;
  padding-bottom: 30px;
  background-color: #ffffff;
}

.cid-smDtIkaEEg .media-container-row .mbr-text {
  color: #4469ca;
}

.cid-smDtIkaEEg {
  padding-top: 30px;
  padding-bottom: 30px;
  background-color: #ffffff;
}

.cid-smDtIkaEEg .media-container-row .mbr-text {
  color: #4469ca;
}

.cid-smDtIkaEEg {
  padding-top: 30px;
  padding-bottom: 30px;
  background-color: #ffffff;
}

.cid-smDtIkaEEg .media-container-row .mbr-text {
  color: #4469ca;
}

.cid-smDtIkaEEg {
  padding-top: 30px;
  padding-bottom: 30px;
  background-color: #ffffff;
}

.cid-smDtIkaEEg .media-container-row .mbr-text {
  color: #4469ca;
}

.cid-smDtIkaEEg {
  padding-top: 30px;
  padding-bottom: 30px;
  background-color: #ffffff;
}

.cid-smDtIkaEEg .media-container-row .mbr-text {
  color: #4469ca;
}

.cid-smDtIkaEEg {
  padding-top: 30px;
  padding-bottom: 30px;
  background-color: #ffffff;
}

.cid-smDtIkaEEg .media-container-row .mbr-text {
  color: #4469ca;
}

.cid-smDtIkaEEg {
  padding-top: 30px;
  padding-bottom: 30px;
  background-color: #ffffff;
}

.cid-smDtIkaEEg .media-container-row .mbr-text {
  color: #4469ca;
}
```

### CSS base do tema Mobirise

```css
/*!
 * Mobirise v4 theme (https://mobirise.com/)
 * Copyright 2017 Mobirise
 */

.form-control:focus {
  box-shadow: none;
}

:focus {
  outline: none;
}

body {
  font-style: normal;
  line-height: 1.5;
}

section,
.container,
.container-fluid {
  position: relative;
  word-wrap: break-word;
}

a.mbr-iconfont:hover {
  text-decoration: none;
}

.article .lead p,
.article .lead ul,
.article .lead ol,
.article .lead pre,
.article .lead blockquote {
  margin-bottom: 0;
}

ul,
ol,
pre,
blockquote {
  margin-bottom: 2.3125rem;
}

pre {
  background: #f4f4f4;
  padding: 10px 24px;
  white-space: pre-wrap;
}

.inactive {
  -webkit-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
  user-select: none;
  pointer-events: none;
  -webkit-user-drag: none;
  user-drag: none;
}

.mbr-section__comments .row {
  justify-content: center;
  -webkit-justify-content: center;
}

a {
  font-style: normal;
  font-weight: 400;
  cursor: pointer;
}

a, a:hover {
  text-decoration: none;
}

figure {
  margin-bottom: 0;
}

body {
  color: #232323;
}

h1,
h2,
h3,
h4,
h5,
h6,
.h1,
.h2,
.h3,
.h4,
.h5,
.h6,
.display-1,
.display-2,
.display-3,
.display-4 {
  line-height: 1;
  word-break: break-word;
  word-wrap: break-word;
}

.mbr-section-title {
  font-style: normal;
  line-height: 1.2;
}

.mbr-section-subtitle {
  line-height: 1.3;
}

.mbr-text {
  font-style: normal;
  line-height: 1.6;
}

b,
strong {
  font-weight: bold;
}

blockquote {
  padding: 10px 0 10px 20px;
  position: relative;
  border-left: 2px solid;
  border-color: #ff3366;
}

input:-webkit-autofill, input:-webkit-autofill:hover, input:-webkit-autofill:focus, input:-webkit-autofill:active {
  transition-delay: 9999s;
  transition-property: background-color, color;
}

textarea[type='hidden'] {
  display: none;
}

body {
  position: relative;
}

section {
  background-position: 50% 50%;
  background-repeat: no-repeat;
  background-size: cover;
}

section .mbr-background-video,
section .mbr-background-video-preview {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  top: 0;
}

.hidden {
  visibility: hidden;
}

.mbr-z-index20 {
  z-index: 20;
}

/*! Base colors */
.mbr-white {
  color: #ffffff;
}

.mbr-black {
  color: #000000;
}

.mbr-bg-white {
  background-color: #ffffff;
}

.mbr-bg-black {
  background-color: #000000;
}

/*! Text-aligns */
.align-left {
  text-align: left;
}

.align-center {
  text-align: center;
}

.align-right {
  text-align: right;
}

@media (max-width: 767px) {
  .align-left,
  .align-center,
  .align-right,
  .mbr-section-btn,
  .mbr-section-title {
    text-align: center;
  }
}

/*! Font-weight  */
.mbr-light {
  font-weight: 300;
}

.mbr-regular {
  font-weight: 400;
}

.mbr-semibold {
  font-weight: 500;
}

.mbr-bold {
  font-weight: 700;
}

/*! Media  */
.media-size-item {
  -moz-flex: 1 1 auto;
  -o-flex: 1 1 auto;
  flex: 1 1 auto;
}

.media-content {
  flex-basis: 100%;
}

.media-container-row {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: center;
  align-content: center;
  align-items: start;
}

.media-container-row .media-size-item {
  width: 400px;
}

.media-container-column {
  display: flex;
  flex-direction: column;
  flex-wrap: wrap;
  justify-content: center;
  align-content: center;
  align-items: stretch;
}

.media-container-column > * {
  width: 100%;
}

@media (min-width: 992px) {
  .media-container-row {
    flex-wrap: nowrap;
  }
}

figure {
  overflow: hidden;
}

figure[mbr-media-size] {
  transition: width 0.1s;
}

.mbr-figure img,
.mbr-figure iframe {
  display: block;
  width: 100%;
}

.card {
  background-color: transparent;
  border: none;
}

.card-box {
  width: 100%;
}

.card-img {
  text-align: center;
  flex-shrink: 0;
  -webkit-flex-shrink: 0;
}

.media {
  max-width: 100%;
  margin: 0 auto;
}

.mbr-figure {
  -ms-grid-row-align: center;
  align-self: center;
}

.media-container > div {
  max-width: 100%;
}

.mbr-figure img,
.card-img img {
  width: 100%;
}

@media (max-width: 991px) {
  .media-size-item {
    width: auto !important;
  }
  .media {
    width: auto;
  }
  .mbr-figure {
    width: 100% !important;
  }
}

/*! Buttons */
.btn {
  font-weight: 500;
  border-width: 2px;
  font-style: normal;
  letter-spacing: 1px;
  margin: .4rem .8rem;
  white-space: normal;
  transition: all .3s ease-in-out;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  word-break: break-word;
  -webkit-align-items: center;
  -webkit-justify-content: center;
  display: -webkit-inline-flex;
}

.btn-sm {
  font-weight: 500;
  letter-spacing: 1px;
  transition: all .3s ease-in-out;
}

.btn-md {
  font-weight: 500;
  letter-spacing: 1px;
  margin: .4rem .8rem !important;
  transition: all .3s ease-in-out;
}

.btn-lg {
  font-weight: 500;
  letter-spacing: 1px;
  margin: .4rem .8rem !important;
  transition: all .3s ease-in-out;
}

.mbr-section-btn {
  margin-left: -0.25rem;
  margin-right: -0.25rem;
  font-size: 0;
}

nav .mbr-section-btn {
  margin-left: 0rem;
  margin-right: 0rem;
}

.btn-form {
  border-radius: 0;
}

.btn-form:hover {
  cursor: pointer;
}

/*! Btn icon margin */
.btn .mbr-iconfont,
.btn.btn-sm .mbr-iconfont {
  cursor: pointer;
  margin-right: 0.5rem;
}

.btn.btn-md .mbr-iconfont,
.btn.btn-md .mbr-iconfont {
  margin-right: 0.8rem;
}

.mbr-regular {
  font-weight: 400;
}

.mbr-semibold {
  font-weight: 500;
}

.mbr-bold {
  font-weight: 700;
}

[type='submit'] {
  -webkit-appearance: none;
}

/*! Full-screen */
.mbr-fullscreen .mbr-overlay {
  min-height: 100vh;
}

.mbr-fullscreen {
  display: flex;
  display: -moz-flex;
  display: -ms-flex;
  display: -o-flex;
  align-items: center;
  -webkit-align-items: center;
  min-height: 100vh;
  padding-top: 3rem;
  padding-bottom: 3rem;
}

/*! Map */
.map {
  height: 25rem;
  position: relative;
}

.map iframe {
  width: 100%;
  height: 100%;
}

.mbr-overlay {
  background-color: #000;
  bottom: 0;
  left: 0;
  opacity: .5;
  position: absolute;
  right: 0;
  top: 0;
  z-index: 0;
  pointer-events: none;
}

/* Form */
blockquote {
  font-style: italic;
  padding: 10px 0 10px 20px;
  font-size: 1.09rem;
  position: relative;
  border-width: 3px;
}

.form-control {
  background-color: #f5f5f5;
  box-shadow: none;
  color: #565656;
  line-height: 1.43;
  min-height: 3.5em;
  padding: 1.07em .5em;
}

.form-control, .form-control:focus {
  border: 1px solid #e8e8e8;
}

.form-active .form-control:invalid {
  border-color: red;
}

.form-control-label {
  position: relative;
  cursor: pointer;
  margin-bottom: .357em;
  padding: 0;
}

.alert {
  color: #ffffff;
  border-radius: 0;
  border: 0;
  font-size: .875rem;
  line-height: 1.5;
  margin-bottom: 1.875rem;
  padding: 1.25rem;
  position: relative;
}

.alert.alert-form::after {
  background-color: inherit;
  bottom: -7px;
  content: "";
  display: block;
  height: 14px;
  left: 50%;
  margin-left: -7px;
  position: absolute;
  transform: rotate(45deg);
  width: 14px;
  -webkit-transform: rotate(45deg);
}

.form-asterisk {
  font-family: initial;
  position: absolute;
  top: -2px;
  font-weight: normal;
}

/*! Scroll to top arrow */
#scrollToTop a i:before {
  content: '';
  position: absolute;
  height: 40%;
  top: 25%;
  background: #fff;
  width: 2px;
  left: calc(50% - 1px);
}

#scrollToTop a i:after {
  content: '';
  position: absolute;
  display: block;
  border-top: 2px solid #fff;
  border-right: 2px solid #fff;
  width: 40%;
  height: 40%;
  left: 30%;
  bottom: 30%;
  transform: rotate(135deg);
  -webkit-transform: rotate(135deg);
}

.mbr-arrow-up {
  bottom: 25px;
  right: 90px;
  position: fixed;
  text-align: right;
  z-index: 5000;
  color: #ffffff;
  font-size: 32px;
  transform: rotate(180deg);
  -webkit-transform: rotate(180deg);
}

.mbr-arrow-up a {
  background: rgba(0, 0, 0, 0.2);
  border-radius: 3px;
  color: #fff;
  display: inline-block;
  height: 60px;
  width: 60px;
  outline-style: none !important;
  position: relative;
  text-decoration: none;
  transition: all 0.3s ease-in-out;
  cursor: pointer;
  text-align: center;
}

.mbr-arrow-up a:hover {
  background-color: rgba(0, 0, 0, 0.4);
}

.mbr-arrow-up a i {
  line-height: 60px;
}

.mbr-arrow-up-icon {
  display: block;
  color: #fff;
}

.mbr-arrow-up-icon::before {
  content: '\203a';
  display: inline-block;
  font-family: serif;
  font-size: 32px;
  line-height: 1;
  font-style: normal;
  position: relative;
  top: 6px;
  left: -4px;
  -webkit-transform: rotate(-90deg);
  transform: rotate(-90deg);
}

/*! Arrow Down */
.mbr-arrow {
  position: absolute;
  bottom: 45px;
  left: 50%;
  width: 60px;
  height: 60px;
  cursor: pointer;
  background-color: rgba(80, 80, 80, 0.5);
  border-radius: 50%;
  -webkit-transform: translateX(-50%);
  transform: translateX(-50%);
}

.mbr-arrow > a {
  display: inline-block;
  text-decoration: none;
  outline-style: none;
  -webkit-animation: arrowdown 1.7s ease-in-out infinite;
  animation: arrowdown 1.7s ease-in-out infinite;
}

.mbr-arrow > a > i {
  position: absolute;
  top: -2px;
  left: 15px;
  font-size: 2rem;
}

@keyframes arrowdown {
  0% {
    transform: translateY(0px);
    -webkit-transform: translateY(0px);
  }
  50% {
    transform: translateY(-5px);
    -webkit-transform: translateY(-5px);
  }
  100% {
    transform: translateY(0px);
    -webkit-transform: translateY(0px);
  }
}

@-webkit-keyframes arrowdown {
  0% {
    transform: translateY(0px);
    -webkit-transform: translateY(0px);
  }
  50% {
    transform: translateY(-5px);
    -webkit-transform: translateY(-5px);
  }
  100% {
    transform: translateY(0px);
    -webkit-transform: translateY(0px);
  }
}

@media (max-width: 500px) {
  .mbr-arrow-up {
    left: 50%;
    right: auto;
    transform: translateX(-50%) rotate(180deg);
    -webkit-transform: translateX(-50%) rotate(180deg);
  }
}

/*Gradients animation*/
@keyframes gradient-animation {
  from {
    background-position: 0% 100%;
    -webkit-animation-timing-function: ease-in-out;
            animation-timing-function: ease-in-out;
  }
  to {
    background-position: 100% 0%;
    -webkit-animation-timing-function: ease-in-out;
            animation-timing-function: ease-in-out;
  }
}

@-webkit-keyframes gradient-animation {
  from {
    background-position: 0% 100%;
    -webkit-animation-timing-function: ease-in-out;
            animation-timing-function: ease-in-out;
  }
  to {
    background-position: 100% 0%;
    -webkit-animation-timing-function: ease-in-out;
            animation-timing-function: ease-in-out;
  }
}

.bg-gradient {
  background-size: 200% 200%;
  animation: gradient-animation 5s infinite alternate;
  -webkit-animation: gradient-animation 5s infinite alternate;
}

.menu .navbar-brand {
  display: -webkit-flex;
}

.menu .navbar-brand span {
  display: flex;
  display: -webkit-flex;
}

.menu .navbar-brand .navbar-caption-wrap {
  display: -webkit-flex;
}

.menu .navbar-brand .navbar-logo img {
  display: -webkit-flex;
}

@media (min-width: 768px) and (max-width: 1023px) {
  .menu .navbar-toggleable-sm .navbar-nav {
    display: -ms-flexbox;
  }
}

@media (max-width: 1023px) {
  .menu .navbar-collapse {
    max-height: 93.5vh;
  }
  .menu .navbar-collapse.show {
    overflow: auto;
  }
}

@media (min-width: 1024px) {
  .menu .navbar-nav.nav-dropdown {
    display: -webkit-flex;
  }
  .menu .navbar-toggleable-sm .navbar-collapse {
    display: -webkit-flex !important;
  }
  .menu .collapsed .navbar-collapse {
    max-height: 93.5vh;
  }
  .menu .collapsed .navbar-collapse.show {
    overflow: auto;
  }
}

@media (max-width: 767px) {
  .menu .navbar-collapse {
    max-height: 80vh;
  }
}

/* Others*/
.note-check a[data-value=Rubik] {
  font-style: normal;
}

.mbr-arrow a {
  color: #ffffff;
}

@media (max-width: 767px) {
  .mbr-arrow {
    display: none;
  }
}

.navbar {
  display: -webkit-flex;
  -webkit-flex-wrap: wrap;
  -webkit-align-items: center;
  -webkit-justify-content: space-between;
}

.navbar-collapse {
  -webkit-flex-basis: 100%;
  -webkit-flex-grow: 1;
  -webkit-align-items: center;
}

.nav-dropdown .link {
  padding: 0.667em 1.667em !important;
  margin: 0 !important;
}

.nav {
  display: -webkit-flex;
  -webkit-flex-wrap: wrap;
}

.row {
  display: -webkit-flex;
  -webkit-flex-wrap: wrap;
}

.justify-content-center {
  -webkit-justify-content: center;
}

.form-inline {
  display: -webkit-flex;
  -webkit-align-items: center;
}

.card-wrapper {
  -webkit-flex: 1;
}

.carousel-control {
  z-index: 10;
  display: -webkit-flex;
  -webkit-align-items: center;
  -webkit-justify-content: center;
}

.carousel-controls {
  display: -webkit-flex;
}

.media {
  display: -webkit-flex;
}

.form-group:focus {
  outline: none;
}

.jq-selectbox__select {
  padding: 1.07em 0.5em;
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
}

.jq-selectbox__dropdown {
  position: absolute;
  top: 100%;
  left: 0 !important;
  width: 100% !important;
}

.jq-selectbox__trigger-arrow {
  -webkit-transform: translateY(-50%);
          transform: translateY(-50%);
}

.jq-selectbox li {
  padding: 1.07em 0.5em;
}

input[type='range'] {
  padding-left: 0 !important;
  padding-right: 0 !important;
}

.modal-dialog,
.modal-content {
  height: 100%;
}

.modal-dialog .carousel-inner {
  height: calc(100vh - 1.75rem);
}

@media (max-width: 575px) {
  .modal-dialog .carousel-inner {
    height: calc(100vh - 1rem);
  }
}

.carousel-item {
  text-align: center;
}

.carousel-item img {
  margin: auto;
}

.navbar-toggler {
  align-self: flex-start;
  padding: 0.25rem 0.75rem;
  font-size: 1.25rem;
  line-height: 1;
  background: transparent;
  border: 1px solid transparent;
  border-radius: 0.25rem;
}

.navbar-toggler:focus,
.navbar-toggler:hover {
  text-decoration: none;
}

.navbar-toggler-icon {
  display: inline-block;
  width: 1.5em;
  height: 1.5em;
  vertical-align: middle;
  content: '';
  background: no-repeat center center;
  background-size: 100% 100%;
}

.navbar-toggler-left {
  position: absolute;
  left: 1rem;
}

.navbar-toggler-right {
  position: absolute;
  right: 1rem;
}

@media (max-width: 575px) {
  .navbar-toggleable .navbar-nav .dropdown-menu {
    position: static;
    float: none;
  }
  .navbar-toggleable > .container {
    padding-right: 0;
    padding-left: 0;
  }
}

@media (min-width: 576px) {
  .navbar-toggleable {
    flex-direction: row;
    flex-wrap: nowrap;
    align-items: center;
  }
  .navbar-toggleable .navbar-nav {
    flex-direction: row;
  }
  .navbar-toggleable .navbar-nav .nav-link {
    padding-right: 0.5rem;
    padding-left: 0.5rem;
  }
  .navbar-toggleable > .container {
    display: flex;
    flex-wrap: nowrap;
    align-items: center;
  }
  .navbar-toggleable .navbar-collapse {
    display: flex !important;
    width: 100%;
  }
  .navbar-toggleable .navbar-toggler {
    display: none;
  }
}

@media (max-width: 767px) {
  .navbar-toggleable-sm .navbar-nav .dropdown-menu {
    position: static;
    float: none;
  }
  .navbar-toggleable-sm > .container {
    padding-right: 0;
    padding-left: 0;
  }
}

@media (min-width: 768px) {
  .navbar-toggleable-sm {
    flex-direction: row;
    flex-wrap: nowrap;
    align-items: center;
  }
  .navbar-toggleable-sm .navbar-nav {
    flex-direction: row;
  }
  .navbar-toggleable-sm .navbar-nav .nav-link {
    padding-right: 0.5rem;
    padding-left: 0.5rem;
  }
  .navbar-toggleable-sm > .container {
    display: flex;
    flex-wrap: nowrap;
    align-items: center;
  }
  .navbar-toggleable-sm .navbar-collapse {
    display: none;
    width: 100%;
  }
  .navbar-toggleable-sm .navbar-toggler {
    display: none;
  }
}

@media (max-width: 1023px) {
  .navbar-toggleable-md .navbar-nav .dropdown-menu {
    position: static;
    float: none;
  }
  .navbar-toggleable-md > .container {
    padding-right: 0;
    padding-left: 0;
  }
}

@media (min-width: 1024px) {
  .navbar-toggleable-md {
    flex-direction: row;
    flex-wrap: nowrap;
    align-items: center;
  }
  .navbar-toggleable-md .navbar-nav {
    flex-direction: row;
  }
  .navbar-toggleable-md .navbar-nav .nav-link {
    padding-right: 0.5rem;
    padding-left: 0.5rem;
  }
  .navbar-toggleable-md > .container {
    display: flex;
    flex-wrap: nowrap;
    align-items: center;
  }
  .navbar-toggleable-md .navbar-collapse {
    display: flex !important;
    width: 100%;
  }
  .navbar-toggleable-md .navbar-toggler {
    display: none;
  }
}

@media (max-width: 1199px) {
  .navbar-toggleable-lg .navbar-nav .dropdown-menu {
    position: static;
    float: none;
  }
  .navbar-toggleable-lg > .container {
    padding-right: 0;
    padding-left: 0;
  }
}

@media (min-width: 1200px) {
  .navbar-toggleable-lg {
    flex-direction: row;
    flex-wrap: nowrap;
    align-items: center;
  }
  .navbar-toggleable-lg .navbar-nav {
    flex-direction: row;
  }
  .navbar-toggleable-lg .navbar-nav .nav-link {
    padding-right: 0.5rem;
    padding-left: 0.5rem;
  }
  .navbar-toggleable-lg > .container {
    display: flex;
    flex-wrap: nowrap;
    align-items: center;
  }
  .navbar-toggleable-lg .navbar-collapse {
    display: flex !important;
    width: 100%;
  }
  .navbar-toggleable-lg .navbar-toggler {
    display: none;
  }
}

.navbar-toggleable-xl {
  flex-direction: row;
  flex-wrap: nowrap;
  align-items: center;
}

.navbar-toggleable-xl .navbar-nav .dropdown-menu {
  position: static;
  float: none;
}

.navbar-toggleable-xl > .container {
  padding-right: 0;
  padding-left: 0;
}

.navbar-toggleable-xl .navbar-nav {
  flex-direction: row;
}

.navbar-toggleable-xl .navbar-nav .nav-link {
  padding-right: 0.5rem;
  padding-left: 0.5rem;
}

.navbar-toggleable-xl > .container {
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
}

.navbar-toggleable-xl .navbar-collapse {
  display: flex !important;
  width: 100%;
}

.navbar-toggleable-xl .navbar-toggler {
  display: none;
}

.card-img {
  width: auto;
}

.menu .navbar.collapsed:not(.beta-menu) {
  flex-direction: column;
}

.carousel-item.active,
.carousel-item-next,
.carousel-item-prev {
  display: flex;
}

.note-air-layout .dropup .dropdown-menu,
.note-air-layout .navbar-fixed-bottom .dropdown .dropdown-menu {
  bottom: initial !important;
}

html,
body {
  height: auto;
  min-height: 100vh;
}

.dropup .dropdown-toggle::after {
  display: none;
}

```

### CSS de navegação/dropdown

```css
.navbar-dropdown {
  left: 0;
  padding: 0;
  position: absolute;
  right: 0;
  top: 0;
  transition: all 0.45s ease;
  z-index: 1030;
  background: #282828; }
  .navbar-dropdown .navbar-logo {
    margin-right: 0.8rem;
    transition: margin 0.3s ease-in-out;
    vertical-align: middle; }
    .navbar-dropdown .navbar-logo img {
      height: 3.125rem;
      transition: all 0.3s ease-in-out; }
    .navbar-dropdown .navbar-logo.mbr-iconfont {
      font-size: 3.125rem;
      line-height: 3.125rem; }
  .navbar-dropdown .navbar-caption {
    font-weight: 700;
    white-space: normal;
    vertical-align: -4px;
    line-height: 3.125rem !important; }
    .navbar-dropdown .navbar-caption, .navbar-dropdown .navbar-caption:hover {
      color: inherit;
      text-decoration: none; }
  .navbar-dropdown .mbr-iconfont + .navbar-caption {
    vertical-align: -1px; }
  .navbar-dropdown.navbar-fixed-top {
    position: fixed; }
  .navbar-dropdown .navbar-brand span {
    vertical-align: -4px; }
  .navbar-dropdown.bg-color.transparent {
    background: white; }
  .navbar-dropdown.navbar-short .navbar-brand {
    padding: 0.625rem 0; }
    .navbar-dropdown.navbar-short .navbar-brand span {
      vertical-align: -1px; }
  .navbar-dropdown.navbar-short .navbar-caption {
    line-height: 2.375rem !important;
    vertical-align: -2px; }
  .navbar-dropdown.navbar-short .navbar-logo {
    margin-right: 0.5rem; }
    .navbar-dropdown.navbar-short .navbar-logo img {
      height: 2.375rem; }
    .navbar-dropdown.navbar-short .navbar-logo.mbr-iconfont {
      font-size: 2.375rem;
      line-height: 2.375rem; }
  .navbar-dropdown.navbar-short .mbr-table-cell {
    height: 3.625rem; }
  .navbar-dropdown .navbar-close {
    left: 0.6875rem;
    position: fixed;
    top: 0.75rem;
    z-index: 1000; }
  .navbar-dropdown .hamburger-icon {
    content: "";
    display: inline-block;
    vertical-align: middle;
    width: 16px;
    -webkit-box-shadow: 0 -6px 0 1px #282828,0 0 0 1px #282828,0 6px 0 1px #282828;
    -moz-box-shadow: 0 -6px 0 1px #282828,0 0 0 1px #282828,0 6px 0 1px #282828;
    box-shadow: 0 -6px 0 1px #282828,0 0 0 1px #282828,0 6px 0 1px #282828; }

.dropdown-menu .dropdown-toggle[data-toggle="dropdown-submenu"]::after {
  border-bottom: 0.35em solid transparent;
  border-left: 0.35em solid;
  border-right: 0;
  border-top: 0.35em solid transparent;
  margin-left: 0.3rem; }

.dropdown-menu .dropdown-item:focus {
  outline: 0; }

.nav-dropdown {
  font-size: 0.75rem;
  font-weight: 500;
  height: auto !important; }
  .nav-dropdown .nav-btn {
    padding-left: 1rem; }
  .nav-dropdown .link {
    margin: .667em 1.667em;
    font-weight: 500;
    padding: 0;
    transition: color .2s ease-in-out; }
    .nav-dropdown .link.dropdown-toggle {
      margin-right: 2.583em; }
      .nav-dropdown .link.dropdown-toggle::after {
        margin-left: .25rem;
        border-top: 0.35em solid;
        border-right: 0.35em solid transparent;
        border-left: 0.35em solid transparent;
        border-bottom: 0; }
      .nav-dropdown .link.dropdown-toggle[aria-expanded="true"] {
        margin: 0;
        padding: 0.667em 3.263em  0.667em 1.667em; }
  .nav-dropdown .link::after,
  .nav-dropdown .dropdown-item::after {
    color: inherit; }
  .nav-dropdown .btn {
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0;
    margin-bottom: 0;
    padding-left: 1.25rem;
    padding-right: 1.25rem; }
  .nav-dropdown .dropdown-menu {
    border-radius: 0;
    border: 0;
    left: 0;
    margin: 0;
    padding-bottom: 1.25rem;
    padding-top: 1.25rem;
    position: relative; }
  .nav-dropdown .dropdown-submenu {
    margin-left: 0.125rem;
    top: 0; }
  .nav-dropdown .dropdown-item {
    font-weight: 500;
    line-height: 2;
    padding: 0.3846em 4.615em 0.3846em 1.5385em;
    position: relative;
    transition: color .2s ease-in-out, background-color .2s ease-in-out; }
    .nav-dropdown .dropdown-item::after {
      margin-top: -0.3077em;
      position: absolute;
      right: 1.1538em;
      top: 50%; }
    .nav-dropdown .dropdown-item:focus, .nav-dropdown .dropdown-item:hover {
      background: none; }

@media (max-width: 767px) {
  .nav-dropdown.navbar-toggleable-sm {
    bottom: 0;
    display: none;
    left: 0;
    overflow-x: hidden;
    position: fixed;
    top: 0;
    transform: translateX(-100%);
    -ms-transform: translateX(-100%);
    -webkit-transform: translateX(-100%);
    width: 18.75rem;
    z-index: 999; } }
.nav-dropdown.navbar-toggleable-xl {
  bottom: 0;
  display: none;
  left: 0;
  overflow-x: hidden;
  position: fixed;
  top: 0;
  transform: translateX(-100%);
  -ms-transform: translateX(-100%);
  -webkit-transform: translateX(-100%);
  width: 18.75rem;
  z-index: 999; }

.nav-dropdown-sm {
  display: block !important;
  overflow-x: hidden;
  overflow: auto;
  padding-top: 3.875rem; }
  .nav-dropdown-sm::after {
    content: "";
    display: block;
    height: 3rem;
    width: 100%; }
  .nav-dropdown-sm.collapse.in ~ .navbar-close {
    display: block !important; }
  .nav-dropdown-sm.collapsing, .nav-dropdown-sm.collapse.in {
    transform: translateX(0);
    -ms-transform: translateX(0);
    -webkit-transform: translateX(0);
    transition: all 0.25s ease-out;
    -webkit-transition: all 0.25s ease-out;
    background: #282828; }
  .nav-dropdown-sm.collapsing[aria-expanded="false"] {
    transform: translateX(-100%);
    -ms-transform: translateX(-100%);
    -webkit-transform: translateX(-100%); }
  .nav-dropdown-sm .nav-item {
    display: block;
    margin-left: 0 !important;
    padding-left: 0; }
  .nav-dropdown-sm .link,
  .nav-dropdown-sm .dropdown-item {
    border-top: 1px dotted rgba(255, 255, 255, 0.1);
    font-size: 0.8125rem;
    line-height: 1.6;
    margin: 0 !important;
    padding: 0.875rem 2.4rem 0.875rem 1.5625rem !important;
    position: relative;
    white-space: normal; }
    .nav-dropdown-sm .link:focus, .nav-dropdown-sm .link:hover,
    .nav-dropdown-sm .dropdown-item:focus,
    .nav-dropdown-sm .dropdown-item:hover {
      background: rgba(0, 0, 0, 0.2) !important;
      color: #c0a375; }
  .nav-dropdown-sm .nav-btn {
    position: relative;
    padding: 1.5625rem 1.5625rem 0 1.5625rem; }
    .nav-dropdown-sm .nav-btn::before {
      border-top: 1px dotted rgba(255, 255, 255, 0.1);
      content: "";
      left: 0;
      position: absolute;
      top: 0;
      width: 100%; }
    .nav-dropdown-sm .nav-btn + .nav-btn {
      padding-top: 0.625rem; }
      .nav-dropdown-sm .nav-btn + .nav-btn::before {
        display: none; }
  .nav-dropdown-sm .btn {
    padding: 0.625rem 0; }
  .nav-dropdown-sm .dropdown-toggle[data-toggle="dropdown-submenu"]::after {
    margin-left: .25rem;
    border-top: 0.35em solid;
    border-right: 0.35em solid transparent;
    border-left: 0.35em solid transparent;
    border-bottom: 0; }
  .nav-dropdown-sm .dropdown-toggle[data-toggle="dropdown-submenu"][aria-expanded="true"]::after {
    border-top: 0;
    border-right: 0.35em solid transparent;
    border-left: 0.35em solid transparent;
    border-bottom: 0.35em solid; }
  .nav-dropdown-sm .dropdown-menu {
    margin: 0;
    padding: 0;
    position: relative;
    top: 0;
    left: 0;
    width: 100%;
    border: 0;
    float: none;
    border-radius: 0;
    background: none; }
  .nav-dropdown-sm .dropdown-submenu {
    left: 100%;
    margin-left: 0.125rem;
    margin-top: -1.25rem;
    top: 0; }

.navbar-toggleable-sm .nav-dropdown .dropdown-menu {
  position: absolute; }

.navbar-toggleable-sm .nav-dropdown .dropdown-submenu {
  left: 100%;
  margin-left: 0.125rem;
  margin-top: -1.25rem;
  top: 0; }

.navbar-toggleable-sm.opened .nav-dropdown .dropdown-menu {
  position: relative; }

.navbar-toggleable-sm.opened .nav-dropdown .dropdown-submenu {
  left: 0;
  margin-left: 00rem;
  margin-top: 0rem;
  top: 0; }

.is-builder .nav-dropdown.collapsing {
  transition: none !important; }

/*# sourceMappingURL=style.css.map */

```

## 17. Rastreabilidade

SHA-256 do HTML fornecido: `2e64571b4908fa2ed1117e39dda743c670242ca16122644a5cc9138ba8205afa`.

As fontes CSS externas foram obtidas em 29/11/2026. Conteúdo editorial e estrutura vêm do anexo; estilos e medidas adicionais vêm das folhas externas indicadas. As variáveis da seção 14 são uma organização proposta dos valores encontrados.

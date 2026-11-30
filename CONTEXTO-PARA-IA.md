# Continuidade — QUIPO

Data da cópia: 30/11/2026.

## Objetivo e direção visual

Criar a home da QUIPO com base em uma referência editorial: tipografia sem serifa muito grande, espaço em branco, texto preto e cinza e detalhes geométricos. A referência COSKA orienta o hero; a identidade e as informações públicas são da QUIPO. A referência Macmillan orienta o portfólio, mas os trabalhos exibidos são os arquivos fornecidos pelo usuário.

## Ordem da página

Cabeçalho → hero → portfólio web → estúdio → serviços → contato/rodapé.

O portfólio foi incluído depois do pedido inicial para ignorar o ZIP. A solicitação mais recente voltou a pedir uma cópia completa para outra IA, destinada a `C:\hd\QUIPO`.

## Tipografia e cores da implementação

A implementação atual usa famílias de sistema (Arial/sans-serif e monoespaçada nas informações do portfólio), sem arquivos de fontes externos. `style.css` é a fonte definitiva dos tamanhos, espaçamentos e breakpoints. A fonte Parafina da referência não foi fornecida e não é incluída.

| Uso | Cor |
| --- | --- |
| Fundo principal | #FFFFFF |
| Preto estrutural | #111111 |
| Grafismo rosa vivo | #FB326E |
| Grafismo magenta | #DF3588 |
| Grafismo turquesa | #00C0A1 |
| Grafismo azul | #4C60A6 |
| Grafismo roxo | #7A53A7 |
| Grafismo amarelo | #FFEF00 |
| Portfólio West Scout | #DCFF36 |
| Portfólio Escuela de Peluquería | #F3AACD |
| Portfólio Adamatik | #42D5BD |
| Portfólio Aubone | #7A8ED6 |

O PNG da logo preserva suas cores originais; não recolorir automaticamente.

## Projetos e imagens

- West Scout: west-scout, west-scout-detail, west-scout-shop.
- Escuela de Peluquería: peluqueria, peluqueria-detail, peluqueria-mobile.
- Adamatik: adamatik, adamatik-detail.
- Aubone: aubone, aubone-detail.

Todos com extensão `.webp` em `assets/work/`. São imagens otimizadas dos arquivos fornecidos. A galeria permite visualizar a imagem completa.

## Último ajuste

Corrigido o recorte do círculo: ele pode atravessar os 12px de moldura do desktop (8px no mobile), sem depender de aumentar z-index. Removido `rotate(-2deg)` do hover; permanece apenas ampliação. Conferência visual desktop realizada após o ajuste.

## Conteúdo e limites

A home apresenta o estúdio Flor y Carlos e seus serviços. Contatos usados: hola@quipopublicidad.com, +34 658 348 686 e +34 658 348 626. Conferir no HTML antes de atualizar qualquer dado.

Menu mobile, serviços expansíveis, navegação de portfólio e galeria estão implementados. Não há CMS, painel administrativo, banco de dados ou envio de formulário. Não pressupor essas funções como prontas.

## Referências

`docs/Identidade-Original-QUIPO.md` documenta a extração do site original; contém estilos antigos e serve como referência histórica, não substitui o CSS atual. `docs/referencias/` contém as imagens fornecidas pelo usuário. A imagem do ajuste do círculo representa o problema anterior, já corrigido no código.

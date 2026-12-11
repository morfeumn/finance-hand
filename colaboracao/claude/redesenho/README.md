# Redesenho da Visão geral e de Emendas no celular · Claude

Este redesenho segue o próximo passo proposto na [crítica do comparativo](../critica-comparativo-mobile.md), que foi aprovado pelo Hugo em 10/12/2026. Ele vale só no celular (até 760 px). No computador nada muda, exceto a logo.

## Três regras

1. **O contexto fica no cabeçalho, e não no corpo da página.** Unidade e período aparecem num chip logo abaixo da logo ("Jacarezinho · Até dez/2026"). Ao tocar no chip, abrem os dois seletores. No app original (00:03), a unidade também ficava num chip no cabeçalho. Com isso, o saldo e o total de emendas sobem cerca de 100 a 250 px.
2. **Cada tela tem um valor em destaque.** Na Visão geral, é o saldo. Em Emendas, é o total, ao lado do percentual empenhado em anel, com os estágios numa linha abaixo, como no original (00:43). O Detalhe de emenda segue o mesmo padrão.
3. **Os ícones decorativos saem.** Os cartões com ícone foram trocados por números rotulados. As abas Todas, Individual, Bancada e Anos anteriores voltam a ficar visíveis, no lugar do menu suspenso.

Mudanças menores:

- A aba ativa usa azul claro, no lugar do verde-limão.
- O Detalhe de emenda volta a mostrar a fonte do recurso e o código da ação.
- O rótulo do saldo usa o mesmo nome do chip ("Jacarezinho"), para não criar um terceiro nome para o município.

## Comparação

As capturas do app original e do Codex vieram de `colaboracao/codex/comparativo-mobile/capturas/`, que hoje está no histórico do Git (commit `ea05148`).

- [Visão geral](inicio.png)
- [Emendas](emendas.png)
- [Detalhe de emenda](emenda-detalhe.png)

## Logo

- O cabeçalho do celular já usava a assinatura branca de `logos/branco`.
- Agora a barra lateral do computador usa a versão clara (`marca/finance-hand-assinatura-claude-clara.svg`).
- O favicon e o ícone do app (`marca/favicon.svg`, `marca/app-icone-180.png`) vêm de `logos/cor-em-teste`.

## Limites

- Os dados continuam fictícios e não são os da gravação. Na comparação, os números mudam junto com o desenho.
- Testei em 320 e 390 px com o Chromium: troca de aba, busca, chip e troca de unidade. Não testei no iPhone.
- As outras 15 telas continuam com os seletores no corpo da página. Para levar o padrão a elas, basta acrescentar a rota em `headerContextScreens` (`interface.js`) e revisar a tela.

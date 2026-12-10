# Etapa 01 · Contexto do saldo na Visão geral

**Pergunta:** na primeira leitura, é possível saber de qual unidade e de qual data é o valor exibido?

| Evidência | O que se vê |
| --- | --- |
| 00:03 | O cartão identifica “Recursos livres”, exibe o valor negativo em destaque e sinaliza “Déficit”. “Jacarezinho” aparece no cabeçalho. O cartão não mostra uma data de referência. |
| 00:07 | O seletor “Ver o painel de” distingue Município das secretarias. Os valores do seletor estão sob o rótulo “Saldo disponível de cada um”. |

[Recortes da gravação](../referencias/etapa-01-evidencia.png)

## Proposta em discussão

Acrescentar uma linha de apoio no cartão, junto ao nome do indicador e ao valor. Exemplo de redação com referência a confirmar: **Município inteiro · posição em [data de referência]**.

- **UX:** deixar explícito a que unidade o número se refere ajuda a reconhecer o contexto sem reabrir o seletor. [Reconhecimento em vez de memorização, Nielsen Norman Group](https://www.nngroup.com/articles/ten-usability-heuristics/#toc-6-recognition-rather-than-recall-6)
- **UI:** agrupar unidade, data e valor no mesmo cartão usa a proximidade para vincular essas informações. O número recebe o maior destaque. [Princípio da proximidade, Nielsen Norman Group](https://www.nngroup.com/articles/gestalt-proximity/)

[Comparação visual do cartão](etapa-01-comparacao-cartao.png). A data é ilustrativa e a unidade deve se referir ao valor mostrado.

## Pontos a confirmar

- Se a mudança de unidade no seletor altera o indicador “Recursos livres”.
- Qual é a data de posição do indicador. Uma data de atualização da tela pode ter outro significado.

A gravação sustenta uma hipótese de usabilidade. Para avaliar a proposta, peça a uma pessoa usuária que identifique a unidade e a data do saldo com o seletor fechado.

## Protótipo da Visão geral

- **Contexto do saldo.** O cartão mostra unidade e data de posição. Os filtros atualizam o valor e o contexto juntos no protótipo. A regra é simulada até a equipe confirmar o comportamento do aplicativo.
- **Leitura do orçamento.** Orçamento, empenhado e saldo disponível têm rótulos próprios. O gráfico mantém a legenda com valores para que a leitura possa ser feita pelo texto.
- **Pendências.** O risco de déficit aparece no cartão do saldo. No bloco Pontos de atenção, a pessoa pode abrir a fila e consultar os alertas do recorte.
- **Identidade.** Aplicar o letreiro aprovado e testar azul-petróleo com apoio verde. A paleta é proposta visual para a avaliação desta tela.
- **Verificação.** Em 320, 390 e 1440 px, foram conferidos os recortes, a alteração do valor, a ocultação, o estado sem pendências e o acesso a Mais, ao detalhe do saldo e a Alertas.

[Abrir o protótipo](../../index.html)

## Refinamento visual no celular

- **Cabeçalho e saldo.** Cabeçalho escuro e superfícies planas. Saíram o grafismo curvo e o ícone decorativo do cartão de saldo. O espaço liberado reforça a leitura do nome, do contexto e do valor. A ação de ocultar valores continua disponível. [Hierarquia visual, Nielsen Norman Group](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/)
- **Faixa de indicadores.** Orçamento, empenhado e saldo disponível passaram a dividir uma superfície. Divisões finas e alinhamento permitem comparar os três valores. Em larguras menores que 356 px, os indicadores usam linhas para preservar a leitura. [Princípio da proximidade, Nielsen Norman Group](https://www.nngroup.com/articles/gestalt-proximity/)
- **Pendências e navegação.** As pendências usam linhas separadas por divisórias. A primeira pendência aparece na tela inicial de 390 × 844 px. A área ativa da navegação inferior segue indicada pelo rótulo, pelo ícone e pelo traço superior. [Navegação consistente, W3C](https://www.w3.org/WAI/WCAG22/Understanding/consistent-navigation.html)
- **Evidência do saldo.** A revisão independente confirmou que a gravação não mostra uma troca de unidade. As mudanças rápidas no número durante o retorno à Visão geral são compatíveis com uma animação de contagem. A data de posição e a relação entre unidade e saldo continuam em confirmação. [Parecer do Claude](../claude/etapa-01-revisao.md)
- **Verificação.** Fluxos do painel testados em 320 e 390 px. A captura de controle em 1440 px coincide com a versão anterior pixel a pixel.

## Teste de paleta móvel

Azul profundo no cabeçalho, cobalto no saldo, ciano em detalhes de navegação e superfície clara para leitura de valores. A cor de alerta preserva o rótulo textual. O branco sobre o cobalto mediu 7,55:1, e os demais pares de texto verificados ficaram acima de 4,5:1. A captura de desktop permaneceu idêntica à versão anterior. [WCAG 2.2 · Contraste mínimo](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)

## Cabeçalho original e critérios para a paleta

- **Cabeçalho no celular.** A gravação em 00:03 mostra o nome do aplicativo acima da unidade selecionada. O protótipo recupera essa estrutura e coloca o seletor no próprio cabeçalho. O período permanece como controle separado porque altera outra dimensão do recorte. O ícone de edifício é provisório. A gravação mostra um símbolo municipal próprio.
- **Pesquisa sobre cor.** Estudos de marca relacionam azul a competência percebida em certos contextos. Um estudo sobre sites encontrou diferenças culturais na reação à cor. Esses resultados ajudam a formular hipóteses sobre o painel, mas não validam a combinação cobalto e ciano como sinal de tecnologia ou modernidade. [Labrecque e Milne](https://laurenlabrecque.com/2023/01/02/exciting-red-and-competent-blue-the-importance-of-color-in-marketing/) · [Cyr, Head e Larios](https://www.sciencedirect.com/science/article/pii/S1071581909001116)
- **Racional visual do teste.** Azul escuro para ancorar o cabeçalho, cobalto para chamar atenção ao saldo e ciano como reforço de ação. Os contrastes medidos indicam legibilidade dos pares conferidos. A Sabrina não aprovou a paleta como direção estética.

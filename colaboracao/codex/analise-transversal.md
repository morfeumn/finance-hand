# Finance Hand · Análise transversal da interface

A unidade do redesign é o **padrão de interação**. A mesma decisão deve funcionar na Visão geral, em Secretarias, no Financeiro e nas áreas de detalhe em que o padrão aparece. A análise parte da gravação de uso no celular. Os horários abaixo indicam evidências da interface atual. As propostas e verificações ainda precisam ser validadas no protótipo e com pessoas usuárias.

[Gravação original](../referencias/finance-hand-visao-geral.mp4) · [Recortes da análise](../referencias/auditoria-transversal-1.png) · [Recortes complementares](../referencias/auditoria-transversal-2.png)

## 1. Navegação guiada pelas tarefas recorrentes

- **O que vimos.** Aos 00:03, a Visão geral oferece abas fixas, uma faixa horizontal de atalhos e cartões grandes. Parte da faixa fica fora da tela. Aos 01:18, a pessoa está em Execução do orçamento e conta com um retorno ao Financeiro. Isso mostra que a interface já combina destinos principais, atalhos e subpáginas.
- **Decisão proposta.** Manter a barra inferior rotulada como referência principal. Agrupar os acessos secundários por tarefa, como acompanhar a execução e investigar um compromisso. Usar retorno explícito nos detalhes. Caso os testes mostrem que um atalho repetido ocupa espaço sem ajudar uma tarefa frequente, retirar a duplicata após confirmar um caminho visível para o mesmo destino.
- **Justificativa.** Em uso repetido, posição e nome previsíveis reduzem a necessidade de procurar o mesmo destino em vários lugares. A exceção é o atalho que reduz etapas de uma tarefa frequente. Esse valor precisa ser demonstrado antes de decidir pela remoção. [Consistência e reconhecimento, Nielsen Norman Group](https://www.nngroup.com/articles/ten-usability-heuristics/)
- **Como verificar.** Propor a tarefa “descubra o que ainda precisa ser pago por uma secretaria e volte à lista”. Observar se a pessoa encontra o caminho e se consegue retomá-lo sem recomeçar pelo início.

## 2. Contexto dos valores e alcance dos filtros

- **O que vimos.** Aos 00:03, o cartão de Recursos livres não exibe data de referência. Aos 00:07, o seletor distingue município e secretarias e nomeia a coluna como “Saldo disponível de cada um”. Aos 00:38, o gráfico informa até quando a arrecadação foi registrada e oferece 6 meses e 30 dias. Aos 01:18, Ano, Mês e Dia aparecem em Execução do orçamento.
- **Decisão proposta.** Mostrar no bloco do indicador a unidade e a referência temporal que de fato se aplicam ao valor. Separar controles que alteram todo o painel daqueles que afetam apenas um gráfico ou uma lista. Usar o nome de cada medida, como “Recursos livres” e “Saldo disponível”, sempre que os valores aparecerem lado a lado.
- **Justificativa.** Aproximar medida, valor e contexto facilita a leitura em conjunto. O Tesouro Nacional distingue exercício, escopo e período de homologação ou retificação na consulta FINBRA. A analogia sustenta explicitar o significado de cada recorte, enquanto a regra de cálculo e a data do Finance Hand precisam ser confirmadas com a equipe do produto. [Princípio da proximidade, Nielsen Norman Group](https://www.nngroup.com/articles/gestalt-proximity/) · [FINBRA Contas Anuais, Tesouro Nacional](https://manualsiconfi.tesouro.gov.br/area-publica/consultas/consultar-finbra/consultar-dados-finbra)
- **Como verificar.** Depois de mudar a unidade e alternar 30 dias e 6 meses, pedir que a pessoa diga quais números mudaram, qual recorte está ativo e qual data o valor representa. O resultado desejado é que a resposta venha do próprio painel.

## 3. Hierarquia e comparação de indicadores financeiros

- **O que vimos.** Aos 00:28, o detalhe da Administração organiza percentual empenhado, valores financeiros e fila de pagamento. Aos 00:43, Emendas combina um gráfico de rosca, o total e três estágios de execução. Aos 01:31, Índices legais apresenta percentuais e referências. Aos 02:08, Alertas usa texto, valores e sinais visuais para orientar a atenção.
- **Decisão proposta.** Criar um padrão comum para cartões e linhas de indicadores, com rótulo, valor principal, unidade e informação de apoio. Alinhar valores comparáveis em listas. Dar aos gráficos uma legenda com nomes e valores, e usar texto, sinal ou ícone junto da cor nos estados de destaque. Exibir separadamente valor observado e limite de referência nos indicadores que usam limites.
- **Justificativa.** A hierarquia direciona a leitura e a repetição de posição e formato facilita a comparação. Redundância entre texto, símbolo e cor preserva o significado quando a distinção cromática se perde. A regra se aplica a estados como “Déficit”, a etapas de execução e a categorias de gráficos. [Hierarquia visual, Nielsen Norman Group](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/) · [Uso de cor, W3C](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html)
- **Como verificar.** Pedir que a pessoa identifique o maior valor entre linhas que exibem a mesma medida e interprete um estado sem depender da cor. Conferir contraste, ampliação e leitura dos nomes e valores em tela estreita.

## 4. Busca, detalhe e feedback no mesmo fluxo

- **O que vimos.** Aos 00:43, Emendas combina filtros e busca. Aos 01:44, Compromissos oferece busca com menção a fornecedor, empenho ou secretaria. As consultas têm objetivos diferentes, mas compartilham a necessidade de saber o que foi filtrado, abrir um item e voltar à investigação.
- **Decisão proposta.** Usar o mesmo padrão visual de busca, filtro ativo, contagem ou mensagem de resultado e retorno ao detalhe. Manter escopo, filtros e posição da lista quando a pessoa volta do detalhe. Associar o estado vazio a uma ação útil, como limpar o filtro. Anunciar mensagens de atualização e resultado a tecnologias assistivas sem deslocar o foco quando a atualização ocorrer na própria tela.
- **Justificativa.** Feedback visível permite distinguir busca em andamento, busca concluída e ausência de resultados. Preservar a consulta anterior reduz o retrabalho ao examinar vários registros. A gravação demonstra que há busca e filtros em áreas distintas. Ela não permite avaliar anúncios por leitor de tela nem confirmar a conservação de estado em todos os retornos. [Visibilidade do estado, Nielsen Norman Group](https://www.nngroup.com/articles/ten-usability-heuristics/#toc-1-visibility-of-system-status-1) · [Mensagens de status, W3C](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html)
- **Como verificar.** Buscar uma emenda, filtrar, abrir dois resultados em sequência e voltar à lista entre eles. Verificar com teclado e leitor de tela o foco e o anúncio do resultado quando aplicável.

## Ordem de trabalho

**Primeiro, definir navegação e o comportamento dos recortes.** Essas decisões determinam onde cada tarefa começa e quais dados a pessoa consegue comparar. Depois, aplicar em conjunto os padrões de indicador e os estados de busca e detalhe. Testar em três trajetos de ponta a ponta, de preferência no celular usado no trabalho diário.

1. Confirmar o contexto de um saldo.
2. Comparar execução entre secretarias com o mesmo recorte.
3. Investigar um compromisso ou uma emenda e retomar a consulta.

A revisão independente do Claude continua sendo insumo para o contexto do saldo. A [documentação de referências externas](../documentacao/referencias-ui-ux.md) compara padrões específicos e seus limites para este produto.

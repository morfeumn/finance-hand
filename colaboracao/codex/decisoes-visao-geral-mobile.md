# Visão geral no celular · Justificativas das decisões

**Recorte desta revisão.** A primeira tela precisa ajudar a equipe a confirmar qual painel está consultando, ler a situação resumida e encontrar a primeira pendência. A gravação mostra a composição original. As capturas de antes e depois registram o efeito das mudanças no protótipo. Os números abaixo são exemplos com dados fictícios.

## O que vai ficar e por quê

- **Cabeçalho e Recursos livres no mesmo bloco.** Na gravação, o nome do aplicativo, o seletor e o saldo faziam parte da mesma área visual. Essa estrutura foi indicada como preferência pela Sabrina. O agrupamento também aproxima a identificação do painel do número que abre a consulta. Separar as duas partes com título, filtros e avisos no meio tornava essa relação menos imediata. [Princípio da proximidade, Nielsen Norman Group](https://www.nngroup.com/articles/gestalt-proximity/)
- **Unidade, período e posição do saldo.** Cada informação responde a uma pergunta específica. O seletor informa qual painel a pessoa pode escolher, o período delimita o conjunto consultado e a data de posição informa de quando é o saldo exibido. Repetir a unidade junto ao saldo tem valor quando deixa explícito o escopo da medida. A revisão da gravação encontrou valores de naturezas diferentes no seletor e no cartão. Ela também registrou que a troca de unidade não foi demonstrada e que a data de posição precisa ser confirmada. Se Recursos livres for sempre municipal, o cartão deve identificar o município mesmo com uma secretaria selecionada. [Parecer sobre a gravação](../claude/etapa-01-revisao.md) · [Visibilidade do estado, Nielsen Norman Group](https://www.nngroup.com/articles/visibility-system-status/)
- **Valor em destaque, sinal e texto “Déficit”.** O número dá a magnitude, o sinal indica que o saldo é negativo e o rótulo nomeia a situação. A cor auxilia a busca visual. A leitura continua possível quando a pessoa não distingue a cor do selo. [Uso da cor, W3C](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html)
- **Orçamento, Empenhado e Saldo disponível.** Para uma consulta rápida, essas são três respostas diferentes. Qual é o total autorizado, qual parte está comprometida e quanto ainda há disponível no orçamento. Mostrar o saldo explicitamente evita que a pessoa tenha de subtrair dois valores na cabeça. No exemplo, R$ 355.200.000 menos R$ 263.840.000 resulta em R$ 91.360.000. Esse saldo orçamentário precisa estar nomeado para evitar confusão com o saldo de Recursos livres.
- **Pontos de atenção.** Uma pendência como “Pagamentos há mais de 30 dias” já comunica motivo e valor e leva à fila correspondente. Isso permite que a abertura do painel sirva também para agir. A relevância e a ordem dos tipos de alerta devem ser confirmadas com as pessoas responsáveis pela rotina.
- **Aviso “Dados fictícios”.** Ele fica próximo aos controles para que a pessoa saiba, antes de interpretar os valores, que está vendo uma demonstração. É uma necessidade deste protótipo.

## O que vai tirar e por quê

- **Segunda ocorrência de Saldo disponível.** O valor de R$ 91.360.000 já aparece na faixa. Repeti-lo abaixo, com o mesmo nome e recorte, ocupa outra linha da leitura inicial sem acrescentar uma segunda medida. No detalhe, o mesmo valor tem uma função própria porque fecha a composição do orçamento.
- **Gráfico segmentado, legenda completa e subtítulo da execução na abertura.** O conjunto exigia relacionar quatro segmentos a quatro legendas antes de chegar às pendências. A frase “Distribuição do orçamento autorizado” só era necessária para explicar a composição mostrada ali. Como essa composição passou para o detalhe, a frase também sai da abertura. O custo é perder a leitura imediata das proporções entre etapas. Se a equipe usa esse gráfico como primeira consulta no dia a dia, vale reavaliar sua posição. [GOV.UK Design System · Conteúdo sob demanda](https://design-system.service.gov.uk/components/details/)

## O que vai ser mudado completamente e por quê

**O cartão de execução virou uma linha de resumo com acesso à consulta detalhada.** A linha responde “qual proporção do orçamento está empenhada?” antes de exigir a leitura de todo o gráfico. No exemplo, R$ 263.840.000 divididos por R$ 355.200.000 resultam em 74,3%. O valor em reais na faixa mostra a dimensão financeira. O percentual mostra quanto do orçamento foi comprometido.

Quando a tarefa é investigar, **Ver execução do orçamento** abre a composição do exercício com **Pago**, **Liquidado a pagar**, **A liquidar** e **Saldo disponível**. Na demonstração, a unidade e o período escolhidos acompanham o percurso. O Portal da Transparência segue uma lógica de consulta comparável ao exibir valores consolidados e permitir o detalhamento dos gastos. O Finance Hand aplica o princípio de resumo seguido de detalhe à sua própria rotina municipal. [CGU · Consulta e detalhamento de despesas](https://www.gov.br/cgu/pt-br/acesso-a-informacao/despesas)

**Efeito medido.** Comparando as capturas do mesmo protótipo em 390 × 844 px, o bloco Pontos de atenção começa **138 px mais acima**. É uma medida de espaço na tela. A facilidade de encontrar o alerta e de ler a composição ainda precisa ser avaliada com a equipe.

## O que vai sofrer alterações e por quê

- **Separação entre marca e filtros.** Finance Hand identifica o aplicativo. Unidade e período definem juntos o que será consultado. Com o seletor junto da marca, os dois competiam pelo espaço no cabeçalho e a composição da identidade ficava apertada. Os filtros agora aparecem juntos abaixo do saldo na Visão geral e junto ao início da consulta nos detalhes. Os rótulos “Unidade do painel” e “Período do painel” deixam explícita a função de cada controle. [Princípio da proximidade, Nielsen Norman Group](https://www.nngroup.com/articles/gestalt-proximity/)
- **Nome do acesso à execução.** “Ver execução do orçamento” informa o destino com mais precisão do que “Detalhes”. O link fica ao lado de “74,3% empenhado” para que a relação entre o resumo e a próxima consulta seja perceptível. O teste de navegação confirmou a abertura da composição anual com Saúde e novembro ainda selecionados. [Reconhecimento e correspondência entre sistema e tarefa, Nielsen Norman Group](https://www.nngroup.com/articles/ten-usability-heuristics/)

**Como validar com a equipe.** Pedir a uma pessoa que identifique a unidade e o período, encontre um pagamento há mais de 30 dias e depois consulte quanto falta liquidar. Observar se localiza o alerta na abertura e se entende onde buscar o detalhamento. Se várias pessoas procurarem as etapas pagas e a liquidar na abertura, revisar o que deve ficar no resumo.

**Decisões abertas.** O uso do sino, a utilidade da prévia de Secretarias, a regra real de Recursos livres por unidade e a data oficial de posição.

## Aplicação no fluxo móvel

A paleta aprovada na Visão geral também foi usada em Execução do orçamento, Recursos livres, Alertas e Fila de pagamento. Os detalhes agrupam unidade e período no início da consulta, em uma faixa independente da marca. Ao abrir a composição ou uma pendência pelo resumo, o retorno leva à origem do percurso. A etapa ativa na navegação inferior acompanha esse percurso.

Verificado no navegador em 320 e 390 px. O teste mostrou que Saúde e novembro se mantêm entre Visão geral, execução, recursos livres, alertas e fila. A captura de controle da Visão geral no desktop coincide com a anterior.

## Tipografia e espaçamento em todas as telas móveis

- **Tipografia.** A interface móvel usa a fonte nativa do dispositivo com preferência pelo sistema da Apple. No iPhone, isso permite que o navegador use a San Francisco do sistema. As capturas de validação foram feitas no Windows, onde o navegador resolve a fonte local. [Apple · Tipografia](https://developer.apple.com/design/human-interface-guidelines/typography)
- **Espaçamento.** O CSS móvel compartilha intervalos de 4, 8, 12 e 16 px. Rótulos ficam próximos de seus controles e valores. Linhas relacionadas usam um respiro curto. Blocos que correspondem a tarefas diferentes recebem mais distância. Isso reforça a associação visual entre elementos da mesma tarefa. [Nielsen Norman Group · Princípio da proximidade](https://www.nngroup.com/articles/gestalt-proximity/)
- **Verificação.** As 17 telas do protótipo passaram sem rolagem horizontal nas larguras de 320, 390 e 430 px. Também foram verificados logotipo, troca de unidade e período, busca, navegação e execução. A captura de desktop permaneceu idêntica.

## Azul Tech e fonte da prévia móvel

A paleta enviada foi aplicada ao fluxo móvel da Visão geral. O azul #2E5EAA une cabeçalho e saldo. O turquesa #55D6BE realça ações sobre o azul, e o verde #7CEA9C marca a aba selecionada. #5B4E77 e #593959 aparecem em texto de apoio e detalhes de indicadores. Os estados financeiros mantêm rótulos explícitos.

Em iOS, a pilha prioriza a fonte nativa da Apple. Para a prévia no Windows, foi adicionada a Inter Variable com licença OFL. O navegador confirmou o uso da Inter no saldo, verificando a fonte que desenhou os caracteres. Foram conferidas as 17 telas em três larguras, os pares principais de contraste e a captura do desktop pixel a pixel. [Tipografia do iOS, Apple](https://developer.apple.com/design/human-interface-guidelines/typography) · [Inter, Rasmus Andersson](https://rsms.me/inter/)

## Teste de paleta Elite Blue

O fluxo móvel usa **#0251B0** no bloco principal e nas ações, **#D1FF42** para seleção e foco sobre o azul e **#C7D1DD** nas divisórias e áreas de apoio. A separação de papéis conserva a hierarquia do saldo e dá ao lima uma função reconhecível. O texto branco sobre o azul mediu 7,48:1. O texto azul sobre o lima mediu 6,45:1. A prévia confirmou o uso de Inter Variable no Windows e a captura de desktop coincidiu com a anterior.

## Expansão para as outras telas móveis

- **Secretarias na Visão geral.** A separação entre Pontos de atenção e Secretarias aumentou. O título, a descrição e a lista têm mais espaço, e cada linha tem área para nome, saldo e percentual. O agrupamento preserva a ligação entre o indicador e sua secretaria, sem confundir o início de uma seção com a última pendência da anterior. [Proximidade, Nielsen Norman Group](https://www.nngroup.com/articles/gestalt-proximity/)
- **Padrões em todas as telas móveis.** Cabeçalho com a marca branca, paleta Elite Blue e Volt Lime, filtros rotulados e indicação de dados fictícios. A navegação inferior indica a área do percurso, e o gráfico do Financeiro usa a mesma cor das ações. A repetição dos padrões facilita reconhecer controles ao mudar de tela.
- **Busca, ordenação e detalhe.** As listas mostram a contagem quando há registros e anunciam a atualização. Ao voltar de um detalhe no mesmo recorte, o protótipo recupera a busca, os filtros, a ordenação e a posição da lista. Isso evita repetir a consulta ao examinar vários itens. [Mensagens de status, W3C](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html)
- **Verificação.** 17 telas foram verificadas em 320, 390 e 430 px, além do percurso de busca em Secretarias e retorno do detalhe. A captura de desktop permaneceu idêntica.

# Referências de UI e UX do Finance Hand

Estas referências orientam decisões para a consulta de finanças municipais no celular. A evidência vem de páginas oficiais e da documentação dos produtos. As aplicações ao Finance Hand são propostas para validar com a gravação e com os dados do aplicativo.

## Navegação previsível

**Princípio.** Manter os itens recorrentes na mesma ordem relativa ajuda a pessoa a reencontrar funções e antecipar onde estão. [W3C · WCAG 2.2, navegação consistente](https://www.w3.org/WAI/WCAG22/Understanding/consistent-navigation.html)

**Evidência.** A CGU documenta um caminho nomeado pela navegação do Portal da Transparência, de “Consultas Detalhadas” a “Despesas Públicas” e à classificação contábil da despesa. O componente Service Navigation do GOV.UK mostra como indicar visual e semanticamente o item ativo. [CGU · Receitas e despesas](https://www.gov.br/cgu/pt-br/acesso-a-informacao/despesas), [GOV.UK Design System · Service navigation](https://design-system.service.gov.uk/components/service-navigation/)

**Proposta e limite.** Manter nomes e ordem das áreas principais entre telas e indicar a seção ativa também ao abrir um detalhe. As referências sustentam a previsibilidade dos caminhos. A escolha dos destinos principais e da sua apresentação no celular depende das tarefas do Finance Hand.

## Escopo e período junto aos indicadores

**Princípio.** Dar visibilidade ao estado da consulta permite relacionar o valor exibido à seleção que o produziu. [Nielsen Norman Group · Visibilidade do estado do sistema](https://www.nngroup.com/articles/visibility-system-status/)

**Evidência.** O Power BI documenta que um seletor de data pode filtrar as visualizações da página e que o leitor pode inspecionar os filtros ativos de cada visual. A CGU documenta o uso de período, órgão e localidade para recortar consultas de despesas. [Microsoft Learn · Filtro de data no Power BI](https://learn.microsoft.com/en-us/power-bi/visuals/desktop-slicer-filter-date-range), [Microsoft Learn · Filtros ativos por visual](https://learn.microsoft.com/en-us/power-bi/consumer/end-user-report-filter), [CGU · Execução de despesas](https://www.gov.br/cgu/pt-br/acesso-a-informacao/despesas)

**Proposta e limite.** Mostrar município ou unidade e período efetivamente aplicados junto aos indicadores. Em um saldo de posição, indicar a data de referência. Quando um indicador tiver recorte próprio, registrá-lo no cartão. O Power BI demonstra a identificação de filtros por visual. No Finance Hand fica por confirmar se a seleção de secretaria altera “Recursos livres” e qual data representa a posição do saldo. [Finance Hand · Revisão da etapa 01](../claude/etapa-01-revisao.md)

## Hierarquia e comparação de valores

**Princípio.** Reforçar diferenças e estados com texto, símbolos ou formas, de modo que a leitura permaneça possível sem depender da cor. [W3C · WCAG 2.2, uso da cor](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html)

**Evidência.** Na matriz do Power BI, barras de dados podem representar magnitude e ícones direcionais podem distinguir crescimento positivo e negativo. São recursos que o autor configura. [Microsoft Learn · Formatação de matrizes no Power BI](https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-matrix-visual-format-settings)

**Proposta e limite.** Dar destaque ao valor principal, manter a unidade legível e agrupar valor e base da comparação. Onde houver variação comparável, exibir sinal e texto curto, como “alta de 4% ante outubro”, com cor ou seta como reforço. O exemplo sustenta a codificação visual da direção. Em finanças públicas, aumento e queda precisam de interpretação própria para cada indicador.

## Resposta da busca, filtros e detalhes

**Princípio.** Informar o andamento e o resultado da consulta com mensagens breves, anunciáveis por tecnologia assistiva em atualizações na mesma tela. Revelar informações secundárias sob demanda quando o conteúdo principal já permitir entender o resultado. [W3C · WCAG 2.2, mensagens de status](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html), [GOV.UK Design System · Details](https://design-system.service.gov.uk/components/details/)

**Evidência.** A página de resultados do serviço britânico Find a grant reúne busca, filtros e contagem de resultados. A página da CGU orienta aplicar filtros de despesas pelo comando “Consultar” e abrir valores consolidados para acessar a classificação dos gastos. [GOV.UK · Find a grant, resultados](https://find-government-grants.service.gov.uk/grants), [CGU · Consulta e detalhamento das despesas](https://www.gov.br/cgu/pt-br/acesso-a-informacao/despesas)

**Proposta e limite.** Ao buscar ou aplicar filtros, informar a atualização quando houver espera, indicar a contagem ou oferecer recuperação quando faltar resultado ou ocorrer erro. Preservar os filtros ao voltar de um detalhe e deixar informações complementares, como a memória de cálculo, acessíveis sob demanda. Os exemplos sustentam a contagem, o refinamento e a abertura do detalhe. Preservação dos filtros e estados assíncronos são comportamentos propostos para o Finance Hand.

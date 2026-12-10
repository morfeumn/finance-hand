# Visão geral no celular · Proposta de enxugamento

A análise se refere à versão atual do protótipo móvel. A meta é responder rapidamente a três perguntas. Qual recorte está ativo, quanto há de saldo e o que pede atenção?

## O que está repetido

| Elementos na tela | Proposta para avaliação | Justificativa |
| --- | --- | --- |
| Saldo disponível aparece na faixa de indicadores e na legenda da execução com o mesmo valor. | Manter o total na faixa. Mostrar a legenda completa no detalhe da execução. | A mesma cifra perde força quando compete consigo mesma. A legenda continua necessária onde a composição completa do gráfico for exibida. Se o gráfico ficar compacto no resumo, precisa de uma forma de leitura equivalente que não dependa de cor. |
| Sino e “Abrir alertas” levam à mesma tela geral de alertas. | Testar uma única entrada para a lista geral na primeira tela. Minha preferência inicial é manter “Abrir alertas” ao lado das pendências e preservar os links diretos de cada pendência. | O texto comunica o destino e fica no ponto em que a pessoa reconhece a pendência. Manter as duas entradas faz sentido se a equipe usa o sino como acesso rápido global em outras telas ou depende dele para notificações. |
| “Ver todas” e a aba Secretarias levam ao mesmo destino, mantendo o recorte. | Se a prévia de secretarias sair da primeira tela, a aba Secretarias fica como caminho principal. | A prévia tem valor por permitir uma comparação rápida. Caso a tarefa de comparar secretarias seja frequente ao abrir o app, conservar o bloco é justificável. |
| A unidade selecionada aparece no filtro e no cartão de Recursos livres. | Preservar por enquanto. | O filtro controla o recorte e o cartão descreve o escopo do saldo. A repetição evita atribuir o valor à unidade errada. A data da posição do saldo e o período selecionado também têm papéis diferentes. |
| “Demonstração com dados fictícios” no topo e “Protótipo com dados fictícios” no rodapé. | Se for enxugar a própria demonstração, conservar o aviso próximo ao primeiro valor. | O leitor precisa reconhecer que os dados são simulados ao abrir a tela. O rodapé fica fora da primeira leitura e pouco contribui para esse aviso. |

## O que fica visível de cara

1. **Unidade e período selecionados.** Eles permitem confirmar o contexto ou mudar o recorte sem procurar controles em outra área.
2. **Recursos livres com valor, referência e estado.** Manter o texto “Déficit” junto ao sinal negativo. Confirmar com a equipe se a unidade e a data do cartão representam corretamente o indicador antes de aplicar ao produto.
3. **Indicadores resumidos de orçamento.** Conservar os três valores em uma única faixa enquanto validamos o peso de cada um no uso diário. O termo “Saldo disponível” precisa permanecer associado ao seu próprio valor.
4. **Primeira pendência acionável.** Mostrar motivo, valor quando relevante e acesso ao detalhe para que a abertura do painel já sirva à triagem.

[Reconhecimento e design minimalista, Nielsen Norman Group](https://www.nngroup.com/articles/ten-usability-heuristics/) · [Uso da cor, W3C](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html)

## O que pode ir para os detalhes

- **Composição da execução.** Pago, Liquidado a pagar, A liquidar e o gráfico completo podem ficar em “Execução do orçamento”. Na entrada, basta testar uma linha com o percentual empenhado e um link com nome explícito para a execução. O Portal da Transparência usa valores consolidados como entrada para o detalhamento de despesas. [CGU · Receitas e despesas](https://www.gov.br/cgu/pt-br/acesso-a-informacao/despesas)
- **Comparação completa por secretaria.** A aba Secretarias já é um destino direto. O bloco da Visão geral pode sair se a equipe confirmar que o usa pouco na primeira leitura.
- **Casos secundários e histórico de alertas.** A lista completa pode permanecer em Alertas. Pendências urgentes ou com valor relevante continuam no resumo e com acesso direto aos registros do recorte. [GOV.UK Design System · Details](https://design-system.service.gov.uk/components/details/)

## Primeira mudança a validar

**Resumir o cartão de execução e antecipar Pontos de atenção.** É o corte de menor risco porque o total do saldo disponível já está na faixa e o detalhe da execução já tem entrada. Avaliar se a pessoa localiza uma pendência e consegue consultar quanto falta liquidar e pagar ao abrir o detalhe. A proposta de enxugamento aguarda validação antes de alterar o conteúdo.

[Comparativo visual entre aplicativo original e protótipo atual](comparativo-visao-geral-mobile.png)

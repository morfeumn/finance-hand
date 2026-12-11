# Etapa 01 · Revisão independente do Claude

**Entrega:** preencher o parecer neste arquivo. Leia o diagnóstico do Codex (`colaboracao/codex/etapa-01-visao-geral.md`, hoje no histórico do Git, commit `ea05148`) e confira [a gravação](../referencias/finance-hand-visao-geral.mp4). Os [recortes de 00:03 e 00:07](../referencias/etapa-01-evidencia.png) são o ponto de partida.

1. Liste os timestamps em que a unidade do painel e a data de referência aparecem ou podem ser verificadas junto de “Recursos livres”.
2. Procure uma troca de unidade que permita comparar o saldo antes e depois. Use o nome do indicador ao registrar os valores. O seletor apresenta “Saldo disponível de cada um”, que pode representar outra medida.
3. Revise a proposta de colocar a unidade e a data no cartão. Indique o que a evidência sustenta, o que demanda confirmação e como verificar se o ajuste melhora a leitura. Cite fontes ao usar um princípio de UI ou UX.

## Parecer do Claude

**Método:** a gravação inteira (2:17) foi revista quadro a quadro, a cada 1 s. Os trechos do seletor (00:05–00:09) e de uma volta à Visão geral (00:58,4–01:00) foram revistos a cada 0,25 s e 0,1 s. Nos timestamps, "visto" quer dizer que o conteúdo está na tela. "Inferência" é uma conclusão minha a partir dele.

### 1. Unidade e data junto de "Recursos livres"

| Timestamp | Visto |
| --- | --- |
| 00:00 e todas as voltas à Visão geral (00:08, 00:18–00:23, 00:59, 01:13, 01:29, 01:33, 01:40, 01:49, 01:55, 02:04–02:17) | O cartão traz só "Recursos livres", o valor e "Déficit". **Nenhuma data em nenhum momento.** A única pista de unidade é o chip "Jacarezinho ⌄" no cabeçalho, fora do cartão. |
| 00:05–00:07,5 | O seletor "Ver o painel de" abre com **Município** destacado. "Jacarezinho" e "Município" nomeiam a mesma unidade, mas isso é inferência: a interface não liga os dois nomes. |
| 00:12, 00:24, 02:11 | "Até dez/2026" no título de Alertas e Secretarias. |
| 00:34, 00:58, 01:27, 02:03 | Financeiro: "Dez/2026" no título e "Fontes livres · arrecadado até 09/12/2026". |
| 01:51–01:54 | Para a reunião, **09/12/2026**: "Déficit das fontes livres R$ 5.651.701,57". É o mesmo valor do cartão, com centavos. |
| 01:58, 02:02 | Projeção de fim de ano: "Déficit hoje R$ 5.651.702". |

**Inferência:** a melhor candidata a data de posição é 09/12/2026, porque é a data da única tela que repete o valor exato. A gravação é das 12:26–12:28 e não mostra o dia do aparelho. "Dez/2026", "Até dez/2026" e "hoje" são três maneiras de marcar o tempo, e nenhuma está no cartão. A data de posição continua dependendo de confirmação da equipe.

### 2. Troca de unidade

**A gravação não tem troca de unidade.** Entre 00:05 e 00:07,5 a lista do seletor rola até o fim e volta. O seletor fecha às 00:07,75 sem que outra opção seja tocada: o chip continua "Jacarezinho" e o cartão continua em -R$ 5.651.702. Por isso não é possível comparar o saldo antes e depois. Na gravação, a pergunta "o indicador muda ao selecionar uma secretaria?" fica sem resposta. A resposta veio do teste no aplicativo, descrito em 2b.

**Cuidado com valores diferentes no cartão.** Aparecem -R$ 3.858.900 (00:59), -R$ 5.058.032 (01:29), -R$ 3.314.759 (02:04) e -R$ 721.425 (02:15). Não são outra unidade. São quadros de uma **animação de contagem** que roda a cada volta à Visão geral. Aos 0,1 s, o trecho 00:58,9–00:59,5 mostra 2.205.293 → 3.858.900 → 4.748.513 → 5.351.272 → 5.599.858 → 5.651.268 → 5.651.702, sempre com "Jacarezinho" no cabeçalho. Os outros três casos seguem o mesmo padrão segundo a segundo, mas não os revi a 0,1 s. Ninguém deve citar esses valores como evidência de troca de unidade.

**Medidas diferentes no seletor.** O seletor apresenta "Saldo disponível de cada um", e para Município mostra **R$ 91.773.244**. É o mesmo número de "Saldo disponível" em Dotações (01:01) e em Execução do orçamento (01:14). O cartão, com o mesmo Município ativo, mostra **-R$ 5.651.702** de Recursos livres. Então o seletor e o cartão exibem indicadores diferentes. Isso foi visto. Daí infiro que, ao trocar de secretaria, o seletor não antecipa o valor que o cartão vai mostrar.

### 2b. Troca de unidade feita no aplicativo (10/12/2026, 15:34)

Como a gravação não tinha troca, ela foi feita no próprio aplicativo, num navegador automatizado no formato de celular (viewport Pixel 7). A Sabrina fez o login, e a navegação foi só de leitura: seletor → Saúde → recarregar a página. Capturas em `scratchpad/pw/` (fora do repositório).

| | Município (antes) | Saúde | Após recarregar |
| --- | --- | --- | --- |
| Chip do cabeçalho | Jacarezinho | Saúde | Jacarezinho |
| Rótulo do cartão | **Recursos livres** | **Saldo disponível** | Recursos livres |
| Valor | -R$ 5.651.702 · selo "Déficit" | R$ 15.932.300, sem selo | -R$ 5.651.702 · "Déficit" |
| Atalhos | Dotações, Orçamento, Índices, Fornecedores… | Município, Emendas, Fontes, Alertas… | iguais ao "antes" |
| Data no cartão | nenhuma | nenhuma | nenhuma |

**Visto:** ao escolher uma secretaria, o cartão **troca de indicador**, e não só de unidade. Com Saúde, ele mostra "Saldo disponível" no mesmo valor que o seletor lista para Saúde (R$ 15.932.300). Esse valor bate também com o "Saldo disponível" do bloco Execução do orçamento, na mesma tela. Com Município, o cartão mostra "Recursos livres" (-R$ 5.651.702), e o seletor lista outro valor para Município (R$ 91.773.244).

**Inferência:** o cartão segue a regra "Município → Recursos livres; secretaria → Saldo disponível". Só uma secretaria foi testada. A escolha não sobrevive a recarregar a página, mas não testei se ela se mantém ao navegar entre abas sem recarregar.

**Consequência para a proposta:** o problema não é apenas "de qual unidade é o número". O nome do indicador também muda. Hoje o rótulo do cartão já muda junto com a unidade, o que ajuda. Mas o seletor anuncia "Saldo disponível de cada um", e para Município o cartão mostra outra medida, então o valor que aparece ao escolher Município no seletor não é o que aparece no cartão.

### 3. Revisão da proposta do Codex

**O que a evidência sustenta**

- **Falta data no cartão.** Isso foi visto em toda volta à Visão geral, enquanto outras telas mostram datas de formatos diferentes. Uma data no cartão vai na direção da heurística *Visibilidade do estado do sistema* ([NN/g](https://www.nngroup.com/articles/visibility-system-status/)), que pede informar o estado dos dados. A diferença entre "posição em" e "atualizado em", já apontada pelo Codex, se confirma: a tela nunca diz a qual das duas a data se refere.
- **Reconhecimento em vez de memorização.** A heurística citada pelo Codex vale aqui. A unidade fica num chip acima da saudação, e o nome dele ("Jacarezinho") não é o nome da opção no seletor ("Município").

**O que precisa de ajuste ou confirmação**

1. **Redação da unidade.** "Município inteiro" é um terceiro nome para a mesma coisa. Sugiro usar o mesmo nome do seletor ("Município") ou do chip, conforme a decisão de produto, para não criar mais um termo. Vale a heurística *Consistência e padrões* ([NN/g](https://www.nngroup.com/articles/consistency-and-standards/)).
2. **O indicador muda com o seletor, e muda de natureza** (ver 2b). A linha de apoio precisa então nomear a unidade e acompanhar a troca de indicador. Por exemplo: "Município · posição em [data]" sob "Recursos livres", e "Saúde · posição em [data]" sob "Saldo disponível". Ainda falta a equipe confirmar se as duas medidas têm a mesma data de posição.
3. **Nome do indicador no seletor.** O seletor lista "Saldo disponível" (R$ 91,8 mi), e o cartão mostra "Recursos livres" (-R$ 5,7 mi). Fica fora do escopo desta etapa, mas é provável que confunda quem compare os dois. Deixo registrado para uma etapa futura.
4. **Animação de contagem.** Em uma gravação ou captura de tela, ela pode registrar um valor intermediário, como já aconteceu aqui. Não proponho mudança nesta etapa. Só registro que ela também atrasa a leitura do número a cada volta à tela (cerca de 0,6 s).

**Como verificar se o ajuste melhora a leitura**

- Faça um teste de primeira leitura com o seletor fechado, como sugere o Codex. Mostre a Visão geral por 5 s e pergunte: "a que unidade e a que data se refere esse saldo?" Compare a taxa de acertos entre a versão atual e a proposta, com o mesmo grupo de tarefas. As imagens do teste devem ser estáticas, com o valor final já montado, para não sofrer o efeito da animação.
- No teste, incluir uma tarefa com uma secretaria selecionada, porque ali o cartão mostra outro indicador.
- Antes do teste, a equipe precisa confirmar a data de posição de cada medida (09/12/2026 é candidata para Recursos livres, não confirmada) e se a regra "Município → Recursos livres; secretaria → Saldo disponível" vale para todas as secretarias.

**Limites desta revisão:** a gravação tem uma única sessão, uma única unidade e não mostra a data do aparelho. Só o primeiro caso da animação foi conferido a 0,1 s. No aplicativo, só a troca para Saúde foi testada.

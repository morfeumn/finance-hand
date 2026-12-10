# Justificativas de UI/UX do redesenho móvel · Claude

**Base:** branch `claude/project-thread-8uu413` (PR #1), até o commit `ffd77d5`. Este documento acompanha o redesenho e é atualizado a cada commit novo.
**Motivação geral:** a [crítica do comparativo móvel](critica-comparativo-mobile.md) e o [README do redesenho](redesenho/README.md).

Cada mudança traz quatro partes: o que mudou, o princípio de UI/UX que a sustenta, a evidência (trecho da gravação ou captura) e o limite dessa evidência. Os tempos `mm:ss` referem-se à [gravação original](../referencias/finance-hand-visao-geral.mp4), conforme as capturas de `colaboracao/codex/comparativo-mobile/capturas/`. Não revi a gravação quadro a quadro para este documento.

---

## 1. Unidade e período num chip do cabeçalho

**Commit:** `687b1c9`. Telas: Visão geral, Emendas e Detalhe de emenda.

**O que mudou.** Os dois seletores (Unidade e Período) saíram do corpo da página. Agora aparecem como um chip sob a logo, "Jacarezinho · Até dez/2026". Ao tocar no chip, os seletores abrem numa janela.

**Princípios.**
- *Visibilidade do estado do sistema:* o recorte continua sempre à vista, então a pessoa sabe a que se referem os números ([NN/g](https://www.nngroup.com/articles/visibility-system-status/)).
- *Prioridade do conteúdo e minimalismo:* um controle usado poucas vezes não deve ocupar a primeira dobra ([NN/g, heurística 8](https://www.nngroup.com/articles/aesthetic-minimalist-design/)).
- *Revelação progressiva:* o estado aparece resumido, e a edição só abre sob demanda ([NN/g](https://www.nngroup.com/articles/progressive-disclosure/)).

**Evidência.** No app original (00:03), a unidade já ficava num chip no cabeçalho. Na versão do Codex, os seletores ocupavam de 230 a 280 px antes do primeiro dado, e a lista de Emendas começava em y≈490, contra y≈400 no original.

**Limite.** Esconder a edição atrás de um toque pode reduzir a descoberta da troca de unidade. Não há teste com usuários que mostre que a equipe encontra o chip.

## 2. Um valor em destaque por tela

**Commit:** `687b1c9`.

**O que mudou.** A Visão geral destaca o saldo de Recursos livres. Emendas destaca o total, com o percentual empenhado num anel. O Detalhe de emenda destaca o orçamento da emenda. Os demais números ficam menores, em linha.

**Princípios.**
- *Hierarquia visual:* tamanho e peso indicam por onde começar a leitura. Quando tudo tem o mesmo peso, nada se destaca ([NN/g](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/)).
- *Ponto focal:* um único elemento dominante por tela reduz o esforço de varredura.

**Evidência.** No original (00:43), Emendas mostrava R$ 7.006.162 e a rosca de 56% acima dos estágios. Na versão do Codex, o total virou um de quatro cartões de mesmo tamanho.

**Limite.** A escolha de *qual* valor destacar é uma decisão de produto. O saldo como destaque da Visão geral segue a gravação, mas a equipe não confirmou que é o número consultado com mais frequência (questão aberta em `STATUS.md`).

## 3. Abas de tipo visíveis em Emendas

**Commit:** `687b1c9`.

**O que mudou.** Todas, Individual, Bancada e Anos anteriores voltaram a ser abas visíveis, no lugar de um menu suspenso.

**Princípios.**
- *Reconhecer em vez de lembrar:* opções à vista não exigem que a pessoa saiba que existem ([NN/g](https://www.nngroup.com/articles/recognition-and-recall/)).
- *Affordance de abas:* poucas categorias mutuamente exclusivas cabem melhor em abas do que num menu, que esconde as alternativas.

**Evidência.** Gravação, 00:43: as abas aparecem no original.

**Limite.** Com quatro rótulos, as abas rolam horizontalmente em 320 px. A última pode ficar parcialmente cortada.

## 4. Fonte e código da ação no Detalhe de emenda

**Commit:** `687b1c9`.

**O que mudou.** A fonte do recurso ("Recursos livres da prefeitura") e o código da ação orçamentária voltaram ao detalhe, numa lista de rótulo e valor.

**Princípios.**
- *Completude da tarefa:* o detalhe existe para responder "de onde vem e para onde vai". Tirar a fonte quebra essa tarefa.
- *Consistência com o produto existente:* a equipe já conhece esses campos.

**Evidência.** Gravação, 00:46.

**Limite.** Os centavos que o original mostra ainda não voltaram, porque os dados do protótipo são fictícios e arredondados.

## 5. Sem ícones decorativos nos cartões

**Commit:** `687b1c9`.

**O que mudou.** Os quadrados coloridos com ícone deram lugar a números com rótulo.

**Princípios.**
- *Relação sinal e ruído:* elemento que não informa compete com o que informa ([NN/g, heurística 8](https://www.nngroup.com/articles/aesthetic-minimalist-design/)).
- *Consistência interna:* o próprio Codex já tinha tirado o ícone do cartão de saldo pelo mesmo motivo.

**Evidência.** Capturas "depois" do comparativo do Codex. Não é um trecho da gravação.

**Limite.** Ícones podem ajudar a reconhecer seções na varredura. Aqui a decisão se apoia num princípio, não num teste.

## 6. Aba ativa em azul claro, no lugar do verde-limão

**Commit:** `687b1c9`.

**O que mudou.** A aba ativa da barra inferior e o segmento selecionado usam azul claro (`#e3edfa`) com texto em azul escuro.

**Princípios.**
- *Coerência de paleta:* a cor de estado deve sair da paleta do produto (azul, turquesa, verde e uva). O verde-limão não pertence a ela e brigava com o cobalto.
- *Estado ativo legível:* o item ativo também tem borda superior e texto mais escuro, então a indicação não depende só da cor ([WCAG 2.2, uso da cor](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html)).

**Evidência.** Capturas do comparativo do Codex. O verde-limão foi rejeitado na conversa de 10/12.

**Limite.** A paleta ainda não foi aprovada formalmente pela Sabrina. Não medi o contraste do texto ativo sobre o azul claro.

## 7. Nova logo na barra lateral, no favicon e no ícone do app

**Commit:** `687b1c9`.

**O que mudou.** A barra lateral do computador usa a assinatura clara. O favicon e o ícone do app (180 px) usam a versão de `logos/cor-em-teste`.

**Princípios.**
- *Consistência de marca:* o celular já usava a assinatura nova. A mesma marca em todos os pontos de contato evita que o produto pareça dois.
- *Reconhecimento na tela inicial e na aba do navegador:* favicon e ícone do app são onde a pessoa reencontra o produto.

**Limite.** A versão de cor continua "em teste". Não verifiquei o ícone num iPhone real.

## 8. Escala de espaçamento 16 / 24 / 32 px

**Commit:** `a977387` e `56a2b75`.

**O que mudou.** O espaçamento segue uma base de 8 px: 16 entre itens de um grupo, 24 entre blocos e 32 entre seções. As linhas de lista passaram a ter 64 px de altura mínima.

**Princípios.**
- *Proximidade (Gestalt):* o que está mais perto parece relacionado. Uma escala com três degraus torna os grupos legíveis sem bordas extras ([NN/g](https://www.nngroup.com/articles/gestalt-proximity/)).
- *Espaço em branco como estrutura:* respiro reduz a densidade percebida e separa níveis de hierarquia.
- *Escala previsível:* múltiplos de 8 px dão ritmo e facilitam aplicar a mesma regra em outras telas ([Material Design, layout](https://m3.material.io/foundations/layout/understanding-layout/spacing)).
- *Alvo de toque:* linhas de 64 px superam os 44 px recomendados ([WCAG 2.2, tamanho do alvo](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html)).

**Evidência.** Pedido da pessoa em 10/12: "tudo parece muito juntinho". Não é um trecho da gravação.

**Limite.** Mais respiro empurra conteúdo para baixo. A dobra da Visão geral mostra menos itens do que antes.

## 9. Totais como linhas de rótulo e valor

**Commit:** `a977387`.

**O que mudou.** Na Visão geral, Orçamento, Empenhado e Pago deixaram de ser uma grade de três colunas e viraram linhas (rótulo à esquerda, valor à direita), num só cartão com o percentual empenhado.

**Princípios.**
- *Legibilidade de números:* valores alinhados à direita, com algarismos tabulares, são comparáveis de cima para baixo.
- *Região comum (Gestalt):* um único cartão diz que os três totais e o percentual formam um grupo.
- *Evitar quebra de número:* em 320 px, três colunas deixavam pouca largura para "R$ 263.840.000". O comparativo do Codex mostrava esse tipo de quebra em Execução do orçamento.

**Limite.** A lista vertical ocupa mais altura que a grade.

## 10. 24 px entre o cabeçalho e o título em todas as telas

**Commit:** `56a2b75`.

**O que mudou.** Em todas as 19 telas do celular (exceto a Visão geral, que abre com o cartão de saldo), o conteúdo começa 24 px abaixo do cabeçalho azul, e o título tem 24 px até o primeiro bloco.

**Princípios.**
- *Consistência:* a mesma distância em todas as telas cria um ponto de partida previsível para o olho.
- *Separação de figura e fundo:* o título grudado na faixa azul parecia parte do cabeçalho.

**Evidência.** Pedido da pessoa em 10/12 (títulos colados nas abas).

**Limite.** Só a Visão geral e Emendas foram redesenhadas. Nas outras telas, a regra corrige o respiro, mas os seletores ainda estão no corpo.

## 11. Voltar em Dotações (e não nas raízes das abas)

**Commit:** `ffd77d5`.

**O que mudou.** A lista de Dotações ganhou o link "Financeiro" para voltar. As telas que são raiz de uma aba da barra inferior continuam sem esse link, de propósito.

**Princípios.**
- *Orientação (wayfinding):* toda tela fora das abas principais precisa mostrar de onde se veio e como voltar ([NN/g, onde estou](https://www.nngroup.com/articles/navigation-you-are-here/)).
- *Navegação consistente:* Dotações era a única tela secundária sem retorno ([WCAG 2.2](https://www.w3.org/WAI/WCAG22/Understanding/consistent-navigation.html)).
- *Sem redundância:* nas raízes, a própria barra inferior já é o caminho de volta. Um "voltar" ali não teria destino claro.

**Limite.** O link volta para Financeiro, mas Dotações também pode ser aberta de outras telas (por exemplo, a partir de uma emenda). Nesse caso, o destino do link pode não ser a tela anterior.

---

## Em andamento

Itens pedidos em 10/12 que ainda não têm commit no branch. Atualizo esta seção quando entrarem.

### Cabeçalho menos apertado

**Pedido.** A captura enviada mostra o chip "Jacarezinho · Até dez/2026" colado sob a logo, e o cabeçalho ainda parece apertado.

**Princípios que devem orientar a mudança.**
- *Proximidade:* logo e chip pertencem a grupos diferentes (marca e recorte). Pouca distância entre eles sugere que são uma coisa só.
- *Alvo de toque:* o chip tem 32 px de altura visível. Com mais espaço em volta, a área de toque de 44 px não invade a logo.

### Ícone de perfil ao lado de busca e notificações

**Pedido.** Falta o acesso ao perfil junto da busca e das notificações.

**Princípios que devem orientar a mudança.**
- *Convenção externa (lei de Jakob):* em apps móveis, conta e perfil costumam ficar no canto superior direito ou na última aba. Seguir a convenção reduz o tempo de busca ([NN/g](https://www.nngroup.com/articles/jakobs-law/)).
- *Agrupamento de ações globais:* busca, notificações e perfil servem ao app inteiro, então ficam juntos e separados das ações de cada tela.
- *Alvo de toque:* três ícones na mesma linha da logo precisam de 44 px cada, o que aperta a logo em 320 px. A verificação nessa largura é obrigatória.

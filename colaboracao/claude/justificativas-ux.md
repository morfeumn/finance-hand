# Por que o Finance Hand móvel é desenhado assim

Este texto explica as razões por trás das decisões de interface do Finance Hand no celular. As telas mostram o que mudou, e as notas do [painel de comparação](painel/index.html) mostram onde cada mudança aparece. Aqui ficam só os motivos, agrupados por decisão, porque a mesma razão costuma valer para várias telas.

O painel é usado por servidores da prefeitura de várias idades, muitas vezes no celular, entre uma reunião e outra. Quase todas as escolhas abaixo partem dessa pessoa: alguém que precisa de uma resposta rápida e confiável, que nem sempre enxerga de perto com facilidade e que não tem tempo de aprender a interface tela por tela.

---

## O recorte fica no cabeçalho

Trocar de unidade ou de período é algo que se faz poucas vezes. Ler o saldo é o que se faz toda vez que o app abre. Quando dois seletores grandes ocupam o topo da tela, a tarefa rara empurra a tarefa frequente para baixo, e a pessoa precisa rolar para ver o número que veio buscar.

Resumir o recorte num chip resolve as duas coisas ao mesmo tempo. O contexto continua sempre à vista, então ninguém lê um valor sem saber a que unidade e a que período ele se refere. A edição só aparece quando alguém toca no chip. Esse é o princípio da revelação progressiva: mostrar o estado o tempo todo e guardar o controle para quando ele for necessário.

O chip fica no mesmo lugar em todas as telas. Quem aprende a trocar o recorte numa tela já sabe trocar em todas, e o conteúdo de cada uma começa logo abaixo do título. O app original já usava esse lugar para a unidade, então a decisão também respeita um hábito que a equipe tem.

[Visibilidade do estado do sistema](https://www.nngroup.com/articles/visibility-system-status/) · [Revelação progressiva](https://www.nngroup.com/articles/progressive-disclosure/) · [Consistência e padrões](https://www.nngroup.com/articles/consistency-and-standards/)

## Um número principal por tela

O olho começa pelo que é maior e mais pesado. Quando quatro cartões têm o mesmo tamanho, nenhum se destaca, e a pessoa precisa ler todos para descobrir qual importa. Com um único ponto focal, a pergunta principal da tela se responde num relance. Os outros números continuam ali, menores, para quem quer o detalhe.

A escolha de qual número destacar segue a pergunta que a tela responde. Na Visão geral, a pergunta é quanto há de recursos livres. Em Emendas, é quanto há em emendas e quanto já foi comprometido, por isso o total aparece ao lado do anel de empenhado. Em Compromissos, é quanto ainda falta pagar. Na área financeira, é quanto dinheiro há disponível agora. A arrecadação já aparece em destaque no gráfico, e repeti-la em tamanho grande seria redundante. Nos detalhes de secretaria, dotação e emenda, a referência é o orçamento, porque empenhado, liquidado e pago só fazem sentido em relação a ele.

Como o mesmo desenho de resumo se repete em todas as telas, quem leu uma lê todas.

[Hierarquia visual](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/)

## Valores em linhas, alinhados à direita

Números financeiros são comparados de cima para baixo. Em linhas com o rótulo à esquerda e o valor à direita, as casas decimais ficam umas sobre as outras, e a diferença entre empenhado, liquidado e pago se vê sem cálculo mental. Os algarismos tabulares, em que todo dígito tem a mesma largura, garantem esse alinhamento.

As linhas também evitam um erro concreto. Em três colunas estreitas, um valor como R$ 263.840.000 quebrava no meio, e um número partido em duas linhas pode ser lido como dois números diferentes. Num painel que orienta decisões sobre dinheiro público, um número lido errado é o pior erro possível.

Agrupar os totais num só cartão diz ao olho que eles formam um conjunto, sem precisar de bordas a mais.

[Prevenção de erros](https://www.nngroup.com/articles/slips/) · [Região comum](https://www.nngroup.com/articles/common-region/)

## Letras e áreas de toque maiores

Textos de 11 ou 12 px exigem esforço de quem já não enxerga de perto como antes. Por isso, nenhum texto secundário fica abaixo de 14 px, e nomes e valores têm 16 px. Ler sem apertar os olhos é o requisito mínimo de um painel feito para servidores de várias idades.

O mesmo raciocínio vale para o toque. Dedos não têm a precisão de um cursor, e a precisão diminui com a idade, com a pressa e com o celular numa mão só. Os botões do cabeçalho têm 44 × 44 px, a referência das diretrizes da Apple e do nível AAA da WCAG. Os botões de ação ocupam a largura toda e têm 52 px de altura. Fica difícil errar o alvo e fácil encontrar a ação principal, que está sempre no mesmo lugar e com o mesmo tamanho.

[Redimensionar texto](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html) · [Tamanho do alvo](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html)

## Espaço proporcional à relação

Respiro não é pôr mais espaço em todo lugar. A distância entre dois elementos diz ao olho se eles pertencem ao mesmo grupo. Por isso, o espaçamento segue três degraus: 16 px entre itens de um grupo, 24 px entre blocos e 32 px entre seções. Com uma escala fixa, os grupos se leem sem bordas extras, e a mesma regra pode ser levada a qualquer tela nova.

A mesma lógica explica por que algumas distâncias aumentaram e outras diminuíram. A logo e o chip de recorte são coisas diferentes, uma é a marca e a outra é o contexto, e ganharam espaço entre si para não parecerem uma peça só. O chip e o saldo da Visão geral formam um par, o recorte e o valor que ele produz, e ficaram próximos. O título de cada tela também ganhou distância do cabeçalho escuro, porque colado a ele parecia parte do cabeçalho, e não do conteúdo.

Linhas de lista com pelo menos 64 px de altura reduzem a densidade percebida e, de quebra, viram áreas de toque generosas.

[Proximidade](https://www.nngroup.com/articles/gestalt-proximity/) · [Espaçamento no Material Design](https://m3.material.io/foundations/layout/understanding-layout/spacing)

## Nada que não informe

Um ícone idêntico em todas as linhas de uma lista não ajuda a distinguir nenhuma delas. Ele só disputa espaço com o nome e o valor, que são o que a pessoa procura. Sem ele, nomes longos de dotações, fornecedores e emendas quebram em menos linhas, e o olho passa direto de um item ao seguinte. O mesmo vale para os quadrados coloridos com ícone nos cartões de valores: não acrescentavam informação e davam a todos os cartões o mesmo peso.

A regra vale para o texto também. Quando o título do painel já diz que as pendências têm mais de 30 dias, repetir isso em cada linha só alonga a lista. Descrições curtas cabem numa linha e deixam o valor em evidência.

[Design estético e minimalista](https://www.nngroup.com/articles/aesthetic-minimalist-design/)

## Dizer em palavras o que o número significa

Um percentual ao lado de um limite obriga a pessoa a fazer a conta para saber se está tudo bem. Escrever "Cumpre o mínimo" ou "Perto do alerta" tira essa carga e responde à pergunta que de fato motivou a consulta. A cor da etiqueta reforça a mensagem, mas não é a única forma de transmiti-la, o que importa para quem tem dificuldade de distinguir cores.

Pelo mesmo motivo, o título de Secretarias diz que o percentual é o orçamento empenhado. Um percentual sem nome obriga a adivinhar o que está sendo medido. Na Fila de pagamento, "42 dias" solto ao lado de um 1 sem rótulo vira "42 dias na fila · 1 empenho". Ocupa quase o mesmo espaço e não deixa dúvida para quem usa o app de vez em quando.

[Correspondência com o mundo real](https://www.nngroup.com/articles/match-system-real-world/) · [Uso da cor](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html)

## Valores comparáveis falam a mesma língua

Na Projeção de fim de ano, os cenários aparecem como saldos negativos. Se o valor de hoje aparece como um déficit positivo, comparar o presente com o fim do ano exige inverter um dos números de cabeça. Com o mesmo sinal, a comparação fica direta: basta ver se o número fica maior ou menor.

A data de posição ao lado do saldo segue a mesma ideia. O saldo de recursos livres muda todos os dias, e mostrá-lo sem data convida a usá-lo como se fosse o de hoje.

[Consistência e padrões](https://www.nngroup.com/articles/consistency-and-standards/)

## Um controle para cada decisão

O período do recorte (até quando) e a granularidade da Movimentação (por ano, por mês ou por dia) são duas perguntas diferentes. Quando os dois controles ficavam lado a lado no topo de Execução do orçamento, pareciam duas formas de fazer a mesma coisa. O recorte foi para o chip, como em todas as telas. Ano, Mês e Dia ficaram dentro do painel que eles alteram, porque um controle deve estar junto do efeito que produz.

A Movimentação vem antes da Composição porque a Composição só existe na vista por ano. Na ordem inversa, trocar a granularidade faria a tela pular.

[Proximidade](https://www.nngroup.com/articles/gestalt-proximity/)

## Opções à vista

Todas, Individual, Bancada e Anos anteriores são poucas categorias que se excluem entre si. Em abas, a pessoa vê de saída que elas existem. Num menu suspenso, precisaria lembrar que há opções escondidas e abrir o menu para descobrir quais. Reconhecer é sempre mais fácil do que lembrar.

[Reconhecer em vez de lembrar](https://www.nngroup.com/articles/recognition-and-recall/)

## O detalhe responde de onde vem e para onde vai

Quem abre uma emenda quer saber de onde vem o dinheiro e onde ele será aplicado. A fonte do recurso e o código da ação orçamentária respondem a essas duas perguntas. Sem eles, o detalhe deixa de cumprir a tarefa para a qual existe, e a equipe já conhece esses campos do app atual.

## O que já funciona fica como está

Toda mudança tem um custo: quem usa o app todos os dias precisa reaprender onde as coisas estão. Por isso, onde o app atual já responde bem à pergunta da tela, a resposta continua no mesmo lugar e com o mesmo arranjo. Em Arrecadações, o valor arrecadado ao lado do percentual do previsto diz de imediato se a receita está no ritmo esperado. Em Fontes de recurso, cada linha já diz se o dinheiro é livre ou vinculado e quanto dele foi empenhado, que é o que importa para quem vai decidir uma despesa. Em Recursos livres, a comparação com a leitura anterior continua no alto, porque a pergunta de quem acompanha o caixa todo dia é se o saldo melhorou ou piorou desde ontem.

Nesses casos, a mudança se limita ao que vale para o app inteiro: letra maior, recorte no cabeçalho, mesmo espaçamento. O conteúdo e a ordem não mudam.

[Consistência e padrões](https://www.nngroup.com/articles/consistency-and-standards/)

## Mostrar a conta, não só o resultado

O saldo de recursos livres é o que foi arrecadado menos o que foi empenhado. Quando os três valores aparecem no mesmo cartão, um embaixo do outro, essa conta fica à vista. A pessoa lê o resultado e, logo abaixo, as duas parcelas que o explicam. Em cartões separados, lado a lado, ela precisaria deduzir a relação entre os números e pular de um bloco a outro para entender por que o saldo é negativo. Um número que se explica sozinho também é um número em que se confia mais.

[Hierarquia visual](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/)

## Gráficos com os números por extenso

Um gráfico mostra a tendência de relance, mas é ruim para ler valores exatos. Os rótulos de barras e pontos costumam ser miúdos e abreviados, como "23,9 mi", e são difíceis para quem tem a vista cansada. Por isso, cada gráfico vem com uma lista que se abre com um toque e traz o valor completo de cada mês em letra normal. A lista também permite que leitores de tela anunciem os números, coisa que eles não fazem com um desenho.

O gráfico, por sua vez, não repete em tamanho grande o número que já abre a tela. Ele conta só a evolução, com uma frase que diz de quanto para quanto o valor foi. Cada parte da tela responde a uma pergunta diferente, e nenhuma disputa atenção com outra para dizer a mesma coisa.

[Descrição de imagens complexas](https://www.w3.org/WAI/tutorials/images/complex/) · [Design estético e minimalista](https://www.nngroup.com/articles/aesthetic-minimalist-design/)

## A ordem de leitura segue a urgência

Na Fila de pagamento, o que pede ação é o que está atrasado há mais tempo. O total a pagar abre a tela, e as faixas de atraso vêm logo abaixo, da mais antiga para a mais recente. Assim, quem lê de cima para baixo encontra as pendências na mesma ordem em que deveria resolvê-las. O grupo com mais de 30 dias já aparece aberto, e os outros ficam fechados até que alguém toque neles. Isso poupa toques justamente no caso que mais exige atenção.

[Flexibilidade e eficiência de uso](https://www.nngroup.com/articles/flexibility-efficiency-heuristic/)

## Detalhe em página própria, dinheiro antes do cadastro

Uma folha que cobre parte da lista e precisa ser rolada por dentro é fácil de fechar sem querer. O gesto de rolar se confunde com o de arrastar a folha para baixo, e quem tem menos firmeza no toque perde o que estava lendo. Uma segunda camada aberta por cima da primeira piora isso. Numa página própria, a rolagem é a de sempre e o caminho de volta fica escrito no alto, como nos demais detalhes.

Dentro do detalhe da dotação, os valores vêm primeiro e a identificação depois. Quando um código como 4.4.90.51.00 aparece entre dois valores em reais, quem procura um valor tropeça no código, e quem procura o código precisa caçá-lo no meio dos valores. Agrupar o dinheiro, depois o movimento do mês e por fim o cadastro (secretaria, unidade, ação, fonte, natureza e código) dá a cada pessoa um lugar certo para olhar.

[Controle e liberdade do usuário](https://www.nngroup.com/articles/user-control-and-freedom/) · [Proximidade](https://www.nngroup.com/articles/gestalt-proximity/)

## Um só caminho para cada conteúdo

No app atual, o atalho Despesas leva à Execução do orçamento. Manter uma tela de Despesas separada criaria dois lugares para a mesma informação, com chance de mostrarem números ligeiramente diferentes e de a pessoa não saber qual dos dois vale. Um conteúdo, um endereço: quem toca em Despesas chega aonde sempre chegou.

[Consistência e padrões](https://www.nngroup.com/articles/consistency-and-standards/)

## Sempre há um caminho de volta

Toda tela secundária precisa mostrar de onde se veio e como voltar. Sem isso, a pessoa depende do botão do navegador ou de um gesto do sistema e pode se sentir presa numa tela sem saída visível. As telas que são a raiz de uma aba dispensam o link, porque a barra inferior já cumpre esse papel, e um "voltar" ali não teria destino claro.

[Controle e liberdade do usuário](https://www.nngroup.com/articles/user-control-and-freedom/)

## Busca, notificações e perfil juntos, no canto

Quem usa outros aplicativos procura a conta no canto superior direito. Seguir essa convenção poupa o tempo de procurar. Busca, notificações e perfil servem ao app inteiro, e não a uma tela específica, então ficam agrupados e separados das ações de cada página. Os dados da conta e o glossário ficam numa folha que só abre quando alguém pede, sem ocupar espaço na tela.

[Lei de Jakob](https://www.nngroup.com/articles/jakobs-law/)

## Um ícone para cada secretaria

Uma sigla de três letras, como URB ou SOC, precisa ser lida e decifrada, e várias siglas juntas formam uma coluna de letras parecidas. Um ícone com um coração para a Saúde ou um capelo para a Educação é reconhecido antes mesmo da leitura, e numa lista longa o olho encontra a secretaria pela forma, sem ler linha por linha. O nome continua ao lado, porque ícone sozinho é ambíguo, e é o texto que confirma.

Isso não contradiz a retirada dos ícones repetidos. Lá, o mesmo desenho aparecia em todas as linhas e não distinguia nenhuma. Aqui, cada ícone é diferente e marca uma única secretaria, então carrega informação. Também é isso que faz dele um bom atalho visual.

O fundo claro com sombra suave segue o desenho dos ícones dos ajustes do iPhone, que o público já conhece. A cor de cada secretaria fica no ícone, e não num bloco cheio, para que a lista continue calma e a cor sirva de identificação sem gritar.

[Ícones na interface](https://www.nngroup.com/articles/icon-usability/) · [Reconhecer em vez de lembrar](https://www.nngroup.com/articles/recognition-and-recall/)

## Verde para o que entra, vermelho para o que falta

Em finanças, verde e vermelho já têm significado antes de qualquer interface: verde é dinheiro que entra, vermelho é dinheiro que falta. Usar essas cores do mesmo jeito em todo o app deixa a pessoa perceber o sentido de um valor antes mesmo de ler o número. Um déficit em vermelho chama atenção sozinho, e uma arrecadação em verde se confirma de relance.

A regra vale só quando o valor tem sentido. Empenhado, liquidado e pago são etapas da despesa, e não ganhos ou perdas, por isso ficam na cor do texto. Se tudo tivesse cor, nada se destacaria, e o vermelho perderia a força de alerta. Pelo mesmo motivo, os três totais da Visão geral ficam na mesma cor: o destaque daquela tela já é o saldo.

O app atual já segue essa convenção em Movimentações do mês, com a arrecadação em verde e os pagamentos em vermelho. Estender a regra ao resto do app aproveita um código de leitura que a equipe já aprendeu, em vez de criar um novo.

A cor reforça, mas nunca é a única pista. O próprio app atual acompanha a cor com o sinal e uma seta. O sinal de menos, a palavra "Déficit" ou o rótulo "Arrecadação" dizem a mesma coisa em texto, o que garante a leitura para quem não distingue verde de vermelho.

[Uso da cor](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) · [Correspondência com o mundo real](https://www.nngroup.com/articles/match-system-real-world/)

## Cores com papéis fixos

As cores saem da própria logo: azul-noite e ciano. Assim, a logo, o cabeçalho e o ícone do app falam a mesma língua, e o produto parece um só. O azul-noite quase preto dá ao cabeçalho e ao saldo a sobriedade de uma ferramenta de trabalho e passa a sensação de tecnologia que a equipe pediu.

Cada cor tem um único papel. O ciano é sinal sobre fundo escuro. O azul elétrico é ação sobre fundo claro. Uma cor com um só significado é aprendida depressa e dispensa legenda. Empenhado, liquidado e pago são etapas de um mesmo fluxo, por isso aparecem em tons de um só azul, do claro ao escuro: a ordem fica implícita na cor.

Todos os pares de texto e fundo ficam acima dos 4,5:1 da WCAG AA. O branco sobre o azul-noite chega a 18,4:1. Isso conta para quem lê o celular sob o sol ou com o brilho baixo. A aba ativa da barra inferior é indicada pela cor e por um traço, para que o estado não dependa só da cor.

[Contraste mínimo](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) · [Uso da cor](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html)

## A letra do próprio aparelho

No iPhone, a fonte do sistema faz o painel parecer um aplicativo nativo, com o mesmo desenho de letra das mensagens e dos ajustes que a pessoa já lê todo dia. Familiaridade reduz o estranhamento e passa confiança. Fora dos aparelhos Apple, a Inter é a substituta mais próxima. As duas têm algarismos de largura fixa, que mantêm as colunas de valores alinhadas. Usar a mesma família no celular e no computador evita que o produto pareça dois.

[Tipografia nas diretrizes da Apple](https://developer.apple.com/design/human-interface-guidelines/typography)

## A mesma marca em todos os pontos de contato

A logo nova aparece no cabeçalho do celular, na barra lateral do computador, no ícone da aba do navegador e no ícone da tela inicial. É nesses lugares que a pessoa reencontra o produto, e uma marca diferente em cada um faria parecer que são produtos diferentes.

---

## O que ainda depende de confirmação

- **Qual número é o principal.** A escolha do valor em destaque de cada tela segue a gravação e a lógica da tarefa. A equipe ainda não confirmou que esses são os números mais consultados.
- **Se o chip é encontrado.** Guardar a troca de recorte atrás de um toque é uma aposta na revelação progressiva. Não houve teste com a equipe para ver se as pessoas encontram o chip sem ajuda.
- **Granularidade em Execução do orçamento.** Não está confirmado se, no app original, Ano, Mês e Dia afetavam outros blocos além da Movimentação.
- **Paleta e tipografia.** "Moderno" e "tecnológico" são critérios estéticos. Os contrastes foram medidos, mas a impressão geral não foi testada com o público. No Windows e no Android, a pessoa vê a Inter, e não a fonte da Apple.
- **Ícones das secretarias.** A escolha de cada ícone (por exemplo, mão com coração para a Assistência Social) ainda está em teste. Ícones de serviços públicos têm poucas convenções firmes, e vale confirmar com a equipe que cada um é reconhecido.
- **Verde e vermelho.** O verde e o vermelho precisam manter contraste suficiente sobre o fundo claro. Também falta confirmar se a equipe lê algum valor positivo como alerta, por exemplo um saldo a pagar alto.
- **Grupo aberto na Fila de pagamento.** Abrir só o grupo com mais de 30 dias supõe que a equipe trata primeiro o atraso mais antigo. Se a prioridade for outra, como o maior valor, a ordem e o grupo aberto devem mudar.
- **Dados fictícios.** Os números do protótipo não são os da gravação, então as comparações mostram o desenho, mas não validam os valores.

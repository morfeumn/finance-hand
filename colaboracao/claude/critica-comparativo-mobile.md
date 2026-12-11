# Crítica do comparativo móvel do Codex

**Base:** `colaboracao/codex/comparativo-mobile/` no commit 281cb3d (a pasta saiu do repositório em 11/12/2026 e continua no histórico). Revi as 20 duplas de capturas lado a lado e a página do comparativo em 1366 px e 390 px. Não naveguei pelo protótipo. As observações valem para as capturas, que estão em 390 × 844 px.

## Resumo

O "depois" resolveu os rótulos: todo valor tem nome, e o contexto de unidade e período aparece escrito. Para isso, porém, aplicou o mesmo modelo a todas as telas. Ficaram título, descrição, dois seletores, o aviso "Dados fictícios" e uma grade de cartões com ícone. O resultado perdeu hierarquia, ocupa a primeira dobra com controles e deixou de fora informações que o original já mostrava bem. Nas capturas, o original parece um app, e o depois parece um formulário.

## O que piorou

**1. Os seletores se repetem no topo de todas as telas.** Unidade e Período ocupam de 230 a 280 px antes do primeiro dado, inclusive em detalhes de um único registro (Detalhe de emenda). No original, a unidade fica num chip no cabeçalho, sempre visível e sem roubar espaço. Exemplos: em Emendas, a lista começa em y≈490, contra y≈400 no original; em Índices legais, o primeiro indicador só aparece em y≈350. *Princípio:* projeto estético e minimalista e prioridade do conteúdo ([NN/g, heurística 8](https://www.nngroup.com/articles/aesthetic-minimalist-design/)). *Sugestão:* voltar a unidade e o período para um controle compacto no cabeçalho e tirar as descrições de uma linha.

**2. Não há mais um valor principal.** Em Emendas, o total de R$ 7.006.162 e a rosca de 56% viraram quatro cartões de mesmo peso. O mesmo acontece em Financeiro e no Detalhe de emenda. Quando tudo tem o mesmo tamanho, o olho não sabe por onde começar. *Princípio:* hierarquia visual ([NN/g](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/)). *Sugestão:* manter um número em destaque por tela, com os outros em linha, como no original.

**3. Os ícones dos cartões são decorativos.** Cada cartão traz um ícone num quadrado colorido que não acrescenta informação. O próprio Codex tirou "o ícone decorativo do cartão de saldo" na Visão geral pelo mesmo motivo, e aqui o padrão volta em todas as telas.

**4. Informações úteis do original sumiram.**
- **Financeiro (01:27):** "Fontes livres · arrecadado até 09/12/2026" e "Entrou R$ 2.941.002 desde 30/11". Eram a data de corte e a variação, justamente o tipo de contexto que a etapa 01 pede. O depois diz "até a data de corte" sem dar a data, e o número do gráfico muda de medida (fontes livres, R$ 98,9 mi, para arrecadação total, R$ 288,1 mi).
- **Alertas (02:11):** "Fontes livres: saldo no banco negativo", as barras de "Secretarias acima de 90%" e a seção "Contas com saldo negativo".
- **Índices legais (01:31):** as barras com as marcas de mínimo e limite, e o limite máximo de pessoal (54%). Sobrou só o limite de alerta.
- **Emendas (00:43):** as abas Individual, Bancada e Anos anteriores viraram um menu suspenso. São opções que deixam de ser vistas ([NN/g sobre opções escondidas](https://www.nngroup.com/articles/recognition-and-recall/)).
- **Detalhe de emenda (00:46):** a fonte ("Recursos livres da prefeitura"), os centavos e o código da ação.
- **Botão central do assistente:** foi removido sem justificativa no comparativo, e "Mais" entrou no lugar.

**5. Há um erro visível em Execução do orçamento.** Na faixa Movimentação, os valores quebram no meio do número ("R$ 263.840.0 / 00") por falta de largura. Além disso, o seletor "Até dez/2026" convive com as abas Ano, Mês e Dia, que são dois controles de período na mesma tela.

**6. Cor.** O destaque verde-limão da aba ativa e do botão "6 meses" não pertence à paleta descrita (azul, turquesa, verde e uva) e briga com o cobalto. A paleta ainda não foi aprovada pela Sabrina, segundo `etapa-01-visao-geral.md`.

## Problemas do comparativo como evidência

- **Os dados mudaram junto com o desenho.** Saldo de -5.651.702 para -5.650.000, total de emendas de 7,0 mi para 1,1 mi, UBS de 401.000 para 420.000. Fica impossível separar o efeito do desenho do efeito do número. As telas comparadas deveriam usar os mesmos valores.
- **Em 6 das 20 duplas, o "antes" é o rascunho do próprio protótipo.** Em Recursos livres, as duas capturas são praticamente iguais e só a cor da aba ativa muda. Essas duplas não comparam nada com o app real e deveriam sair ou ficar separadas.
- **As justificativas não citam evidência.** Frases como "ajuda a reconhecer" e "evita reconstruir" são hipóteses, não resultados. Nenhuma aponta um trecho da gravação que mostre o problema nem um teste que mostre a melhora.

## O que funcionou

- Nomear os valores (Orçamento, Empenhado, Liquidado, Pago) e escrever "Município inteiro · posição em…" na Visão geral.
- Pontos de atenção logo abaixo do resumo, na Visão geral.
- O alinhamento da coluna de percentuais em Secretarias.
- O detalhe de emenda como tela própria, e não como folha sobreposta.
- A página do comparativo em si: navegação clara, ampliar a captura e o carimbo de tempo da gravação em cada "antes".

## Próximo passo sugerido

Para seguir uma etapa por vez, sugiro refazer só a **Visão geral** e a **Emendas** com três regras: contexto no cabeçalho e não no corpo, um valor em destaque por tela e os mesmos dados do original na comparação. Depois disso, a Sabrina decide se o padrão vale para as outras telas.

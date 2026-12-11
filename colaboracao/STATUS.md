# Finance Hand · Acompanhamento

**Etapa atual:** expansão do redesign móvel para as demais telas.
**Escopo desta rodada:** Visão geral e as demais interfaces móveis do protótipo.
**Estado:** Secretarias ganhou respiro na Visão geral. Marca, paleta, filtros e navegação foram aplicados às 17 telas móveis. A busca e o retorno da lista foram verificados em Secretarias.
**Questões abertas:** confirmar se Recursos livres acompanha a troca de unidade, o significado da data de posição e quais acessos a equipe usa com maior frequência.

## Divisão de trabalho

| Responsável | Tarefa | Onde trabalha |
| --- | --- | --- |
| Claude (sessão do projeto) | Design da interface do protótipo móvel: layout, hierarquia, cores e textos das telas. Revisão independente da gravação quando pedida. | `colaboracao/claude/`, `redesenho.css` e os arquivos de interface |
| Claude (sessão no Claude Code) | Movimento, transições, gestos e responsividade do protótipo móvel. | `colaboracao/claude/movimento/` |
| Agente de documentação | Verificar princípios de UI/UX e exemplos em produtos reais, registrando o que é aplicável e os limites. | `colaboracao/documentacao/` |
| Codex | Consolidar o diagnóstico do sistema, justificar decisões e definir as verificações de ponta a ponta. Não edita mais a interface (decisão da Sabrina em 10/12/2026). | `colaboracao/codex/` |
| Sabrina | Validar as decisões de produto e orientar o avanço. | Conversa |

Cada agente escreve na própria área. Use links para citar o trabalho do outro. O Codex registra neste status as decisões e o ponto de retomada.

## Materiais ativos

- [Movimento e responsividade do Claude](claude/movimento/README.md)
- [Redesenho da Visão geral e de Emendas](claude/redesenho/README.md) · [painel de comparação](claude/painel/index.html)
- [Comparativo móvel antes e depois](codex/comparativo-mobile/index.html) · 17 módulos e 3 telas de detalhe.
- [Decisões da Visão geral em quatro categorias](codex/decisoes-visao-geral-mobile.md)
- [Guia da proposta de logo do Claude](claude/logos/guia.html)
- [Inventário inicial de enxugamento no celular](codex/enxugamento-visao-geral-mobile.md)
- [Brief para o Claude explorar novas logos](codex/brief-logos-claude.md)
- [Análise transversal e critérios de validação](codex/analise-transversal.md)
- [Referências externas e exemplos de produto](documentacao/referencias-ui-ux.md)
- [Gravação original](referencias/finance-hand-visao-geral.mp4)
- [Revisão do Claude sobre o saldo](claude/etapa-01-revisao.md)
- [Comparação do cartão de saldo](codex/etapa-01-comparacao-cartao.png)

## Decisões registradas

- [Assinatura do Claude em uso no fluxo móvel](../marca/finance-hand-assinatura-claude-branca.svg). A proporção do SVG foi verificada em 320 e 390 px.
- [Letreiro anterior](../marca/finance-hand-bricolage-melete.svg). Finance em Bricolage Grotesque com o C em forma de nota, Hand em Melete com A e D ajustados.
- **Paleta em uso no protótipo: Noite** (proposta em 10/12/2026, ainda não aprovada pela equipe). Substitui a paleta anterior de azul #2E5EAA, turquesa #55D6BE, verde #7CEA9C e uva #5B4E77. Cores: azul-noite #0B1230 no cabeçalho e no cartão do saldo, ciano da logo #67E0FF só como sinal sobre o escuro, azul elétrico #2F4BEA em ações e dados, superfície #F5F7FB, texto #0E1630 e texto secundário #5A6480. Definida em `redesenho.css`. Contrastes medidos no [painel de comparação](claude/painel/index.html#cores).
- **Demais telas no celular (10/12/2026):** todas as telas passam a ter unidade e período no chip do cabeçalho (sem seletores no corpo); resumos viram um valor em destaque com as demais etapas em linhas; ícones repetidos em listas saem; texto secundário com no mínimo 14 px, pensando em servidores de várias idades; Índices legais dizem em palavras se cumprem o mínimo; botões de ação com largura total.
- **Tipografia: a do iOS** (pedido da equipe em 10/12/2026). Protótipo e painel usam a fonte do sistema da Apple (SF Pro) em iPhone, iPad e Mac. Em Windows e Android, onde a SF Pro não existe e não pode ser embutida pela licença da Apple, entra a Inter (OFL, em `fontes/`), a substituta mais próxima.
- **Cor pelo sentido do valor (10/12/2026):** entrada (arrecadação) em verde `.amount-gain`, déficit, perda ou valor negativo em vermelho `.amount-loss`; sem movimento fica na cor do texto. `value(amount, kind)` em `interface.js` aplica a classe. Secretarias têm ícone (fundo claro e sombra suave, estilo iOS) no lugar da sigla.
- **Painel (10/12/2026, 23h):** 18 telas, todas com gravação do app real como "antes" (`colaboracao/referencias/`). Recursos livres, Arrecadações, Fila de pagamento, Fontes de recurso e Detalhe de dotação foram refeitos a partir das gravações novas, preservando o que o app real mostra. O atalho Despesas do app real abre a Execução do orçamento, então a rota `#despesas` passa a redirecionar para `#orcamento`. Alertas e Fornecedores ficam fora do painel porque só repetiriam justificativas. Cada justificativa aparece uma única vez.
- **Execução do orçamento no celular:** o período do painel saiu dos seletores da tela e foi para o chip do cabeçalho, como em Visão geral e Emendas. Ano, Mês e Dia passam a ficar dentro do painel Movimentação, porque só mudam a granularidade dele. Assim a tela tem um único controle de período.
- O [protótipo navegável](../index.html) usa dados fictícios. As telas móveis compartilham a marca, a paleta e a navegação da proposta atual.

## Contrato com a camada de movimento

A camada de movimento (`colaboracao/claude/movimento/`) depende dos nomes listados no [README dela](claude/movimento/README.md#contrato-o-que-este-trabalho-espera-do-protótipo). Mudanças em 10/12/2026:

- **`.mobile-brand` não existe mais.** Na versão de 17 telas, o cabeçalho usa `.municipal-header` em todas as telas do celular. A regra de alvo de toque de `.mobile-brand` deve passar a valer para `.municipal-header`.
- **Novo bloco `.summary-card`** (com `.summary-hero` e `.summary-rows`) substitui `.metrics` no celular em todas as telas que usavam cartões de métrica, exceto os painéis internos.
- **Elementos novos no cabeçalho do celular:** `.context-chip` (abre o recorte no `#modal`) e `.profile-top` (abre o perfil no `#modal`). Os dois usam o mesmo `<dialog>` e a mesma `.modal-head`.
- **Execução do orçamento:** `.execution-period` não é mais gerado. No celular, o `.segments-control` fica dentro do `.panel-head` de Movimentação, como no desktop.
- Os outros nomes do contrato continuam iguais: `render()`, rotas por `location.hash`, abas, `#conteudo`, `.topbar`, `.bottom-nav`, `.sidebar`, `#modal`, `.modal-head`, `.data-row`, `.segments-control`, `.mini-progress`, `.segments`, `.dashboard-bottom`, `[data-screen]` e `body.finance-mobile`.

Mudanças de 11/12/2026, feitas pela sessão do projeto a pedido da Sabrina, dentro de `colaboracao/claude/movimento/`:

- **Rota:** `movimento.js` passa a ler `routeHash` de `interface.js` (a rota interna) antes de `location.hash`. No app do Claude o endereço não muda ao navegar.
- **Saindo de uma janela:** `interface.js` marca `data-fh-de-janela` no `<html>` e fecha o `#modal` antes de navegar. `movimento.js` então troca a tela sem View Transition e faz o conteúdo subir enquanto a janela desce.
- **Números rolando:** o valor principal (`.hero-value`, `.summary-hero strong`, `.emenda-total strong`) rola como odômetro ao abrir a tela. Revê a decisão anterior de não animar o valor.
- **Déficit pulsando (teste):** brilho suave em loop no `.hero-status` de déficit da Visão geral.
- **Tema escuro:** `tema-escuro.css` (raiz) e `html[data-tema]`, definidos por `interface.js`.

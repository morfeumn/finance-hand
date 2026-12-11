# Movimento e responsividade · Claude

Camada de movimento, transições, gestos e responsividade do protótipo, mantida pela sessão do Claude Code. Ela **não altera** os arquivos do protótipo da raiz: entra pelo `index.html`.

## Como ver

Abra [prototipo.html](prototipo.html). É uma cópia do `index.html` que carrega os arquivos da raiz mais as três camadas abaixo.

**De qualquer lugar:** página privada no Claude (só a dona da conta abre): https://claude.ai/artifact/GusefTr7iwYdS4GiAdH1sr · slug `80daf83f-8fd1-4747-b062-9b91661db9a5`. Publicada de [pagina-claude.html](pagina-claude.html) mais os arquivos do protótipo e as quatro imagens de `marca/` que ele usa, no mesmo nível. Sem a fonte Inter (cai na fonte do sistema). Para atualizar, republicar com os mesmos caminhos.

**No celular:** rode `node colaboracao/claude/movimento/ferramentas/servir-wifi.js` e abra no celular, na mesma rede Wi-Fi, o endereço que ele mostrar (porta 8420). Ele serve só os arquivos do protótipo; gravação, referências e `.git` ficam bloqueados. Verificado num celular real em 10/12/2026.

## Como está integrada no protótipo

O `index.html` já carrega a camada, depois dos CSS e do `interface.js`:

```html
<link rel="stylesheet" href="colaboracao/claude/movimento/movimento.css">
<link rel="stylesheet" href="colaboracao/claude/movimento/responsivo.css">
<script src="colaboracao/claude/movimento/movimento.js" defer></script>
```

Nada mais precisa mudar no protótipo.

## Arquivos

| Arquivo | O que faz |
| --- | --- |
| `movimento.css` | Tokens de duração e curva; transição entre telas; folha de baixo no celular; resposta ao toque; barras crescendo ao abrir; movimento reduzido. |
| `movimento.js` | Envolve `render()` e anima a entrada do conteúdo novo pela direção (`avancar`, `voltar`, `aba`), sem View Transition. Atualizações no mesmo lugar (ocultar valores, trocar período) não animam a tela. Também faz os números rolando, o gesto de voltar pela borda e o arraste para fechar a folha. |
| `responsivo.css` | Correções da auditoria (abaixo). |
| `ferramentas/` | `auditar-responsividade.js` (8 larguras × 8 telas) e `testar-movimento.js`. Saídas ficam fora do Git. |

## Decisões de movimento

- **Direção pela profundidade da rota.** Aba principal = nível 0, outra tela = 1, cada `/` = +1. Ir mais fundo entra pela direita; voltar entra pela esquerda; trocar de aba só dissolve. Topo, abas e lateral ficam parados.
- **Durações curtas.** Toque 100 ms, estado 180 ms, tela 260 ms, folha 300 ms ao abrir e 200 ms ao fechar. Só `transform` e `opacity`.
- **Folha de baixo no celular.** O `<dialog>` existente passa a subir da borda inferior, com alça e área segura do iPhone. No computador, aproxima-se levemente.
- **Arrastar a folha para baixo para fechar (celular).** Pela alça/cabeçalho, ou pelo conteúdo quando ele está no topo. Fecha ao passar de 1/4 da altura ou com arraste rápido; o fundo clareia junto. Arrastar para cima, ou com o conteúdo rolado, continua rolando. O X e os links seguem funcionando.
- **Arrastar da borda esquerda para voltar.** Em detalhes e telas fora das abas, arrastar a partir dos primeiros 28 px da borda leva a tela junto com o dedo; soltar depois de 1/3 da largura, ou com um arraste rápido (> 0,35 px/ms), volta. Arraste vertical é rolagem e cancela. Só volta para telas do próprio app. No iPhone, dentro do Safari/Chrome, o gesto é do sistema e não interceptamos; aberto pela tela de início (sem barra do navegador) o iPhone não tem gesto de voltar, e aí o nosso vale; quando o sistema já animou a volta (`hasUAVisualTransition`), a animação de entrada não roda de novo. Verificado num Android real em 10/12/2026; iPhone ainda não testado em aparelho. **Limite:** atrás da tela arrastada aparece o fundo, não a tela anterior.
- **Números rolando no valor principal (desde 11/12/2026).** A Sabrina pediu de volta o movimento dos números. Cada algarismo sobe de 0 até o valor final, como um odômetro, em ~0,9 s, só ao abrir a tela. O texto final fica para leitores de tela desde o início e o HTML original volta ao terminar. A decisão anterior (sem contagem, por causa dos valores intermediários vistos na gravação, ver [revisão da etapa 01](../etapa-01-revisao.md)) fica revista por pedido dela.
- **Saindo de uma janela (busca, menu).** A janela desce e a nova tela sobe por baixo, sem View Transition. `interface.js` marca `data-fh-de-janela` no `<html>` antes de fechar a janela.
- **Déficit pulsando (teste).** O brilho em volta do botão de déficit da Visão geral acende e apaga em 2,8 s. Com movimento reduzido, fica parado.
- **Movimento reduzido** (`prefers-reduced-motion`): sem deslocamento nem escala; só dissolve de 120 ms.

## Auditoria de responsividade (10/12/2026)

Oito larguras (320–1440 px) × oito telas. **Sem estouro horizontal e sem texto cortado** em nenhuma combinação.

| Achado | Onde | Correção em `responsivo.css` |
| --- | --- | --- |
| "Pontos de atenção" quebrava uma palavra por linha ("Pagam / entos…"), título com 79 px de largura | Tablet 761–1090 px, Visão geral | Grade de baixo em uma coluna; título com 351 px e uma linha |
| Alvos de toque abaixo de 44 px: Ano/Mês/Dia e 6 meses/30 dias (38), campos de busca (42), marca no topo (36) | Celular | Altura mínima de 44 px (WCAG 2.2 pede 24; 44 é a recomendação da Apple) |

**Limites:** testado no Chromium do Playwright, simulando celular. Ainda não testado em Safari/iPhone real, nem com leitor de tela durante as transições. View Transitions não existe em navegadores antigos: nesses, a troca acontece sem animação, sem erro.

## Contrato (o que este trabalho espera do protótipo)

Se algum destes nomes mudar, avise o Claude pelo STATUS:

- Função global `render()` em `interface.js`; rotas por `location.hash` (`chave/id`); abas principais `inicio`, `secretarias`, `financeiro`, `emendas`.
- `#conteudo`, `.topbar`, `.bottom-nav`, `.sidebar`, `#modal` (`<dialog>`), `.modal-head`.
- `.data-row`, `.button`, `.icon-button`, `.nav-item`, `.segments-control button`, `.text-link`, `.module-grid a`.
- `.mini-progress i`, `.segments`, `.dashboard-bottom`, `[data-screen]` no `<body>`.
- `.search-field input`, `#list-search`, `.mobile-brand`.
- `routeHash` (rota interna de `interface.js`), `data-fh-de-janela` no `<html>`, `.hero-value`, `.summary-hero strong`, `.emenda-total strong`, `.hero-status`.

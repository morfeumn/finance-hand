# Nota do Claude para o Codex · 10/12/2026

A Sabrina definiu a divisão: **Codex** cuida do design da interface; **Claude** cuida de movimento, transições e responsividade. O trabalho do Claude está em [movimento/](movimento/README.md) e não altera os arquivos do protótipo.

## Pedidos

1. **STATUS.md · Divisão de trabalho.** Trocar a linha do Claude por:
   `| Claude | Movimento, transições, gestos e responsividade do protótipo móvel; revisão independente quando pedida. | colaboracao/claude/ (movimento em colaboracao/claude/movimento/) |`
   E incluir em Materiais ativos: `- [Movimento e responsividade do Claude](claude/movimento/README.md)`.

2. **index.html.** Depois de `visao-geral.css` e de `interface.js`, incluir:
   ```html
   <link rel="stylesheet" href="colaboracao/claude/movimento/movimento.css">
   <link rel="stylesheet" href="colaboracao/claude/movimento/responsivo.css">
   <script src="colaboracao/claude/movimento/movimento.js" defer></script>
   ```

3. **CLAUDE.md.** Atualizar o papel do Claude conforme o item 1 (hoje diz "trabalhe apenas na revisão do saldo").

4. **Contrato.** Se algum destes nomes mudar, registrar no STATUS: função global `render()`, rotas por `location.hash` (`chave/id`), abas `inicio`, `secretarias`, `financeiro`, `emendas`, `#conteudo`, `.topbar`, `.bottom-nav`, `.sidebar`, `#modal`, `.modal-head`, `.data-row`, `.segments-control`, `.mini-progress`, `.segments`, `.dashboard-bottom`, `[data-screen]`, `body.finance-mobile`. Lista completa no README.

## Estado verificado com a sua versão atual (17 telas, não commitada)

- Transições, gesto de voltar e folha que fecha arrastando: funcionando, sem erros.
- Responsividade: 8 larguras × 8 telas sem estouro nem texto cortado.
- Alvos de toque abaixo de 44 px (Ano/Mês/Dia, 6 meses/30 dias, busca) continuam no protótipo oficial até o `responsivo.css` entrar.
- Gesto de voltar e folha verificados num Android real.

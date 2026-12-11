# Vídeo do Finance Hand · nova direção

Vídeo de 40 s (1920×1080, 30 fps) para apresentar o visual novo do app. Feito com a skill video-shotcraft no modo de criação autônoma.

- **Fonte das telas:** branch `claude/project-thread-8uu413`, protótipo `colaboracao/claude/direcao/index.html`, capturado em 390×844 @3x, temas claro e escuro. Dados fictícios do protótipo.
- **Tela antiga:** `public/telas/antigo-inicio.webp` (copiada de `colaboracao/codex/comparativo-mobile/capturas/inicio-antes.webp`, hoje no histórico do Git).
- **Marca:** `finance-hand-letreiro-branca.svg`, desenhado traço a traço no vídeo.
- **Trilha:** `bgm-tech-house.mp3` (Mixkit, licença livre da skill). Sem efeitos sonoros: o buscador de sons da skill precisa de Python, que não está instalado.

## Direção

- **Produto:** grafite `#1f1f21`, página `#efeff1`, verde `#2fb867` e vermelho `#ff5a4e` só para entrada e perda, esfera do assistente roxa e azul, fonte Inter.
- **Grafismo do vídeo:** angular. Mira em L, barras retas nas legendas, linha diagonal na troca de tema e grade técnica no fundo. Não há círculos nem cantos arredondados no grafismo; as telas mantêm as formas do próprio app.
- **Movimento:** perfil de app financeiro, com entradas por ease-out sem quique. O quique aparece só onde há impacto (o puxão no saldo e a chegada das telas no final).

## Roteiro

| # | Quadros | Cena | Efeito (cartão) | Texto |
|---|---|---|---|---|
| 1 | 0–170 | App antigo no fundo bege | typewriter-moves A | "o app que você já conhece", que vira "conhecia.", e o carimbo VERSÃO ANTIGA · DESCONTINUADA |
| 2 | 170–210 | O antigo se rasga em faixas e entra o palco escuro | tear-streak-transitions · glitch-displace | — |
| 3 | 210–340 | Mira em L trava e o letreiro se desenha | fui-hud-moves · reticle-lock-on | NOVA VERSÃO · 2026 / "Mesmas contas. Outra clareza." |
| 4 | 340–520 | Visão geral sobe e o vídeo dá um puxão no saldo | crash-zoom-punch (rebote) | "O que sobra no caixa aparece primeiro. Sem precisar procurar." |
| 5 | 520–685 | Mural de telas em cascata | page-waterfall-wall | "Arrecadação, fila, índices e projeção." |
| 6 | 685–865 | Assistente: pergunta, varredura diagonal, resposta | (troca própria, linha diagonal) | "Pergunte do seu jeito. A resposta já vem com os números." |
| 7 | 865–1015 | Linha diagonal troca o claro pelo escuro | theme-switch-moves A | "Claro ou escuro. Você escolhe." |
| 8 | 1015–1205 | Telas voam e posam com o letreiro | outro-group-photo-launch | GESTÃO FINANCEIRA MUNICIPAL |

## Como renderizar

```bash
npm install
npx remotion render src/index.ts FinanceHand out/finance-hand.mp4
npx remotion studio src/index.ts   # para ajustar no navegador
```

`out/` e `node_modules/` ficam fora do Git.

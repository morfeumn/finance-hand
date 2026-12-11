# Finance Hand

Protótipo navegável de gestão financeira municipal, com dados fictícios. Comece por [colaboracao/STATUS.md](colaboracao/STATUS.md): lá estão a etapa atual, os materiais e as decisões registradas.

Todo o trabalho do projeto é feito pelo Claude, em duas sessões com papéis separados (divisão definida pela Sabrina em 10/12/2026):

- **Sessão do projeto (design da interface).** Cuida do layout, da hierarquia, das cores e dos textos das telas. Edita os arquivos de interface da raiz (`interface.js`, `redesenho.css`, `tema-escuro.css` e os demais) e escreve em `colaboracao/claude/`. Quando a Sabrina pedir, também faz a revisão independente das gravações.
- **Sessão no Claude Code (movimento e materiais).** Cuida de movimento, transições, gestos e responsividade em [colaboracao/claude/movimento/](colaboracao/claude/movimento/README.md), e de materiais de apresentação, como o [vídeo](colaboracao/claude/video/README.md). Não altera os arquivos do protótipo da raiz. A camada de movimento entra pelo `index.html`.

Se uma sessão mudar algum nome da lista de contrato do [README do movimento](colaboracao/claude/movimento/README.md), ela registra a mudança no STATUS.

A Sabrina quer discutir uma etapa por vez. Ao propor ou questionar uma mudança, vincule a observação ao trecho da gravação (com timestamp), justifique a relação com UI ou UX e indique os limites da evidência. Separe o que aparece na tela, o que é inferência e o que depende de confirmação da equipe.

A área do Codex (`colaboracao/codex/`) e o `AGENTS.md` saíram do repositório em 11/12/2026. O conteúdo continua no histórico do Git, no commit `ea05148`.

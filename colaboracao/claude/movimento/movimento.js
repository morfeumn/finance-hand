// Finance Hand · movimento
// Responsável: Claude. Carregar DEPOIS de interface.js (com defer).
// Decide a direção da transição entre telas e envolve a troca de conteúdo numa View Transition.
// Não altera a lógica do protótipo: só envolve a função global render() do interface.js.
(() => {
  const original = window.render;
  if (typeof original !== 'function') return;

  const raiz = document.documentElement;
  const ordemAbas = ['inicio', 'secretarias', 'financeiro', 'emendas'];
  const principal = new Set(ordemAbas);
  const reduzido = window.matchMedia('(prefers-reduced-motion: reduce)');
  let rotaAnterior = location.hash.slice(1) || 'inicio';
  let fimEntrada;

  // Profundidade: aba principal = 0; outra tela = 1; cada "/" acrescenta um nível.
  const nivel = (rota) => {
    const [chave, ...resto] = rota.split('/');
    return (principal.has(chave) ? 0 : 1) + resto.length;
  };

  function direcao(de, para) {
    const a = nivel(de), b = nivel(para);
    if (b > a) return 'avancar';
    if (b < a) return 'voltar';
    // Mesmo nível: entre abas, a direção segue a ordem da barra (aba à direita entra pela direita).
    const i = ordemAbas.indexOf(de.split('/')[0]), j = ordemAbas.indexOf(para.split('/')[0]);
    if (i > -1 && j > -1 && i !== j) return j > i ? 'aba-direita' : 'aba-esquerda';
    return 'aba';
  }

  function marcarEntrada() {
    clearTimeout(fimEntrada);
    raiz.dataset.fhEntrada = '';
    fimEntrada = setTimeout(() => delete raiz.dataset.fhEntrada, 650);
  }

  // Quando a troca já foi animada por outro meio (gesto do sistema ou o nosso arraste),
  // a próxima renderização não roda a View Transition, para não animar duas vezes.
  let semTransicao = false;
  window.addEventListener('popstate', (e) => { if (e.hasUAVisualTransition) semTransicao = true; });

  window.render = function renderComMovimento(...args) {
    const rota = location.hash.slice(1) || 'inicio';
    const navegou = rota !== rotaAnterior;
    const pular = semTransicao; semTransicao = false;
    // Atualização no mesmo lugar (ocultar valores, trocar período): sem transição de tela.
    if (!navegou || pular || !document.startViewTransition) {
      const r = original.apply(this, args);
      if (navegou) marcarEntrada();
      rotaAnterior = rota;
      return r;
    }
    raiz.dataset.fhNav = reduzido.matches ? 'aba' : direcao(rotaAnterior, rota);
    rotaAnterior = rota;
    const t = document.startViewTransition(() => { original.apply(this, args); marcarEntrada(); });
    t.finished.finally(() => delete raiz.dataset.fhNav);
  };

  // O botão Voltar do navegador também deve "voltar" visualmente:
  // o popstate chega antes do hashchange, então a direção já sai certa pelo nível da rota.

  // ---------- Arrastar da borda esquerda para voltar ----------
  // Vale nas telas com "para onde voltar" (detalhes e telas fora das abas principais).
  // No iPhone (Safari/Chrome) o sistema já faz esse gesto: lá não interceptamos.
  // No iPhone aberto pela tela de início (sem barra do Safari) não existe gesto do sistema: aí o nosso vale.
  const telaInicio = navigator.standalone === true || window.matchMedia('(display-mode: standalone)').matches;
  const ios = !telaInicio && (/iP(hone|ad|od)/.test(navigator.platform) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1));
  const BORDA = 28;        // px a partir da borda em que o gesto pode começar
  const LIMIAR = 0.33;     // fração da largura para confirmar ao soltar
  const VELOCIDADE = 0.35; // px/ms: um arraste rápido confirma mesmo curto
  const conteudo = () => document.getElementById('conteudo');
  let g = null;

  // Só volta se a tela anterior também for do app (não para fora, ao abrir um link direto).
  let navegouNoApp = false;
  window.addEventListener('hashchange', () => { navegouNoApp = true; });
  const podeVoltar = () => navegouNoApp && nivel(location.hash.slice(1) || 'inicio') > 0;

  function soltar(volta) {
    const el = conteudo(), largura = window.innerWidth;
    const dur = reduzido.matches ? 0 : 200;
    el.style.transition = `transform ${dur}ms cubic-bezier(.2,0,0,1), opacity ${dur}ms`;
    if (!volta) {
      el.style.transform = '';
      el.style.opacity = '';
      setTimeout(() => { el.style.transition = ''; el.style.boxShadow = ''; }, dur);
      return;
    }
    el.style.transform = `translateX(${largura}px)`;
    el.style.opacity = '0';
    setTimeout(() => {
      semTransicao = true;
      history.back();
      // A tela anterior entra um pouco da esquerda, completando o gesto.
      const depois = () => {
        const novo = conteudo();
        novo.style.transition = 'none';
        novo.style.transform = reduzido.matches ? '' : 'translateX(-24px)';
        novo.style.opacity = '0.6'; novo.style.boxShadow = '';
        requestAnimationFrame(() => requestAnimationFrame(() => {
          novo.style.transition = `transform ${dur}ms cubic-bezier(.2,0,0,1), opacity ${dur}ms`;
          novo.style.transform = ''; novo.style.opacity = '';
          setTimeout(() => { novo.style.transition = ''; }, dur);
        }));
      };
      window.addEventListener('hashchange', () => setTimeout(depois, 0), { once: true });
    }, dur);
  }

  document.addEventListener('touchstart', (e) => {
    if (ios || e.touches.length !== 1 || !podeVoltar() || document.getElementById('modal')?.open) return;
    const t = e.touches[0];
    if (t.clientX > BORDA) return;
    g = { x0: t.clientX, y0: t.clientY, t0: performance.now(), dx: 0, ativo: false };
  }, { passive: true });

  document.addEventListener('touchmove', (e) => {
    if (!g) return;
    const t = e.touches[0];
    const dx = t.clientX - g.x0, dy = t.clientY - g.y0;
    if (!g.ativo) {
      // Decide a intenção nos primeiros 10 px: vertical é rolagem, cancela o gesto.
      if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) { g = null; return; }
      if (dx < 10) return;
      g.ativo = true;
    }
    e.preventDefault();
    g.dx = Math.max(0, dx);
    const el = conteudo();
    el.style.transition = 'none';
    el.style.transform = `translateX(${g.dx}px)`;
    el.style.boxShadow = '-12px 0 24px rgba(0,0,0,.08)';
  }, { passive: false });

  const fim = () => {
    if (!g) return;
    const { ativo, dx, t0 } = g; g = null;
    if (!ativo) return;
    const vel = dx / Math.max(1, performance.now() - t0);
    soltar(dx > window.innerWidth * LIMIAR || vel > VELOCIDADE);
  };
  document.addEventListener('touchend', fim);
  document.addEventListener('touchcancel', () => { if (g?.ativo) soltar(false); g = null; });
})();

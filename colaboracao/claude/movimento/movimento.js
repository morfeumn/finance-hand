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
  // Rota atual: a do próprio app (routeHash, em interface.js) quando existe. No app do Claude o endereço
  // não muda ao navegar, então location.hash sozinho não mostra que a tela trocou.
  const rotaAtual = () => ((typeof routeHash === 'string' ? routeHash : location.hash).slice(1) || 'inicio');
  let rotaAnterior = rotaAtual();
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
    rolarNumeros();
  }

  // ---------- Números rolando (odômetro) ----------
  // Cada algarismo do valor principal sobe de 0 até o seu valor, da direita para a esquerda, em ~0,9 s.
  // Só ao abrir a tela; o texto final fica para leitores de tela desde o começo, e o HTML original
  // volta ao terminar. Com movimento reduzido ou valores ocultos, nada acontece.
  const PRINCIPAIS = '.hero-value, .summary-hero strong, .emenda-total strong';
  let fimRolagem;
  function rolarNumeros() {
    if (reduzido.matches) return;
    clearTimeout(fimRolagem);
    const alvos = [...document.querySelectorAll(PRINCIPAIS)].filter((el) => /\d/.test(el.textContent) && !el.querySelector('.fh-odo'));
    const originais = alvos.map((el) => [el, el.innerHTML]);
    alvos.forEach((el) => {
      const texto = el.textContent.trim();
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      const nos = [];
      while (walker.nextNode()) nos.push(walker.currentNode);
      const total = (texto.match(/\d/g) || []).length;
      let i = 0;
      nos.forEach((no) => {
        if (!/\d/.test(no.textContent)) return;
        const span = document.createElement('span');
        span.setAttribute('aria-hidden', 'true');
        span.className = 'fh-odo';
        span.innerHTML = [...no.textContent].map((c) => {
          if (!/\d/.test(c)) return `<span class="fh-odo-sep">${c}</span>`;
          const atraso = (total - 1 - i++) * 35;
          return `<span class="fh-odo-dig"><span class="fh-odo-col" style="--d:${c};--atraso:${atraso}ms">${'0123456789'.split('').map((n) => `<span>${n}</span>`).join('')}</span></span>`;
        }).join('');
        no.replaceWith(span);
      });
      const lido = document.createElement('span');
      lido.className = 'sr-only';
      lido.textContent = texto;
      el.append(lido);
    });
    fimRolagem = setTimeout(() => originais.forEach(([el, html]) => { if (el.isConnected && el.querySelector('.fh-odo')) el.innerHTML = html; }), 1400);
  }

  // Quando a troca já foi animada por outro meio (gesto do sistema ou o nosso arraste),
  // a próxima renderização não roda a View Transition, para não animar duas vezes.
  let semTransicao = false;
  window.addEventListener('popstate', (e) => { if (e.hasUAVisualTransition) semTransicao = true; });

  // Troca de tela sem View Transition (desde 11/12/2026). A View Transition congela a página inteira
  // enquanto anima; no app do Claude no Android isso deixou a barra de baixo sem resposta. Agora só o
  // conteúdo novo entra animado (Web Animations), e a página continua recebendo toques o tempo todo.
  const ENTRADAS = {
    avancar: 'translateX(var(--d))', voltar: 'translateX(calc(var(--d) * -1))',
    'aba-direita': 'translateX(var(--d))', 'aba-esquerda': 'translateX(calc(var(--d) * -1))',
    aba: 'none', janela: 'translateY(14px)',
  };
  window.render = function renderComMovimento(...args) {
    const rota = rotaAtual();
    const navegou = rota !== rotaAnterior;
    const pular = semTransicao; semTransicao = false;
    const deJanela = 'fhDeJanela' in raiz.dataset;
    delete raiz.dataset.fhDeJanela;
    const tipo = deJanela ? 'janela' : direcao(rotaAnterior, rota);
    rotaAnterior = rota;
    const r = original.apply(this, args);
    // Atualização no mesmo lugar (ocultar valores, trocar período): sem animação de tela.
    if (!navegou) return r;
    marcarEntrada();
    const conteudo = document.getElementById('conteudo');
    if (pular || reduzido.matches || !conteudo?.animate) return r;
    conteudo.getAnimations().forEach((a) => a.cancel());
    const desloca = tipo === 'janela' ? 'translateY(14px)' : ENTRADAS[tipo].replace(/var\(--d\)/g, '32px');
    conteudo.animate([{ opacity: 0, transform: desloca }, { opacity: 1, transform: 'none' }],
      { duration: 300, delay: tipo === 'janela' ? 60 : 0, easing: 'cubic-bezier(.2, 0, 0, 1)', fill: 'backwards' });
    return r;
  };

  // Primeira abertura: o valor principal também rola.
  requestAnimationFrame(rolarNumeros);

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
  // ---------- Arrastar a folha de baixo para fechar (celular) ----------
  // Começa pela alça/cabeçalho, ou pelo conteúdo quando ele já está rolado até o topo.
  const celular = window.matchMedia('(max-width: 760px)');
  let f = null;

  function soltarFolha(fecha) {
    const d = document.getElementById('modal');
    const dur = reduzido.matches ? 0 : (fecha ? 200 : 260);
    d.style.transition = `transform ${dur}ms cubic-bezier(${fecha ? '.3,0,1,1' : '.2,0,0,1'})`;
    d.style.transform = fecha ? 'translateY(100%)' : '';
    d.style.setProperty('--fh-arraste', fecha ? '1' : '0');
    setTimeout(() => {
      if (fecha) d.close();
      requestAnimationFrame(() => { d.style.transition = ''; d.style.transform = ''; d.style.removeProperty('--fh-arraste'); });
    }, dur);
  }

  document.addEventListener('touchstart', (e) => {
    const d = document.getElementById('modal');
    if (!celular.matches || !d?.open || e.touches.length !== 1 || !d.contains(e.target)) return;
    const naAlca = !!e.target.closest('.modal-head');
    const corpo = d.querySelector('.modal-body');
    const noTopo = d.scrollTop <= 0 && (!corpo || corpo.scrollTop <= 0);
    if (!naAlca && !noTopo) return;
    // Campos e botões do cabeçalho continuam funcionando normalmente.
    if (e.target.closest('input, select, textarea')) return;
    f = { y0: e.touches[0].clientY, x0: e.touches[0].clientX, t0: performance.now(), dy: 0, ativo: false, h: d.getBoundingClientRect().height };
  }, { passive: true });

  document.addEventListener('touchmove', (e) => {
    if (!f) return;
    const dy = e.touches[0].clientY - f.y0, dx = e.touches[0].clientX - f.x0;
    if (!f.ativo) {
      if (dy < 0 || Math.abs(dx) > Math.abs(dy)) { f = null; return; } // para cima = rolar; lateral = ignora
      if (dy < 8) return;
      f.ativo = true;
    }
    e.preventDefault();
    f.dy = Math.max(0, dy);
    const d = document.getElementById('modal');
    d.style.transition = 'none';
    d.style.transform = `translateY(${f.dy}px)`;
    d.style.setProperty('--fh-arraste', Math.min(1, f.dy / f.h).toFixed(3));
  }, { passive: false });

  document.addEventListener('touchend', () => {
    if (!f) return;
    const { ativo, dy, t0, h } = f; f = null;
    if (!ativo) return;
    const vel = dy / Math.max(1, performance.now() - t0);
    soltarFolha(dy > h * 0.25 || vel > VELOCIDADE);
  });
  document.addEventListener('touchcancel', () => { if (f?.ativo) soltarFolha(false); f = null; });

  document.addEventListener('touchend', fim);
  document.addEventListener('touchcancel', () => { if (g?.ativo) soltar(false); g = null; });
})();

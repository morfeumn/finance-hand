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

  window.render = function renderComMovimento(...args) {
    const rota = location.hash.slice(1) || 'inicio';
    const navegou = rota !== rotaAnterior;
    // Atualização no mesmo lugar (ocultar valores, trocar período): sem transição de tela.
    if (!navegou || !document.startViewTransition) {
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
})();

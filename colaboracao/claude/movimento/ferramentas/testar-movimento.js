// Teste do prototipo.html com movimento e responsividade.
const path = require('path');
const RAIZ = path.resolve(__dirname, '../../../..');
const { chromium } = require(path.join(RAIZ, '.tools/playwright/node_modules/playwright'));
const URL0 = 'file:///' + RAIZ.replace(/\\/g, '/') + '/colaboracao/claude/movimento/prototipo.html';
const OUT = path.join(__dirname, 'capturas');

// Registra a direção que movimento.js marca no <html> durante a próxima navegação.
const navegarEObservar = (hash) => new Promise((ok) => {
  const vistos = [];
  const mo = new MutationObserver(() => { const d = document.documentElement.dataset.fhNav; if (d) vistos.push(d); });
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-fh-nav'] });
  location.hash = hash;
  setTimeout(() => { mo.disconnect(); ok(vistos[0] || '(nenhuma)'); }, 400);
});

(async () => {
  const b = await chromium.launch();
  const erros = [];
  // Celular
  const c = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const p = await c.newPage();
  p.on('pageerror', (e) => erros.push(e.message));
  p.on('console', (m) => m.type() === 'error' && erros.push(m.text()));
  await p.goto(URL0 + '#inicio'); await p.waitForTimeout(400);
  console.log('render envolvido:', await p.evaluate(() => window.render.name));
  // Navegar para um detalhe e medir a direção marcada durante a transição
  const dir = await p.evaluate(navegarEObservar, 'recursos/inicio');
  console.log('direção ao abrir recursos/inicio:', dir);
  await p.waitForTimeout(150); await p.screenshot({ path: path.join(OUT, 'mov-meio-transicao.png') });
  await p.waitForTimeout(500);
  const volta = await p.evaluate(navegarEObservar, 'inicio');
  console.log('direção ao voltar para inicio:', volta);
  await p.waitForTimeout(700);
  // Folha de baixo
  await p.locator('[data-action="more"]').filter({ visible: true }).first().click();
  await p.waitForTimeout(60); await p.screenshot({ path: path.join(OUT, 'mov-folha-abrindo.png') });
  await p.waitForTimeout(400);
  const caixa = await p.locator('#modal').boundingBox();
  console.log('folha: topo', Math.round(caixa.y), 'base', Math.round(caixa.y + caixa.height), 'largura', Math.round(caixa.width));
  await p.screenshot({ path: path.join(OUT, 'mov-folha-aberta.png') });
  await p.keyboard.press('Escape'); await p.waitForTimeout(350);
  console.log('folha fechada:', !(await p.evaluate(() => document.getElementById('modal').open)));
  // Alvos de toque
  await p.goto(URL0 + '#orcamento/inicio'); await p.waitForTimeout(500);
  console.log('Ano/Mês/Dia alturas:', await p.$$eval('.segments-control button', (bs) => bs.map((x) => Math.round(x.getBoundingClientRect().height)).join(',')));
  await c.close();
  // Tablet
  const t = await b.newPage({ viewport: { width: 768, height: 1024 }, deviceScaleFactor: 2 });
  t.on('pageerror', (e) => erros.push(e.message));
  await t.goto(URL0 + '#inicio'); await t.waitForTimeout(500);
  console.log('tablet, título "Pagamentos…" largura:', await t.evaluate(() => {
    const s = [...document.querySelectorAll('.data-row .row-main strong')].find((x) => x.textContent.startsWith('Pagamentos'));
    const r = s.getBoundingClientRect(); return Math.round(r.width) + 'px, ' + Math.round(r.height) + 'px de altura';
  }));
  await t.screenshot({ path: path.join(OUT, 'mov-tablet-inicio.png'), fullPage: true });
  // Movimento reduzido
  const r = await b.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  const rp = await r.newPage(); await rp.goto(URL0 + '#inicio'); await rp.waitForTimeout(300);
  console.log('reduzido, direção:', await rp.evaluate(navegarEObservar, 'recursos/inicio'));
  await b.close();
  console.log('erros:', erros.length ? erros : 'nenhum');
})();

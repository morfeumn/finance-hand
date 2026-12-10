// Testa arrastar a folha do "Mais" para baixo para fechar (toques simulados, Android).
const path = require('path');
const RAIZ = path.resolve(__dirname, '../../../..');
const { chromium } = require(path.join(RAIZ, '.tools/playwright/node_modules/playwright'));
const PAG = 'file:///' + RAIZ.replace(/\\/g, '/') + '/colaboracao/claude/movimento/prototipo.html';
const OUT = path.join(__dirname, 'capturas');

(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 });
  const p = await ctx.newPage();
  const erros = []; p.on('pageerror', (e) => erros.push(e.message));
  const cdp = await ctx.newCDPSession(p);
  const toque = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] });
  async function arrastar(x, y0, y1, passos, ms, foto) {
    await toque('touchStart', x, y0);
    for (let i = 1; i <= passos; i++) {
      await toque('touchMove', x, y0 + (y1 - y0) * i / passos);
      await p.waitForTimeout(ms / passos);
      if (foto && i === Math.round(passos / 2)) await p.screenshot({ path: path.join(OUT, foto) });
    }
    await toque('touchEnd'); await p.waitForTimeout(500);
  }
  const aberta = () => p.evaluate(() => document.getElementById('modal').open);
  const abrir = async () => { await p.locator('#bottom-nav [data-action="more"]').click(); await p.waitForTimeout(450); };
  const topoFolha = async () => Math.round((await p.locator('#modal').boundingBox()).y);

  await p.goto(PAG + '#inicio'); await p.waitForTimeout(400);
  await abrir(); const y = await topoFolha();
  console.log('topo da folha:', y);

  await arrastar(195, y + 15, y + 80, 6, 500);
  console.log('1. arraste curto e lento pela alça → continua aberta:', await aberta(), '· voltou ao lugar:', (await topoFolha()) === y);

  await arrastar(195, y + 15, y + 400, 10, 500, 'folha-meio.png');
  console.log('2. arraste longo pela alça → fechou:', !(await aberta()));

  await abrir();
  await arrastar(195, y + 200, y + 320, 4, 60);
  console.log('3. arraste rápido pelo conteúdo no topo → fechou:', !(await aberta()));

  await abrir();
  await p.evaluate(() => { document.getElementById('modal').scrollTop = 200; });
  await arrastar(195, y + 300, y + 600, 8, 400);
  console.log('4. conteúdo rolado, arraste para baixo rola, não fecha → aberta:', await aberta());

  await p.evaluate(() => { document.getElementById('modal').scrollTop = 0; });
  await arrastar(195, y + 400, y + 150, 6, 300);
  console.log('5. arraste para cima não fecha → aberta:', await aberta());

  await p.locator('#modal a[href]').first().click(); await p.waitForTimeout(500);
  console.log('6. toque num módulo ainda navega →', await p.evaluate(() => location.hash), '· folha fechada:', !(await aberta()));

  await abrir();
  await p.locator('#modal .modal-head button').click(); await p.waitForTimeout(400);
  console.log('7. botão X ainda fecha:', !(await aberta()));
  console.log('8. estilo residual na folha:', await p.evaluate(() => document.getElementById('modal').getAttribute('style') || '(vazio)'));
  await b.close();
  console.log('erros:', erros.length ? erros : 'nenhum');
})();

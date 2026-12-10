// Testa o arraste da borda esquerda para voltar, com toques simulados (CDP) num celular Android.
const path = require('path');
const RAIZ = path.resolve(__dirname, '../../../..');
const { chromium } = require(path.join(RAIZ, '.tools/playwright/node_modules/playwright'));
const PAG = 'file:///' + RAIZ.replace(/\\/g, '/') + '/colaboracao/claude/movimento/prototipo.html';
const OUT = path.join(__dirname, 'capturas');

(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1,
    userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Mobile Safari/537.36' });
  const p = await ctx.newPage();
  const erros = []; p.on('pageerror', (e) => erros.push(e.message));
  const cdp = await ctx.newCDPSession(p);
  const toque = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] });
  async function arrastar(x0, x1, passos, ms, foto) {
    await toque('touchStart', x0, 400);
    for (let i = 1; i <= passos; i++) {
      await toque('touchMove', x0 + (x1 - x0) * i / passos, 400 + i);
      await p.waitForTimeout(ms / passos);
      if (foto && i === Math.round(passos / 2)) await p.screenshot({ path: path.join(OUT, foto) });
    }
    await toque('touchEnd'); await p.waitForTimeout(700);
  }
  const rota = () => p.evaluate(() => location.hash);

  await p.goto(PAG + '#inicio'); await p.waitForTimeout(400);
  await p.locator('#conteudo a[href^="#secretarias/"]').first().click(); await p.waitForTimeout(600);
  console.log('1. abriu detalhe:', await rota());

  await arrastar(10, 90, 8, 400);
  console.log('2. arraste curto e lento (80px) → continua:', await rota());

  await arrastar(10, 300, 10, 500, 'gesto-meio.png');
  console.log('3. arraste longo (290px) → voltou para:', await rota());

  await p.locator('#conteudo a[href^="#secretarias/"]').first().click(); await p.waitForTimeout(600);
  await arrastar(10, 110, 4, 80);
  console.log('4. arraste curto e rápido → voltou para:', await rota());

  await arrastar(10, 300, 10, 400);
  console.log('5. em aba principal, arraste não faz nada:', await rota());

  await p.locator('#conteudo a[href^="#secretarias/"]').first().click(); await p.waitForTimeout(600);
  await arrastar(200, 380, 8, 300);
  console.log('6. arraste começando no meio da tela → continua:', await rota());

  const estilo = await p.evaluate(() => document.getElementById('conteudo').getAttribute('style') || '(vazio)');
  console.log('7. estilo residual no conteúdo:', estilo);

  // iPhone: o gesto é do sistema, não interceptamos
  const ip = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true,
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1' });
  const ipp = await ip.newPage();
  await ipp.addInitScript(() => Object.defineProperty(navigator, 'platform', { get: () => 'iPhone' }));
  await ipp.goto(PAG + '#inicio'); await ipp.waitForTimeout(300);
  await ipp.locator('#conteudo a[href^="#secretarias/"]').first().click(); await ipp.waitForTimeout(500);
  const c2 = await ip.newCDPSession(ipp);
  await c2.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 10, y: 400 }] });
  for (let i = 1; i <= 8; i++) await c2.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: 10 + i * 36, y: 400 }] });
  await c2.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await ipp.waitForTimeout(600);
  console.log('8. iPhone: deixa para o sistema →', await ipp.evaluate(() => location.hash));
  // iPhone pela tela de início: sem gesto do sistema, o nosso deve valer
  const sa = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const sap = await sa.newPage();
  await sap.addInitScript(() => { Object.defineProperty(navigator, 'platform', { get: () => 'iPhone' }); Object.defineProperty(navigator, 'standalone', { get: () => true }); });
  await sap.goto(PAG + '#inicio'); await sap.waitForTimeout(300);
  await sap.locator('#conteudo a[href^="#secretarias/"]').first().click(); await sap.waitForTimeout(500);
  const c3 = await sa.newCDPSession(sap);
  await c3.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 10, y: 400 }] });
  for (let i = 1; i <= 8; i++) await c3.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: 10 + i * 36, y: 400 }] });
  await c3.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await sap.waitForTimeout(700);
  console.log('9. iPhone pela tela de início: nosso gesto volta →', await sap.evaluate(() => location.hash));
  await b.close();  console.log('erros:', erros.length ? erros : 'nenhum');
})();

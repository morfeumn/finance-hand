// Teste por cliques reais nas abas e links (o teste anterior só mudava location.hash).
const path = require('path');
const RAIZ = path.resolve(__dirname, '../../../..');
const { chromium } = require(path.join(RAIZ, '.tools/playwright/node_modules/playwright'));
const PAG = 'file:///' + RAIZ.replace(/\\/g, '/') + '/colaboracao/claude/movimento/prototipo.html';
const OUT = path.join(__dirname, 'capturas');

(async () => {
  const b = await chromium.launch();
  const erros = [];
  for (const [nome, vp] of [['celular', { width: 390, height: 844 }], ['computador', { width: 1280, height: 860 }]]) {
    const p = await b.newPage({ viewport: vp, deviceScaleFactor: 1 });
    p.on('pageerror', (e) => erros.push(nome + ': ' + e.message));
    p.on('console', (m) => m.type() === 'error' && erros.push(nome + ': ' + m.text()));
    await p.goto(PAG + '#inicio'); await p.waitForTimeout(400);
    await p.evaluate(() => {
      window.__dirs = [];
      new MutationObserver(() => { const d = document.documentElement.dataset.fhNav; if (d) window.__dirs.push(d); })
        .observe(document.documentElement, { attributes: true, attributeFilter: ['data-fh-nav'] });
    });
    const nav = nome === 'celular' ? '#bottom-nav' : '#sidebar';
    for (const alvo of ['secretarias', 'financeiro', 'inicio']) {
      await p.locator(`${nav} a[href="#${alvo}"]`).first().click();
      await p.waitForTimeout(120);
      if (alvo === 'secretarias') await p.screenshot({ path: path.join(OUT, `clique-${nome}-meio.png`) });
      await p.waitForTimeout(400);
      console.log(`${nome}: clique em ${alvo} → página ${p.url().endsWith('prototipo.html#' + alvo) ? 'certa' : 'ERRADA: ' + p.url()}`);
    }
    await p.locator('#conteudo a[href^="#secretarias/"]').first().click(); await p.waitForTimeout(500);
    await p.goBack(); await p.waitForTimeout(500);
    console.log(`${nome}: direções registradas →`, (await p.evaluate(() => window.__dirs)).join(', '));
    console.log(`${nome}: imagens quebradas →`, await p.$$eval('img', (is) => is.filter((i) => !i.naturalWidth).length));
    await p.close();
  }
  await b.close();
  console.log('erros:', erros.length ? erros : 'nenhum');
})();

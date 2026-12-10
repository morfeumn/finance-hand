// Auditoria de responsividade do protótipo Finance Hand.
// Uso: node auditar-responsividade.js  (Playwright instalado em INTERFACES/.tools/playwright)
// Saída: relatorio-responsividade.json e capturas em ./capturas/ (fora do Git, ver .gitignore da pasta).
const path = require('path');
const fs = require('fs');
const RAIZ = path.resolve(__dirname, '../../../..');
const { chromium } = require(path.join(RAIZ, '.tools/playwright/node_modules/playwright'));

const LARGURAS = [320, 360, 390, 430, 768, 1024, 1280, 1440];
const ROTAS = ['inicio', 'orcamento/inicio', 'recursos/inicio', 'alertas', 'pagamentos/inicio', 'secretarias', 'financeiro', 'emendas'];
const CAPTURAS = path.join(__dirname, 'capturas');
fs.mkdirSync(CAPTURAS, { recursive: true });

(async () => {
  const b = await chromium.launch();
  const out = [];
  for (const w of LARGURAS) {
    const ctx = await b.newContext({ viewport: { width: w, height: w < 761 ? 844 : 900 }, deviceScaleFactor: 2, hasTouch: w < 761, isMobile: w < 761 });
    const p = await ctx.newPage();
    for (const r of ROTAS) {
      await p.goto('file:///' + RAIZ.replace(/\\/g, '/') + '/index.html#' + r);
      await p.waitForTimeout(350);
      const achados = await p.evaluate((w) => {
        const doc = document.documentElement;
        const res = { estouroHorizontal: doc.scrollWidth - doc.clientWidth, fora: [], cortado: [], alvosPequenos: [] };
        const nome = (el) => (el.getAttribute('aria-label') || el.textContent || el.className || el.tagName).trim().replace(/\s+/g, ' ').slice(0, 50);
        for (const el of document.querySelectorAll('body *')) {
          const cs = getComputedStyle(el);
          if (cs.display === 'none' || cs.visibility === 'hidden' || el.closest('dialog:not([open])') || el.closest('.sr-only')) continue;
          const r = el.getBoundingClientRect();
          if (!r.width || !r.height) continue;
          if (r.right > w + 1 && cs.position !== 'fixed') res.fora.push(`${el.tagName.toLowerCase()}.${[...el.classList].join('.')} "${nome(el)}" → ${Math.round(r.right)}px`);
          if (el.children.length === 0 && el.scrollWidth > el.clientWidth + 1 && ['hidden', 'clip'].includes(cs.overflowX) && cs.textOverflow !== 'ellipsis')
            res.cortado.push(`"${nome(el)}" (${el.scrollWidth}>${el.clientWidth})`);
          if (w < 761 && el.matches('a[href], button, select, input, [role=button]')) {
            if (r.width < 44 || r.height < 44) res.alvosPequenos.push(`"${nome(el)}" ${Math.round(r.width)}×${Math.round(r.height)}`);
          }
        }
        res.fora = [...new Set(res.fora)].slice(0, 8); res.cortado = [...new Set(res.cortado)].slice(0, 8); res.alvosPequenos = [...new Set(res.alvosPequenos)].slice(0, 12);
        return res;
      }, w);
      out.push({ largura: w, rota: r, ...achados });
      if (['inicio', 'recursos/inicio', 'alertas'].includes(r) && [320, 390, 768, 1280].includes(w))
        await p.screenshot({ path: path.join(CAPTURAS, `${r.replace('/', '-')}-${w}.png`), fullPage: true });
    }
    await ctx.close();
  }
  await b.close();
  fs.writeFileSync(path.join(__dirname, 'relatorio-responsividade.json'), JSON.stringify(out, null, 2));
  const resumo = out.filter((o) => o.estouroHorizontal > 0 || o.fora.length || o.cortado.length || o.alvosPequenos.length);
  for (const o of resumo) console.log(`${o.largura}px #${o.rota}: estouro=${o.estouroHorizontal} fora=${o.fora.length} cortado=${o.cortado.length} alvos<44=${o.alvosPequenos.length}`);
  console.log('total de combinações:', out.length, '· com achados:', resumo.length);
})();

// Serve só o protótipo na rede local para abrir no celular.
// Uso: node servir-wifi.js   → abre http://<ip-do-computador>:8420 no celular (mesma rede Wi-Fi).
// Lista fechada de arquivos: gravação, referências, .git e o resto do projeto ficam bloqueados.
const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');
const RAIZ = path.resolve(__dirname, '../../../..');
const PORTA = 8420;

const PERMITIDOS = [
  /^\/(interface\.css|visao-geral\.css|icones\.js|dados\.js|interface\.js)$/,
  /^\/marca\/[\w.-]+\.svg$/,
  /^\/fontes\/[\w.-]+\.woff2$/,
  /^\/colaboracao\/claude\/movimento\/(prototipo\.html|movimento\.css|movimento\.js|responsivo\.css)$/,
];
const TIPOS = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };

http.createServer((req, res) => {
  let rota = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (rota === '/') { res.writeHead(302, { Location: '/colaboracao/claude/movimento/prototipo.html' }); return res.end(); }
  if (rota.includes('..') || !PERMITIDOS.some((r) => r.test(rota))) { res.writeHead(404); return res.end('Não encontrado'); }
  const arq = path.join(RAIZ, rota);
  fs.readFile(arq, (erro, dados) => {
    if (erro) { res.writeHead(404); return res.end('Não encontrado'); }
    res.writeHead(200, { 'Content-Type': TIPOS[path.extname(arq)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    res.end(dados);
  });
}).listen(PORTA, '0.0.0.0', () => {
  const ips = Object.values(os.networkInterfaces()).flat().filter((i) => i.family === 'IPv4' && !i.internal).map((i) => i.address);
  console.log('Protótipo disponível em:');
  for (const ip of ips) console.log(`  http://${ip}:${PORTA}`);
});

const $ = (selector) => document.querySelector(selector);
const money = (value) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(value);
const integer = (value) => new Intl.NumberFormat('pt-BR').format(value);
const percent = (part, total) => total ? new Intl.NumberFormat('pt-BR', { style: 'percent', maximumFractionDigits: 1 }).format(part / total) : '0%';
const normalize = (value) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const esc = (value) => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);

function icon(name, size = 20) {
  const nodes = lucide[name].map(([tag, attrs]) => '<' + tag + ' ' + Object.entries(attrs).map(([key, value]) => key + '="' + value + '"').join(' ') + ' />').join('');
  return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + nodes + '</svg>';
}

// Ícone de cada secretaria (Lucide), no lugar da sigla.
const deptIcons = { administracao: 'briefcase-business', financas: 'coins', educacao: 'graduation-cap', saude: 'heart-pulse', urbano: 'building', social: 'hand-heart' };
const deptIcon = (item) => deptIcons[item.id] || 'building-2';

const menu = {
  inicio: ['Visão geral', 'layout-dashboard'],
  secretarias: ['Secretarias', 'building-2'],
  financeiro: ['Financeiro', 'chart-no-axes-combined'],
  emendas: ['Emendas', 'flag'],
  orcamento: ['Execução do orçamento', 'chart-pie'],
  dotacoes: ['Dotações', 'files'],
  compromissos: ['Compromissos', 'clipboard-list'],
  fornecedores: ['Fornecedores', 'users-round'],
  alertas: ['Alertas', 'bell'],
  recursos: ['Recursos livres', 'wallet'],
  receitas: ['Arrecadações', 'coins'],
  pagamentos: ['Fila de pagamento', 'clock-3'],
  despesas: ['Despesas', 'receipt-text'],
  indices: ['Índices legais', 'scale'],
  projecao: ['Projeção de fim de ano', 'chart-line'],
  fontes: ['Fontes de recurso', 'landmark'],
  reuniao: ['Para a reunião', 'file-text'],
};
const principal = ['inicio', 'secretarias', 'financeiro', 'emendas'];
const operacao = ['orcamento', 'dotacoes', 'compromissos', 'fornecedores'];
const secondary = ['recursos', 'receitas', 'pagamentos', 'indices', 'projecao', 'fontes', 'reuniao'];
const definitions = [
  ['Orçamento', 'Valor previsto para as despesas no recorte selecionado.'],
  ['Empenhado', 'Parte do orçamento reservada para uma obrigação.'],
  ['Liquidado', 'Parte empenhada cuja entrega ou prestação foi verificada. O valor pode incluir pagamentos já realizados.'],
  ['Pago', 'Parte liquidada que já foi desembolsada.'],
  ['Saldo disponível', 'Orçamento menos o valor empenhado.'],
  ['Recursos livres', 'Recursos sem destinação vinculada neste painel. O saldo financeiro e o saldo disponível do orçamento medem coisas diferentes.'],
  ['Compromissos em aberto', 'Valores empenhados que ainda precisam ser liquidados ou pagos.'],
];
// Tema: claro, escuro ou o do sistema. A escolha fica guardada no aparelho quando o navegador permite.
const darkSystem = matchMedia('(prefers-color-scheme: dark)');
const theme = { choice: (() => { try { return localStorage.getItem('fh-tema') || 'claro'; } catch { return 'claro'; } })() };
function applyTheme() {
  const dark = theme.choice === 'escuro' || (theme.choice === 'sistema' && darkSystem.matches);
  document.documentElement.dataset.tema = dark ? 'escuro' : 'claro';
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#000000' : '#f7f6fb');
}
applyTheme();
darkSystem.addEventListener('change', applyTheme);

const state = { scope: 'municipio', period: 'dez', hidden: false, query: '', filter: '', sort: '', range: '6', unit: 'ano', view: {} };

// Rota atual guardada pelo próprio app. Em visualizadores que bloqueiam a troca de endereço (como o
// protótipo publicado aberto no app do Claude), os links "#..." não mudam location.hash; o app navega mesmo assim.
let routeHash = location.hash;
function go(hash, { replace = false } = {}) {
  hash = hash.startsWith('#') ? hash : '#' + hash;
  const base = location.href.split('#')[0];
  const oldURL = base + routeHash;
  routeHash = hash;
  try { history[replace ? 'replaceState' : 'pushState'](null, '', hash); } catch { /* sem histórico: só a rota interna muda */ }
  window.dispatchEvent(new HashChangeEvent('hashchange', { oldURL, newURL: base + hash }));
}
window.addEventListener('popstate', () => { routeHash = location.hash; });

function getRoute(hash = routeHash) {
  const [key, id] = hash.slice(1).split('/');
  return menu[key] ? { key, id } : { key: 'inicio' };
}

function lookup(id) {
  return departamentos.find((item) => item.id === id);
}

function scoped(items) {
  return items.filter((item) => state.scope === 'municipio' || (item.sec || item.id) === state.scope);
}

function snapshot(item) {
  const period = recortes[state.period];
  return {
    ...item,
    orcamento: item.orcamento,
    empenhado: Math.round(item.empenhado * period.fator),
    liquidado: Math.round(item.liquidado * period.fator),
    pago: Math.round(item.pago * period.fator),
    receita: Math.round((item.receita || 0) * period.fator),
    livre: Math.round((item.livre || 0) * period.caixa),
    fila: Math.round((item.fila || 0) * period.caixa),
  };
}

function totals(items) {
  const fields = ['orcamento', 'empenhado', 'liquidado', 'pago', 'receita', 'livre', 'fila', 'lancamentos'];
  return Object.fromEntries(fields.map((field) => [field, items.reduce((sum, item) => sum + (item[field] || 0), 0)]));
}

const current = () => scoped(departamentos).map(snapshot);
const balance = (item) => item.orcamento - item.empenhado;
const scopeLabel = () => lookup(state.scope)?.nome || 'Município inteiro';
// Cor pelo sentido do valor: verde para entrada (gain), vermelho para déficit ou perda (loss ou valor negativo), cor do texto para o resto e para zero.
const tone = (amount, kind = '') => amount < 0 ? 'loss' : amount > 0 ? kind : '';
const value = (amount, kind = '') => {
  if (state.hidden) return '••••••';
  const sense = tone(amount, kind);
  return sense ? `<span class="amount-${sense}">${money(amount)}</span>` : money(amount);
};

function button(label, action, symbol, variant = '') {
  return `<button type="button" class="button ${variant}" data-action="${action}">${symbol ? icon(symbol, 18) : ''}<span>${label}</span></button>`;
}

function jump(key, label = menu[key][0], variant = 'button', symbol = 'arrow-right') {
  return `<a href="#${key}" class="${variant}"><span>${label}</span>${icon(symbol, 17)}</a>`;
}

function navItem(key, active, current = 'page') {
  return `<a class="nav-item${active === key ? ' active' : ''}" href="#${key}" ${active === key ? `aria-current="${current}"` : ''}>${icon(menu[key][1], 19)}<span>${menu[key][0]}</span></a>`;
}

function header(key) {
  const moreActive = !principal.includes(key);
  const brand = 'finance-hand-letreiro-clara.svg';
  $('#sidebar').innerHTML = `
    <a href="#inicio" class="brand"><img src="marca/${brand}" alt="Finance Hand"></a>
    <div class="side-context"><span class="side-context-icon">${icon('landmark', 19)}</span><div><strong>Jacarezinho</strong><small>Gestão municipal</small></div></div>
    <nav aria-label="Menu principal"><p>PAINEL</p>${principal.map((item) => navItem(item, key)).join('')}
      <p>ACOMPANHAMENTO</p>${operacao.map((item) => navItem(item, key)).join('')}
      <button class="nav-item${moreActive && !operacao.includes(key) ? ' active' : ''}" data-action="more">${icon('ellipsis', 19)}<span>Mais módulos</span></button>
    </nav>
    <div class="side-help"><button class="nav-item" data-action="help">${icon('circle-help', 19)}<span>Glossário</span></button></div>`;
  $('#topbar').innerHTML = `
    <div class="top-context">
      <a href="#inicio" class="municipal-header" aria-label="Finance Hand, Visão geral">
        <img src="marca/finance-hand-letreiro-branca.svg" alt="Finance Hand">
      </a>
      ${headerContext(key) ? contextChip() : ''}
      <span class="top-location">${icon('landmark', 16)}<strong>Jacarezinho</strong></span>
    </div>
    <div class="top-actions">
      <button type="button" class="search-top" data-action="search" aria-label="Buscar módulos, secretarias e registros">${icon('search', 19)}<span>Buscar no painel</span></button>
      <a class="icon-button alert-top" href="#alertas" aria-label="Abrir alertas">${icon('bell', 20)}<i aria-hidden="true"></i></a>
      <button type="button" class="icon-button profile-top" data-action="profile" aria-label="Abrir perfil">${icon('circle-user-round', 21)}</button>
    </div>`;
  const origin = getRoute().id;
  const mobileSection = principal.includes(key) ? key
    : ['alertas', 'reuniao'].includes(key) || ['inicio', 'alertas'].includes(origin) ? 'inicio' : 'financeiro';
  $('#bottom-nav').innerHTML = principal.map((item) => navItem(item, mobileSection, mobileSection === key ? 'page' : 'location')).join('') +
    `<button type="button" class="nav-item${!principal.includes(mobileSection) ? ' active' : ''}" data-action="more">${icon('menu', 19)}<span>Mais</span></button>`;
}

// Telas em que, no celular, a unidade e o período ficam no cabeçalho, e não no corpo da página.
const headerContextScreens = new Set(['inicio', 'emendas', 'orcamento']);
// Desde 10/12/2026 vale para todas as telas do celular; a lista fica como registro de onde começou.
const headerContext = () => phoneLayout.matches;
const unitName = () => lookup(state.scope)?.nome || (phoneLayout.matches ? 'Jacarezinho' : 'Município inteiro');

function contextChip() {
  return `<button type="button" class="context-chip" data-action="context" aria-label="Recorte do painel: ${unitName()}, ${recortes[state.period].nome}. Alterar">
    ${icon('landmark', 15)}<span>${unitName()}</span><span class="context-chip-period">${recortes[state.period].nome}</span>${icon('chevron-down', 15)}</button>`;
}

function scopeOptions(municipality = 'Município inteiro') {
  const units = [{ id: 'municipio', nome: municipality }, ...departamentos];
  return units.map((item) => `<option value="${item.id}"${item.id === state.scope ? ' selected' : ''}>${item.nome}</option>`).join('');
}

function contextFilters() {
  const scope = scopeOptions(phoneLayout.matches ? 'Jacarezinho' : 'Município inteiro');
  const periods = Object.entries(recortes).reverse().map(([key, item]) => `<option value="${key}"${key === state.period ? ' selected' : ''}>${item.nome}</option>`).join('');
  return `<div class="context-filters"><label class="select-control">${icon('building-2', 17)}<span class="sr-only context-filter-label">Unidade do painel</span><select id="scope">${scope}</select>${icon('chevron-down', 15)}</label>
    <label class="select-control">${icon('calendar-days', 17)}<span class="sr-only context-filter-label">Período do painel</span><select id="period">${periods}</select>${icon('chevron-down', 15)}</label></div>`;
}

function page(title, subtitle, content, parent = '') {
  const route = getRoute().key;
  if (headerContext(route)) {
    return `${parent ? `<a href="#${parent}" class="back">${icon('arrow-left', 16)} ${menu[parent][0]}</a>` : ''}
    <div class="page-head page-head-compact"><div><h1>${title}</h1>${subtitle ? `<p>${subtitle}</p>` : ''}</div></div>${content}`;
  }
  const filters = contextFilters();
  const context = phoneLayout.matches && route !== 'inicio'
    ? `<div class="detail-report-context">${filters}<span class="detail-demo">${icon('info', 15)} Dados fictícios</span></div>`
    : filters;
  return `${parent ? `<a href="#${parent}" class="back">${icon('arrow-left', 16)} ${menu[parent][0]}</a>` : ''}
    <div class="page-head"><div><h1>${title}</h1><p>${subtitle}</p></div>${context}</div>${content}`;
}

function panel(title, subtitle, content, action = '', symbol = '') {
  return `<section class="panel"><div class="panel-head"><div>${symbol ? `<span class="tile violet">${icon(symbol, 18)}</span>` : ''}<div><h2>${title}</h2>${subtitle ? `<p>${subtitle}</p>` : ''}</div></div>${action}</div>${content}</section>`;
}

function metrics(entries, { highlight = true } = {}) {
  // No celular: um valor em destaque e os demais em linhas de rótulo e valor, sem ícones decorativos.
  // A Visão geral já tem o saldo como destaque, então ali os três valores ficam em linhas iguais (highlight: false).
  if (phoneLayout.matches && highlight) {
    const [[label, amount, , , note, kind], ...rest] = entries;
    return `<section class="summary-card"><div class="summary-hero"><span class="summary-label">${label}</span><strong>${value(amount, kind)}</strong>${note ? `<small>${note}</small>` : ''}</div>${rest.length
      ? `<dl class="summary-rows">${rest.map(([restLabel, restAmount, , , , restKind]) => `<div><dt>${restLabel}</dt><dd>${value(restAmount, restKind)}</dd></div>`).join('')}</dl>` : ''}</section>`;
  }
  return `<div class="metrics">${entries.map(([label, amount, symbol, color, note, kind]) => `<div class="metric">
    <span class="tile ${color || 'violet'}">${icon(symbol, 19)}</span>
    <span class="metric-label">${label}</span><strong>${value(amount, kind)}</strong>${note ? `<small>${note}</small>` : ''}
    </div>`).join('')}</div>`;
}

function row({ title, meta = '', amount = '', tag = '', tagClass = '', href = '', initials = '', color = 'violet', symbol = '', pct, level = '' }) {
  const block = `${initials || symbol ? `<span class="tile ${color}">${initials || icon(symbol, 18)}</span>` : ''}
    <span class="row-main"><strong>${title}</strong>${meta ? `<small>${meta}</small>` : ''}</span>
    <span class="row-side">${amount ? `<strong>${amount}</strong>` : ''}${pct !== undefined ? `<span class="mini-progress" aria-hidden="true"><i style="--fill:${pct}%"></i></span>` : ''}${tag ? `<span class="badge ${tagClass}">${tag}</span>` : ''}</span>
    ${href ? icon('chevron-right', 16) : ''}`;
  const rowClass = (pct === undefined ? 'data-row' : 'data-row department-row') + (level ? ' level-' + level : '');
  return href ? `<a href="${href}" class="${rowClass}">${block}</a>` : `<div class="${rowClass}">${block}</div>`;
}

function dataList(items, render) {
  return items.length ? `<div class="data-list">${items.map(render).join('')}</div>` : '<div class="empty"><strong>Nenhum resultado neste recorte</strong><p>Altere a busca, a unidade ou os filtros para ver mais registros.</p></div>';
}

function departmentRow(item) {
  const fraction = item.empenhado / item.orcamento;
  return row({ title: item.nome, meta: `Saldo ${value(balance(item))}`, amount: percent(item.empenhado, item.orcamento),
    pct: Math.round(fraction * 100), symbol: deptIcon(item), color: 'dept ' + item.cor, href: '#secretarias/' + item.id,
    // Como no app original: acima de 90% empenhado o saldo está no fim (vermelho); de 75% a 90%, atenção (âmbar).
    level: fraction > .9 ? 'high' : fraction >= .75 ? 'mid' : '' });
}

function execPanel(item) {
  const steps = [
    ['Pago', item.pago, 'paid'],
    ['Liquidado a pagar', item.liquidado - item.pago, 'liquid'],
    ['A liquidar', item.empenhado - item.liquidado, 'committed'],
    ['Saldo disponível', balance(item), 'available'],
  ];
  const title = phoneLayout.matches && getRoute().key === 'orcamento' ? 'Composição do orçamento' : 'Execução do orçamento';
  return panel(title, 'Distribuição do orçamento autorizado',
    `<div class="exec-body"><div class="exec-summary"><strong>${percent(item.empenhado, item.orcamento)}</strong><span>empenhado</span></div>
    <div class="segments" aria-hidden="true">${steps.map(([, amount, color]) => `<i class="${color}" style="--share:${Math.max(amount, 0)}"></i>`).join('')}</div>
    <div class="legend">${steps.map(([label, amount, color]) => `<div><span><i class="${color}"></i>${label}</span><strong>${value(amount)}</strong></div>`).join('')}</div></div>`,
    getRoute().key === 'inicio' ? jump('orcamento', 'Detalhes', 'text-link') : button('Glossário', 'help', 'circle-help', 'subtle small'));
}

function alertItems(items) {
  const sum = totals(items);
  const high = items.filter((item) => item.empenhado / item.orcamento > .9);
  const out = [];
  if (sum.fila) out.push({ title: 'Pagamentos há mais de 30 dias', meta: `${sum.lancamentos} empenhos liquidados`, amount: value(sum.fila), symbol: 'clock-3', color: 'sand', href: '#pagamentos' });
  if (high.length) out.push({ title: 'Orçamento acima de 90% empenhado', meta: high.map((item) => item.nome).join(' · '), symbol: 'triangle-alert', color: 'pink', href: '#secretarias' });
  if (sum.livre < 0) out.push({ title: 'Déficit de recursos livres', meta: 'Confira a composição do saldo', amount: value(Math.abs(sum.livre), 'loss'), symbol: 'wallet', color: 'pink', href: '#recursos' });
  return out;
}

function dashboard() {
  const list = current();
  const item = totals(list);
  const alerts = alertItems(list).filter((alert) => alert.href !== '#recursos');
  const departments = [...list].sort((a, b) => b.empenhado / b.orcamento - a.empenhado / a.orcamento).slice(0, 4);
  const status = item.livre < 0 ? 'Déficit' : item.livre > 0 ? 'Saldo positivo' : 'Em equilíbrio';
  const statusClass = item.livre < 0 ? '' : ' positive';
  const mark = item.livre < 0 ? 'arrow-down-right' : 'check';
  // Quando a unidade é uma secretaria, o número que importa para ela é quanto ainda pode empenhar.
  const unit = state.scope !== 'municipio' && list.length === 1 ? list[0] : null;
  const used = unit ? Math.round(unit.empenhado / unit.orcamento * 100) : 0;
  const heroTitle = unit ? 'Saldo disponível' : 'Recursos livres';
  const heroValue = unit ? value(balance(unit)) : value(item.livre);
  const heroStatus = unit ? `<span class="hero-status${used > 90 ? '' : ' positive'}">${icon(used > 90 ? 'triangle-alert' : 'check', 15)}${used}% empenhado</span>`
    : `<span class="hero-status${statusClass}">${icon(mark, 15)}${status}</span>`;
  const heroLink = unit ? `<button type="button" class="hero-link" data-action="scope-dotacoes/${unit.id}" aria-label="Ver dotações da secretaria"><span>Ver dotações</span>${icon('arrow-up-right', 16)}</button>`
    : jump('recursos', 'Entender o saldo', 'hero-link', 'arrow-up-right');
  return page('Visão geral', 'Execução do orçamento e pendências do município.', `
    <div class="overview-source"><span>${icon('info', 15)} Demonstração com dados fictícios</span></div>
    <div class="dashboard-top">
      <section class="hero" aria-labelledby="saldo-title">
        <div class="hero-top"><span class="hero-icon">${icon('wallet', 21)}</span><button class="icon-button on-dark" type="button" aria-label="${state.hidden ? 'Mostrar valores' : 'Ocultar valores'}" data-action="mask">${icon(state.hidden ? 'eye-off' : 'eye', 20)}</button></div>
        <div class="hero-heading">
          <h2 id="saldo-title">${heroTitle}</h2>
          <p>${unitName()} <span aria-hidden="true">·</span> posição em ${recortes[state.period].data}</p>
        </div>
        <strong class="hero-value">${heroValue}</strong>
        <div class="hero-bottom">${heroStatus}
          ${heroLink}</div>
      </section>
      <div class="overview-right">
        ${metrics([
          ['Orçamento', item.orcamento, 'chart-pie', 'violet', 'Valor autorizado'],
          ['Empenhado', item.empenhado, 'clipboard-list', 'sky', 'Valor reservado'],
          ['Saldo disponível', balance(item), 'banknote', 'mint', 'Orçamento menos empenhos'],
        ], { highlight: false })}
        ${execPanel(item)}
      </div>
    </div>
    <div class="dashboard-bottom">
      ${panel('Pontos de atenção', '', alerts.length ? dataList(alerts, row) :
        '<div class="empty"><strong>Sem pendências em destaque</strong><p>Não há pagamentos acima de 30 dias nem execução acima de 90% neste recorte.</p></div>',
        jump('alertas', 'Abrir alertas', 'text-link'))}
      ${unit ? expensePanel(unit) : panel('Secretarias', 'Percentual empenhado e saldo disponível', dataList(departments, departmentRow),
        jump('secretarias', 'Ver todas', 'text-link'))}
    </div>`);
}

function searchTools(placeholder, choices = [], sorts = []) {
  return `<div class="list-tools"><label class="search-field">${icon('search', 18)}<span class="sr-only">${placeholder}</span><input type="search" id="list-search" value="${esc(state.query)}" placeholder="${placeholder}"></label>
  ${choices.length ? selectList('list-filter', 'Filtrar por', choices, state.filter, 'list-filter') : ''}
  ${sorts.length ? selectList('list-sort', 'Ordenar por', sorts, state.sort, 'chevrons-up-down') : ''}
  </div>`;
}

function selectList(id, label, choices, currentValue, symbol) {
  return `<label class="select-control">${icon(symbol, 17)}<span class="sr-only">${label}</span><select id="${id}">${choices.map(([key, title]) => `<option value="${key}"${key === currentValue ? ' selected' : ''}>${title}</option>`).join('')}</select>${icon('chevron-down', 15)}</label>`;
}

function match(...parts) {
  return normalize(parts.join(' ')).includes(normalize(state.query.trim()));
}

function listPanel(title, placeholder, list, filters = [], sorts = [], action = '') {
  const count = phoneLayout.matches ? '<p id="result-count" class="result-count" aria-hidden="true" hidden></p>' : '';
  return panel(title, '', searchTools(placeholder, filters, sorts) + count + `<div id="results">${list}</div>`, action);
}

function secretaryPage(id) {
  const selected = lookup(id);
  if (selected) {
    const item = snapshot(selected);
    const alerts = alertItems([item]);
    return page(item.nome, 'Execução e pendências da secretaria.', secretaryDetail(item), 'secretarias');
  }
  return page('Secretarias', 'Consulte o saldo e o orçamento empenhado por unidade.',
    listPanel('Orçamento empenhado por secretaria', 'Buscar secretaria', secretaryResults(), [],
      [['', 'Maior % empenhado'], ['saldo', 'Maior saldo'], ['nome', 'Nome (A–Z)']]));
}

function secretaryResults() {
  const sort = {
    saldo: (a, b) => balance(b) - balance(a),
    nome: (a, b) => a.nome.localeCompare(b.nome, 'pt-BR'),
  };
  return dataList(current().filter((item) => match(item.nome)).sort(sort[state.sort] || ((a, b) => b.empenhado / b.orcamento - a.empenhado / a.orcamento)), departmentRow);
}

function ledgerMetrics(item) {
  return metrics([
    ['Orçamento', item.orcamento, 'chart-pie', 'violet'],
    ['Empenhado', item.empenhado, 'clipboard-list', 'sky'],
    ['Liquidado', item.liquidado, 'receipt-text', 'sand'],
    ['Pago', item.pago, 'banknote', 'mint'],
  ]);
}

function breadDetail(item, key, subtitle, extra = '') {
  return page(item.nome, subtitle, ledgerMetrics(item) + execPanel(item) + extra, key);
}

function dotRows() {
  return scoped(dotacoes).filter((item) => !item.ano).map(snapshot).filter((item) =>
    match(item.id, item.nome, item.meta, lookup(item.sec).nome) &&
      (!state.filter || (state.filter === 'saldo' ? balance(item) > 0 : balance(item) <= 0)))
    .sort((a, b) => state.sort === 'codigo' ? a.id.localeCompare(b.id) : balance(b) - balance(a));
}

function dotResults() {
  return dataList(dotRows(), (item) => row({ title: item.nome, meta: `${item.id} · ${lookup(item.sec).nome} · ${item.meta}`,
    amount: value(balance(item)), tag: 'Saldo disponível', href: '#dotacoes/' + item.id }));
}

function dotPage(id) {
  const found = scoped(dotacoes).find((item) => item.id === id);
  if (found) return page(found.nome, `Dotação ${found.id} · ${lookup(found.sec).nome}${found.ano ? ' · Exercício ' + found.ano : ''}`, dotDetail(found), 'dotacoes');
  return page('Dotações', 'Localize a verba pela secretaria, pela fonte ou pelo código.',
    listPanel('Lista de dotações', 'Buscar dotação', dotResults(), [['', 'Todos os saldos'], ['saldo', 'Com saldo'], ['sem', 'Sem saldo']],
      [['', 'Maior saldo'], ['codigo', 'Código']], button('Planilha CSV', 'csv/dotacoes', 'download', 'small')), 'financeiro');
}

function emendaRows() {
  return scoped(emendas).filter((item) => state.filter === 'historico' ? item.ano < 2026 : item.ano === 2026)
    .filter((item) => match(item.nome, item.tipo, lookup(item.sec).nome) &&
      (!['Individual', 'Bancada'].includes(state.filter) || item.tipo === state.filter))
    .map((item) => item.ano === 2026 ? snapshot(item) : item);
}

function emendaStatus(item) {
  if (!item.empenhado) return ['A empenhar', 'neutral'];
  if (item.pago >= item.orcamento) return ['Pago', 'mint'];
  return ['Em execução', 'sand'];
}

function emendaResults() {
  return dataList(emendaRows(), (item) => {
    const [tag, tagClass] = emendaStatus(item);
    return row({ title: item.nome, meta: `${item.tipo} · ${lookup(item.sec).nome} · ${item.ano}`, amount: value(item.orcamento),
      tag, tagClass, symbol: 'flag', href: '#emendas/' + item.id });
  });
}

const emendaTypes = [['', 'Todas'], ['Individual', 'Individual'], ['Bancada', 'Bancada'], ['historico', 'Anos anteriores']];

// Resumo das emendas no celular: um valor em destaque (total), o percentual empenhado
// e os estágios em uma linha, sem ícones decorativos.
function emendaSummary(item, label, note) {
  const share = item.orcamento ? Math.round(item.empenhado / item.orcamento * 100) : 0;
  const stages = [['Empenhado', item.empenhado], ['Liquidado', item.liquidado], ['Pago', item.pago]];
  return `<section class="emenda-summary" aria-label="${label}">
    <div class="emenda-total"><span>${label}</span><strong>${value(item.orcamento)}</strong>${note ? `<small>${note}</small>` : ''}</div>
    <div class="emenda-ring" style="--share:${share}" role="img" aria-label="${share}% empenhado"><strong>${share}%</strong><span>empenhado</span></div>
    <dl class="emenda-stages">${stages.map(([term, amount]) => `<div><dt>${term}</dt><dd>${value(amount)}</dd></div>`).join('')}</dl>
  </section>`;
}

function emendaListSummary() {
  const rows = emendaRows();
  const year = state.filter === 'historico' ? 'Anos anteriores' : 'Exercício 2026';
  return emendaSummary(totals(rows), 'Total de emendas', `${year} · ${rows.length === 1 ? '1 emenda' : rows.length + ' emendas'}`);
}

function emendaTabs() {
  return `<div class="emenda-tabs" role="group" aria-label="Tipo de emenda">${emendaTypes.map(([key, label]) =>
    `<button type="button" data-action="emenda-tipo/${key}" aria-pressed="${state.filter === key}">${label}</button>`).join('')}</div>`;
}

function emendaPage(id) {
  const item = scoped(emendas).find((entry) => entry.id === id);
  if (item && headerContext()) {
    const data = item.ano === 2026 ? snapshot(item) : item;
    const fonte = dotacoes.find((entry) => entry.id === item.acao)?.meta;
    return page(item.nome, [item.tipo, lookup(item.sec).nome, fonte, 'Exercício ' + item.ano].filter(Boolean).join(' · '),
      emendaSummary(data, 'Orçamento da emenda') +
      `<dl class="emenda-detail-list"><div><dt>Saldo disponível</dt><dd>${value(balance(data))}</dd></div>
        <div><dt>Liquidado a pagar</dt><dd>${value(data.liquidado - data.pago)}</dd></div>
        <div><dt>Ação orçamentária</dt><dd>${item.acao}</dd></div></dl>
      <div class="action-strip">${jump('dotacoes/' + item.acao, 'Ver orçamento da ação', 'button primary')}</div>`, 'emendas');
  }
  if (!item && headerContext()) {
    return page('Emendas', '', `<div id="emenda-metrics">${emendaListSummary()}</div>${emendaTabs()}
      <div class="emenda-list"><label class="search-field">${icon('search', 18)}<span class="sr-only">Buscar emenda</span><input type="search" id="list-search" value="${esc(state.query)}" placeholder="Buscar emenda"></label>
      <p id="result-count" class="result-count" aria-hidden="true" hidden></p><div id="results">${emendaResults()}</div></div>`);
  }
  if (item) return breadDetail(item.ano === 2026 ? snapshot(item) : item, 'emendas', `${item.tipo} · ${lookup(item.sec).nome} · Exercício ${item.ano}`,
    `<div class="action-strip">${jump('dotacoes/' + item.acao, 'Ver orçamento da ação', 'button primary')}</div>`);
  return page('Emendas', 'Acompanhe a destinação da verba e o estágio de cada emenda.',
    `<div id="emenda-metrics">${ledgerMetrics(totals(emendaRows()))}</div>` +
    listPanel('Lista de emendas', 'Buscar emenda', emendaResults(), [['', 'Exercício atual · Todos os tipos'], ['Individual', 'Individuais'],
      ['Bancada', 'De bancada'], ['historico', 'Anos anteriores']]));
}

function financeChart(item) {
  const recent = state.range === '30';
  const marks = recent ? (state.period === 'dez' ? ['10 nov', '20 nov', '30 nov', '09 dez'] : ['01 nov', '10 nov', '20 nov', '30 nov'])
    : (state.period === 'dez' ? ['Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'] : ['Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov']);
  const factors = recent ? [.22, .37, .67, 1] : [.19, .34, .52, .67, .86, 1];
  const total = recent ? Math.round(item.receita * .075) : item.receita;
  const points = factors.map((factor, index) => [12 + index * 476 / (factors.length - 1), 135 - factor * 114]);
  const path = points.map((point) => point.join(',')).join(' ');
  return panel('Evolução da arrecadação', recent ? 'Acumulado nos últimos 30 dias' : 'Acumulado no exercício até a data de corte', `
    <div class="chart"><div class="chart-intro"><strong>${value(total, 'gain')}</strong>
    <div class="segments-control" aria-label="Intervalo do gráfico">${[['6', '6 meses'], ['30', '30 dias']].map(([key, label]) => `<button data-action="range/${key}" aria-pressed="${state.range === key}">${label}</button>`).join('')}</div></div>
    <div ${state.hidden ? 'hidden' : ''}><svg viewBox="0 0 500 150" role="img" aria-label="Gráfico de arrecadação acumulada" preserveAspectRatio="none">
      <defs><linearGradient id="chart-tint" x2="0%" y2="100%"><stop class="chart-tint" stop-color="#8059e7" stop-opacity=".25"/><stop class="chart-tint" offset="1" stop-color="#8059e7" stop-opacity=".02"/></linearGradient></defs>
      <path d="M12 35H488M12 85H488M12 135H488" stroke="#e5dff0" stroke-dasharray="4 5"/>
      <polygon points="12,135 ${path} 488,135" fill="url(#chart-tint)"/><polyline class="chart-series" points="${path}" fill="none" stroke="#6542c5" stroke-width="3" vector-effect="non-scaling-stroke"/>
      ${points.map(([x, y]) => `<circle class="chart-marker" cx="${x}" cy="${y}" r="4" fill="#6542c5" stroke="white" stroke-width="1.5"/>`).join('')}
    </svg><div class="chart-labels">${marks.map((label) => `<span>${label}</span>`).join('')}</div></div>
    <details class="chart-details"><summary>Ver valores do gráfico</summary><dl>${marks.map((label, index) =>
      `<div><dt>${label}</dt><dd>${value(Math.round(total * factors[index]), 'gain')}</dd></div>`).join('')}</dl></details></div>`);
}

function financeLinks() {
  return `<div class="module-grid">${['orcamento', 'recursos', 'receitas', 'pagamentos', 'projecao', 'indices', 'fontes'].map(moduleCard).join('')}</div>`;
}

function moduleCard(key) {
  const [title, symbol] = menu[key];
  return `<a class="module-card" href="#${key}"><span class="tile violet">${icon(symbol, 18)}</span><strong>${title}</strong>${icon('chevron-right', 16)}</a>`;
}

function financePage() {
  const item = totals(current());
  return page('Financeiro', 'Consulte a arrecadação, os pagamentos e as disponibilidades.', `
    ${metrics(phoneLayout.matches ? [
      ['Saldo bancário hoje', Math.round(item.receita * .15), 'landmark', 'mint', 'Posição em ' + recortes[state.period].data],
      ['Disponibilidade contábil', Math.round(item.receita * .084), 'wallet', 'sand'],
      ['Arrecadação no ano', item.receita, 'coins', 'violet', '', 'gain'],
      ['Pagamentos no ano', item.pago, 'receipt-text', 'sky'],
    ] : [
      ['Arrecadação no ano', item.receita, 'coins', 'violet', '', 'gain'],
      ['Pagamentos no ano', item.pago, 'receipt-text', 'sky'],
      ['Saldo bancário', Math.round(item.receita * .15), 'landmark', 'mint'],
      ['Disponibilidade contábil', Math.round(item.receita * .084), 'wallet', 'sand'],
    ])}${financeChart(item)}${panel('Módulos financeiros', '', financeLinks())}`);
}

function executionPage(origin) {
  const items = current();
  const item = totals(items);
  const fractions = { ano: 1, mes: .075, dia: .003 };
  const factor = fractions[state.unit];
  const unitNames = { ano: 'No exercício', mes: 'No mês do recorte', dia: 'No último dia de referência' };
  const movement = (amount) => Math.round(amount * factor);
  const tabs = `<div class="segments-control" aria-label="Granularidade da execução">${[['ano', 'Ano'], ['mes', 'Mês'], ['dia', 'Dia']].map(([key, title]) =>
    `<button data-action="unit/${key}" aria-pressed="${state.unit === key}">${title}</button>`).join('')}</div>`;
  const movementMetrics = metrics([
    ['Empenhado', movement(item.empenhado), 'clipboard-list', 'violet'],
    ['Liquidado', movement(item.liquidado), 'receipt-text', 'sky'],
    ['Pago', movement(item.pago), 'banknote', 'mint'],
  ]);
  const breakdown = state.unit === 'ano' ? execPanel(item) : '';
  const movementPanel = panel('Movimentação', unitNames[state.unit], movementMetrics, tabs);
  const summary = movementPanel + breakdown;
  return page('Execução do orçamento', 'Veja em que etapa estão as verbas deste recorte.',
    summary + panel('Por secretaria', 'Movimentação paga no período', dataList(items, (entry) => row({ title: entry.nome, amount: value(movement(entry.pago)),
      meta: `Empenhado ${value(movement(entry.empenhado))}`, symbol: deptIcon(entry), color: 'dept ' + entry.cor, href: '#secretarias/' + entry.id }))),
    origin === 'inicio' ? 'inicio' : 'financeiro');
}

function supplierRows() {
  return scoped(fornecedores).filter((item) => match(item.nome, item.id, lookup(item.sec).nome))
    .map((item) => ({ ...item, valor: Math.round(item.valor * recortes[state.period].fator) }));
}

function supplierResults() {
  return dataList(supplierRows(), (item) => row({ title: item.nome, amount: value(item.valor),
    meta: state.period === 'dez' ? item.meta : lookup(item.sec).nome + ' · acumulado até novembro' }));
}

function supplierPage() {
  const all = scoped(fornecedores);
  const amount = all.reduce((sum, item) => sum + Math.round(item.valor * recortes[state.period].fator), 0);
  return page('Fornecedores', 'Consulte pagamentos por fornecedor ou secretaria.',
    metrics([['Pago aos fornecedores da amostra', amount, 'banknote', 'mint']]) +
    listPanel('Pagamentos por fornecedor', 'Buscar fornecedor ou código', supplierResults(), [], [],
      button('Planilha CSV', 'csv/fornecedores', 'download', 'small')), 'financeiro');
}

function openRows(key) {
  return current().filter((item) => match(item.nome) && (key !== 'pagamentos' || item.fila))
    .sort((a, b) => key === 'pagamentos' ? b.fila - a.fila : (b.empenhado - b.pago) - (a.empenhado - a.pago));
}

function commitResults(key) {
  return dataList(openRows(key), (item) => row({ title: item.nome, amount: value(key === 'pagamentos' ? item.fila : item.empenhado - item.pago),
    meta: key === 'pagamentos' ? `${integer(item.lancamentos)} empenhos liquidados` : `${value(item.liquidado - item.pago)} a pagar`,
    symbol: deptIcon(item), color: 'dept ' + item.cor, href: '#secretarias/' + item.id }));
}

function commitments(key, origin) {
  const item = totals(current());
  const queue = key === 'pagamentos';
  const entries = queue
    ? [['Liquidado a pagar', item.liquidado - item.pago, 'wallet', 'violet'], ['Há mais de 30 dias', item.fila, 'clock-3', 'sand']]
    : [['Em aberto', item.empenhado - item.pago, 'wallet', 'violet'], ['Liquidado a pagar', item.liquidado - item.pago, 'receipt-text', 'sky'],
        ['A liquidar', item.empenhado - item.liquidado, 'clock-3', 'sand']];
  return page(menu[key][0], queue ? 'Acompanhe obrigações liquidadas e pendências antigas.' : 'Acompanhe o que falta liquidar e pagar.',
    metrics(entries) + listPanel(queue ? 'Pendências há mais de 30 dias' : 'Valores em aberto por secretaria', 'Buscar secretaria', commitResults(key)),
    queue && ['inicio', 'alertas'].includes(origin) ? origin : 'financeiro');
}

function supportingPage(key, origin) {
  const items = current();
  const item = totals(items);
  let content = '';
  let description = '';
  switch (key) {
    case 'alertas':
      description = 'Identifique pendências e abra o módulo que contém os detalhes.';
      content = alertsPage(items);
      break;
    case 'recursos':
      description = 'Saldo das fontes livres, o que mudou desde a última leitura e de onde vem o déficit.';
      content = freeFunds(item);
      break;
    case 'receitas':
      description = 'Quanto entrou, em que período e de quais receitas.';
      content = revenue(item);
      break;
    case 'indices':
      description = 'Acompanhe os indicadores municipais do exercício.';
      content = panel('Indicadores do município', 'Limites e percentuais ilustrativos do protótipo', state.scope === 'municipio'
        ? dataList([
          { title: 'Educação', meta: 'Mínimo exigido: 25%', amount: state.period === 'dez' ? '33,5%' : '32,8%', tag: 'Cumpre o mínimo', tagClass: 'mint' },
          { title: 'Saúde', meta: 'Mínimo exigido: 15%', amount: state.period === 'dez' ? '23,3%' : '21,6%', tag: 'Cumpre o mínimo', tagClass: 'mint' },
          { title: 'Despesa com pessoal', meta: 'Limite de alerta: 48,6%', amount: state.period === 'dez' ? '47,2%' : '46,9%', tag: 'Perto do alerta', tagClass: 'sand' },
        ], row) : '<div class="empty"><strong>Indicadores disponíveis para o município inteiro</strong><p>Altere a unidade do painel para consultar os valores.</p></div>');
      break;
    case 'projecao':
      description = 'Compare cenários estimados para o encerramento do ano.';
      content = metrics([['Saldo de recursos livres hoje', item.livre, 'wallet', 'pink', 'Posição em ' + recortes[state.period].data + '. Valor negativo indica déficit.']]) +
        panel('Saldo projetado em 31/12/2026', 'Estimativas simuladas para recursos livres', dataList([
          { title: 'Cenário favorável', meta: 'Maior recuperação de receitas', amount: value(Math.round(item.livre * .14)) },
          { title: 'Cenário base', meta: 'Ritmo esperado de arrecadação', amount: value(Math.round(item.livre * .31)) },
          { title: 'Cenário adverso', meta: 'Receitas abaixo do esperado', amount: value(Math.round(item.livre * .57)) },
        ], row));
      break;
    case 'fontes':
      description = 'Saldo de cada fonte, se é livre ou vinculada e quanto já foi empenhado.';
      content = listPanel('Fontes com saldo', 'Buscar fonte', sourceResults());
      break;
    case 'reuniao':
      description = 'Revise e imprima um resumo do recorte atual.';
      content = `<div class="print-context"><strong>Jacarezinho · ${scopeLabel()}</strong><span>${recortes[state.period].nome} · dados até ${recortes[state.period].data}</span></div>` +
        metrics([['Déficit de recursos livres', Math.abs(item.livre), 'wallet', 'pink', '', 'loss'], ['Liquidado a pagar', item.liquidado - item.pago, 'receipt-text', 'sky'],
          ['Saldo disponível', balance(item), 'banknote', 'mint']]) + execPanel(item) +
        panel('Alertas do recorte', '', dataList(alertItems(items), row)) +
        `<div class="action-strip">${button('Imprimir / Salvar em PDF', 'print', 'printer', 'primary')}</div>`;
      break;
  }
  const returnTo = key === 'recursos' && ['inicio', 'alertas'].includes(origin) ? origin
    : key === 'alertas' || key === 'reuniao' ? 'inicio' : 'financeiro';
  return page(menu[key][0], description, content, returnTo);
}

// ---------------------------------------------------------------------------
// Telas refeitas a partir das gravações do app real (10/12/2026):
// Recursos livres, Arrecadações, Fila de pagamento, Fontes de recurso e Detalhe de dotação.
// Os valores são fictícios, mas seguem as relações do app (ex.: saldo livre = arrecadado − empenhado).
// ---------------------------------------------------------------------------
const pick = (key, fallback) => state.view?.[key] ?? fallback;
const short = (amount) => state.hidden ? '••' : 'R$ ' + new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 1 }).format(Math.abs(amount) / 1e6) + ' mi';

function tabs(key, options, label, fallback) {
  const active = pick(key, fallback);
  return `<div class="emenda-tabs view-tabs" role="group" aria-label="${label}">${options.map(([option, text]) =>
    `<button type="button" data-action="view/${key}:${option}" aria-pressed="${active === option}">${text}</button>`).join('')}</div>`;
}

function segmented(key, options, label, fallback) {
  const active = pick(key, fallback);
  return `<div class="segments-control view-segments" role="group" aria-label="${label}">${options.map(([option, text]) =>
    `<button type="button" data-action="view/${key}:${option}" aria-pressed="${active === option}">${text}</button>`).join('')}</div>`;
}

function lineChart(labels, values, label, kind = 'loss') {
  const max = Math.max(...values.map(Math.abs)) * 1.12;
  const points = values.map((amount, index) => [12 + index * 476 / (values.length - 1), 135 - Math.abs(amount) / max * 120]);
  const path = points.map((point) => point.join(',')).join(' ');
  return `<div ${state.hidden ? 'hidden' : ''}><svg viewBox="0 0 500 150" role="img" aria-label="${label}" preserveAspectRatio="none" class="line-chart ${kind}">
      <path d="M12 35H488M12 85H488M12 135H488" stroke="#e3e7f2" stroke-dasharray="4 5"/>
      <polygon points="12,135 ${path} 488,135" class="area"/><polyline points="${path}" fill="none" class="line" stroke-width="3" vector-effect="non-scaling-stroke"/>
      ${points.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" class="dot" stroke="white" stroke-width="1.5"/>`).join('')}
    </svg><div class="chart-labels">${labels.map((text) => `<span>${text}</span>`).join('')}</div></div>
    <details class="chart-details"><summary>Ver valores do gráfico</summary><dl>${labels.map((text, index) =>
      `<div><dt>${text}</dt><dd>${value(values[index])}</dd></div>`).join('')}</dl></details>`;
}

function barChart(labels, values, label) {
  const max = Math.max(...values) * 1.1;
  return `<div class="bar-chart" role="img" aria-label="${label}" ${state.hidden ? 'hidden' : ''}>${values.map((amount, index) =>
    `<div><span style="--h:${Math.round(amount / max * 100)}%"></span><small>${labels[index]}</small></div>`).join('')}</div>
    <details class="chart-details"><summary>Ver valores do gráfico</summary><dl>${labels.map((text, index) =>
      `<div><dt>${text}</dt><dd>${value(values[index], 'gain')}</dd></div>`).join('')}</dl></details>`;
}

function ring(share, caption) {
  return `<div class="emenda-ring" style="--share:${share}" role="img" aria-label="${share}% ${caption}"><strong>${share}%</strong><span>${caption}</span></div>`;
}

function freeFunds(item) {
  const fator = recortes[state.period].caixa;
  const saldo = item.livre;
  const arrecadado = Math.round(item.receita * .3433);
  const empenhado = arrecadado - saldo;
  const melhora = Math.round(Math.abs(saldo) * .00878);
  const entrou = Math.round(arrecadado * .00792);
  const fontes = [['Cota-parte do ICMS', .462], ['Cota-parte do FPM', .38], ['ISSQN', .097], ['IPTU', .061]];
  const range = pick('deficit', '30');
  const serie = { 7: [['03/12', .93], ['05/12', .97], ['07/12', 1.01], ['09/12', 1]], 30: [['11/11', .85], ['20/11', .29], ['27/11', .92], ['09/12', 1]], ano: [['Jan', .2], ['Abr', .45], ['Ago', .7], ['Dez', 1]] }[range];
  const first = serie[0][1] * saldo;
  return `<section class="summary-card"><div class="summary-hero"><span class="summary-label">Saldo das fontes livres</span><strong>${value(saldo)}</strong>
      <small>${saldo < 0 ? 'Déficit' : 'Saldo positivo'} · posição em ${recortes[state.period].data}</small></div>
      <dl class="summary-rows"><div><dt>Arrecadado</dt><dd>${value(arrecadado, 'gain')}</dd></div><div><dt>Empenhado</dt><dd>${value(empenhado)}</dd></div></dl></section>` +
    panel(`Melhorou ${value(melhora, 'gain')} desde 08/12`, 'Comparação com a leitura anterior', dataList([
      { title: 'Entrou de receita', amount: value(entrou, 'gain') },
      { title: 'Foi empenhado', amount: value(-(entrou - melhora)) },
    ], row) + `<h3 class="sub-head">De onde veio a receita</h3>` + dataList(fontes.map(([title, share]) => ({ title, amount: value(Math.round(entrou * share), 'gain') })), row) +
      `<div class="panel-foot">${jump('receitas', 'Ver arrecadações', 'text-link')}</div>`) +
    panel('Evolução do déficit', `Passou de ${short(first)} em ${serie[0][0]} para ${short(saldo)} em ${serie[serie.length - 1][0]}`,
      `<div class="chart">${segmented('deficit', [['7', '7 dias'], ['30', '30 dias'], ['ano', 'Ano']], 'Intervalo do gráfico', '30')}
      ${lineChart(serie.map(([label]) => label), serie.map(([, share]) => Math.round(saldo * share)), 'Gráfico da evolução do déficit')}</div>
      <div class="panel-foot">${jump('projecao', 'Ver projeção para 31/12', 'text-link')}</div>`) +
    panel('Déficit por fonte', '', dataList([
      { title: 'Recursos livres da prefeitura', amount: value(Math.round(saldo * .49993)) },
      { title: 'Recursos livres de anos anteriores', amount: value(saldo - Math.round(saldo * .49993)) },
    ], row)) +
    panel('Dinheiro das fontes livres', 'Posição bancária', dataList([{ title: 'Saldo no banco', amount: value(Math.round(saldo * .4066 * fator)) }], row));
}

function revenue(item) {
  const scope = pick('receita-fonte', 'todas');
  const range = pick('receita-periodo', 'ano');
  const base = scope === 'livres' ? Math.round(item.receita * .3433) : item.receita;
  const previsto = Math.round(base / .79);
  const receitas = [['Cota-parte do FPM', .168, 83], ['Cota-parte do ICMS', .124, 77], ['Transferências do FUNDEB', .121, 92], ['ISSQN', .09, 104], ['IPTU', .062, 98], ['Transferências do SUS', .058, 88]];
  const resumo = { ano: ['Arrecadado no ano', base, `de ${value(previsto)} previstos`], mes: ['Arrecadado em dezembro', Math.round(base * .0073), 'Até ' + recortes[state.period].data], dia: ['Arrecadado em 09/12', Math.round(base * .00104), 'Última leitura'] }[range];
  const months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
  const monthly = [.089, .092, .122, .066, .095, .083, .087, .089, .081, .084, .085, .007];
  return tabs('receita-fonte', [['todas', 'Todas as fontes'], ['livres', 'Recursos livres']], 'Fontes', 'todas') +
    `<div class="view-row">${segmented('receita-periodo', [['dia', 'Dia'], ['mes', 'Mês'], ['ano', 'Ano']], 'Período', 'ano')}</div>` +
    `<section class="summary-card revenue-card"><div class="summary-hero"><span class="summary-label">${resumo[0]}</span><strong>${value(resumo[1], 'gain')}</strong><small>${resumo[2]}</small></div>
      ${range === 'ano' ? ring(79, 'do previsto') : ''}</section>` +
    (range === 'ano' ? panel('Arrecadação por mês', 'Valores de 2026', barChart(months, monthly.map((share) => Math.round(base * share)), 'Gráfico de arrecadação por mês')) : '') +
    panel(range === 'ano' ? 'Receitas do ano' : range === 'mes' ? 'Receitas do mês' : 'Receitas do dia', range === 'ano' ? 'Percentual arrecadado do previsto' : '',
      dataList(receitas.map(([title, share, pct]) => ({ title, meta: range === 'ano' ? `${pct}% do previsto` : '',
        amount: value(Math.round(resumo[1] * share), 'gain') })), row));
}

function paymentQueue(item) {
  const scope = pick('fila-fonte', 'livres');
  const total = item.liquidado - item.pago;
  const base = scope === 'livres' ? Math.round(total * .664) : total;
  const faixas = [['Há mais de 30 dias', Math.round(base * .0356), 'loss'], ['Entre 21 e 30 dias', Math.round(base * .236), ''], ['Até 20 dias', Math.round(base * .7284), '']];
  const grupos = [['29/10/2026', 42, .0097, [['Edm Consultoria e Gestão Empresarial', 'Administração']]],
    ['05/11/2026', 35, .0187, [['Construtora Arquitetura e Construção', 'Desenvolvimento Urbano'], ['Nick Network Ltda', 'Administração']]],
    ['11/11/2026', 29, .0412, [['Instituto Nacional do Seguro Social', 'Educação'], ['F.G.T.S.', 'Saúde']]],
    ['24/11/2026', 16, .0631, [['Companhia de Energia', 'Desenvolvimento Urbano'], ['Promefarma Representações', 'Saúde']]]];
  return tabs('fila-fonte', [['livres', 'Recursos livres'], ['vinculados', 'Vinculados']], 'Fontes', 'livres') +
    `<section class="summary-card"><div class="summary-hero"><span class="summary-label">Liquidado a pagar</span><strong>${value(base)}</strong>
      <small>${scope === 'livres' ? 'Somente recursos livres' : 'Recursos vinculados'} · todas as fontes somam ${value(total)}</small></div>
      <dl class="summary-rows">${faixas.map(([label, amount, kind]) => `<div><dt>${label}</dt><dd>${value(amount, kind)}</dd></div>`).join('')}</dl></section>` +
    panel('Por data da liquidação', 'Quanto mais antiga, mais urgente', grupos.map(([data, dias, share, itens]) => {
      const amount = Math.round(base * share);
      return `<details class="queue-group"${dias > 30 ? ' open' : ''}><summary><span><strong>${data}</strong><small>${dias} dias na fila · ${itens.length} ${itens.length > 1 ? 'empenhos' : 'empenho'}</small></span>
        <b>${value(amount, dias > 30 ? 'loss' : '')}</b>${icon('chevron-down', 18)}</summary>
        ${dataList(itens.map(([title, sec], index) => ({ title, meta: `Empenho 2026/00${6810 + index * 37} · ${sec}`, amount: value(Math.round(amount / itens.length)) })), row)}</details>`;
    }).join(''));
}

function sourceResults() {
  const item = totals(current());
  const fontes = [['Recursos livres da prefeitura', 'Livre', .0198, 85], ['Convênio estadual: pavimentação de vias urbanas', 'Vinculado', .0108, 0],
    ['Convênio estadual: drenagem e galerias pluviais', 'Vinculado', .0069, 0], ['Convênio federal: construção de creche', 'Vinculado', .0064, 5],
    ['Fundo Municipal de Inovação', 'Vinculado', .0056, 0], ['FUNDEB: salário dos profissionais da educação', 'Vinculado', .0042, 89],
    ['Educação: parte dos impostos (mínimo de 25%)', 'Vinculado', .0009, 94], ['Emenda parlamentar: aquisição de máquinas', 'Vinculado', .0002, 79]];
  return dataList(fontes.filter(([title, tipo]) => match(title, tipo)).map(([title, tipo, share, pct]) => ({ title, meta: `${tipo} · ${pct}% empenhado`,
    amount: value(Math.round(item.orcamento * share)), pct })), row);
}

function dotDetail(found) {
  const item = found.ano ? found : snapshot(found);
  const pct = item.orcamento ? Math.round(item.empenhado / item.orcamento * 100) : 0;
  const lines = [['Orçamento', item.orcamento], ['Orçamento inicial', Math.round(item.orcamento * .92)], ['Empenhado', item.empenhado], ['Liquidado', item.liquidado], ['Pago', item.pago],
    ['A liquidar', item.empenhado - item.liquidado], ['Liquidado a pagar', item.liquidado - item.pago]];
  const mes = [['Empenhado', Math.round(item.empenhado * .04)], ['Liquidado', Math.round(item.liquidado * .05)], ['Pago', Math.round(item.pago * .06)]];
  const ficha = [['Secretaria', lookup(found.sec).nome], ['Unidade', 'Gabinete do secretário'], ['Ação', found.nome], ['Fonte de recurso', found.meta.split(' · ')[0]],
    ['Natureza da despesa', '4.4.90.51.00 · Obras e instalações'], ['Desdobramento', '7688 · Ruas, logradouros e estradas rurais'], ['Código da dotação', found.id]];
  return `<section class="summary-card"><div class="summary-hero"><span class="summary-label">Saldo disponível</span><strong>${value(balance(item))}</strong>
      <small>${pct}% do orçamento empenhado</small></div><span class="mini-progress wide" aria-hidden="true"><i style="--fill:${pct}%"></i></span>
      <dl class="summary-rows">${lines.map(([label, amount]) => `<div><dt>${label}</dt><dd>${value(amount)}</dd></div>`).join('')}</dl></section>` +
    panel('Movimento de dezembro', 'Valores lançados no mês corrente', `<dl class="emenda-detail-list">${mes.map(([term, amount]) => `<div><dt>${term} no mês</dt><dd>${value(amount)}</dd></div>`).join('')}</dl>`) +
    panel('Identificação', 'Dados para localizar a dotação em outros sistemas', `<dl class="emenda-detail-list">${ficha.map(([term, text]) => `<div><dt>${term}</dt><dd>${text}</dd></div>`).join('')}</dl>`);
}

// ---------------------------------------------------------------------------
// Telas dos vídeos de 10/12 (21h32–21h33): Alertas, Menu da conta e Secretaria.
// ---------------------------------------------------------------------------
function expenseTypes(item) {
  const kinds = item.id === 'financas'
    ? [['Amortização da dívida', .31, .84], ['Pessoal', .27, .88], ['Custeio', .22, .91], ['Juros da dívida', .14, .83], ['Obras e equipamentos', .06, .24]]
    : [['Pessoal', .52, .96], ['Custeio', .33, .93], ['Obras e equipamentos', .15, .88]];
  return kinds.map(([title, share, used]) => {
    const orcamento = Math.round(item.orcamento * share);
    const empenhado = Math.round(orcamento * Math.min(used * (item.empenhado / item.orcamento) / .9, 1));
    const pct = Math.round(empenhado / orcamento * 100);
    return { title, meta: `${pct}% empenhado`, amount: value(orcamento - empenhado), pct, level: pct > 90 ? 'high' : pct >= 75 ? 'mid' : '' };
  });
}

function expensePanel(item) {
  return panel('Por tipo de despesa', 'Saldo disponível em cada grupo', dataList(expenseTypes(item), row) +
    `<div class="panel-foot"><button type="button" class="text-link" data-action="scope-dotacoes/${item.id}">Dotações, fila e contas ${icon('arrow-right', 16)}</button></div>`);
}

function secretaryDetail(item) {
  const pct = Math.round(item.empenhado / item.orcamento * 100);
  const level = pct > 90 ? 'high' : pct >= 75 ? 'mid' : '';
  const fila = item.fila ? panel('', '', dataList([{ title: 'Fila de pagamento', meta: `${item.lancamentos} empenhos dos recursos livres liquidados há mais de 30 dias`,
    amount: value(item.fila), symbol: 'clock-3', color: 'sand', href: '#pagamentos' }], row)) : '';
  return `<section class="summary-card level-${level || 'ok'}"><div class="summary-hero"><span class="summary-label">Empenhado · ${pct}% do orçamento</span>
      <strong>${value(item.empenhado)}</strong></div><span class="mini-progress wide" aria-hidden="true"><i style="--fill:${pct}%"></i></span>
      <dl class="summary-rows"><div><dt>Orçamento</dt><dd>${value(item.orcamento)}</dd></div><div><dt>Saldo disponível</dt><dd>${value(balance(item))}</dd></div>
      <div><dt>Liquidado</dt><dd>${value(item.liquidado)}</dd></div><div><dt>Pago</dt><dd>${value(item.pago)}</dd></div></dl></section>` +
    fila + expensePanel(item);
}

function alertsPage(items) {
  const sum = totals(items);
  const banco = Math.round(sum.livre * 1.0093);
  const acima = items.filter((item) => item.empenhado / item.orcamento > .9);
  const contas = state.scope === 'municipio' || state.scope === 'financas'
    ? [['CEF · conta movimento', -925985], ['Banco do Brasil · conta FPM', -1932799]] : [];
  const acoes = [...items].map((item, index) => [item, [17, 15, 9, 8, 7, 5][index % 6]]).sort((a, b) => b[1] - a[1]);
  const urgent = [];
  if (sum.fila) urgent.push({ title: 'Fila de pagamento', meta: `${sum.lancamentos} empenhos dos recursos livres liquidados há mais de 30 dias`, amount: value(sum.fila), symbol: 'clock-3', color: 'sand', href: '#pagamentos/alertas' });
  if (sum.livre < 0) {
    urgent.push({ title: 'Déficit das fontes livres aumentou', meta: 'Desde a leitura de 09/12', amount: value(-Math.round(Math.abs(sum.livre) * .027)), symbol: 'wallet', color: 'pink', href: '#recursos/alertas' });
    urgent.push({ title: 'Saldo no banco das fontes livres', meta: 'Negativo na última leitura', amount: value(banco), symbol: 'landmark', color: 'pink', href: '#recursos/alertas' });
  }
  return panel('Precisa de ação', 'Pendências que já passaram do limite', urgent.length ? dataList(urgent, row)
      : '<div class="empty"><strong>Nenhuma pendência urgente</strong><p>Não há pagamentos atrasados nem déficit neste recorte.</p></div>') +
    (acima.length ? panel('Secretarias acima de 90% empenhado', 'Saldo disponível de cada uma', dataList(acima, (item) => row({ title: item.nome,
      meta: `${Math.round(item.empenhado / item.orcamento * 100)}% empenhado`, amount: value(balance(item)), symbol: deptIcon(item), color: 'dept ' + item.cor,
      pct: Math.round(item.empenhado / item.orcamento * 100), level: 'high', href: '#secretarias/' + item.id }))) : '') +
    (contas.length ? panel('Contas com saldo negativo', 'Saldo na última leitura', dataList(contas.map(([title, amount]) => ({ title, amount: value(amount), symbol: 'landmark', color: 'pink' })), row)) : '') +
    panel('Ações sem empenho', 'Ações com orçamento e nenhum empenho no ano', dataList(acoes.map(([item, count]) => ({ title: item.nome, meta: `${count} ${count > 1 ? 'ações' : 'ação'} sem empenho`,
      symbol: deptIcon(item), color: 'dept ' + item.cor, href: '#secretarias/' + item.id })), row));
}

function accountMenu() {
  const link = (key, label = menu[key][0]) => `<a class="ios-option" data-href="#${key}"><span><strong>${label}</strong></span>${icon('chevron-right', 18)}</a>`;
  const action = (name, label, tone = '') => `<button type="button" class="ios-option ${tone}" data-action="${name}"><span><strong>${label}</strong></span>${tone ? '' : icon('chevron-right', 18)}</button>`;
  return `<div class="profile-card"><span class="profile-avatar">${icon('circle-user-round', 28)}</span><div><strong>Equipe de finanças</strong><small>Consulta · Prefeitura de Jacarezinho</small></div></div>
    <section class="ios-group"><div class="ios-list"><button type="button" class="ios-option" role="switch" aria-checked="${state.hidden}" data-action="menu-mask">
      <span><strong>Ocultar valores</strong><small>Troca os valores por pontos, para consultar em público</small></span><i class="ios-switch" aria-hidden="true"></i></button></div></section>
    <section class="ios-group"><h3>Aparência</h3><div class="theme-picker" role="radiogroup" aria-label="Tema">${[['claro', 'Claro', 'sun'], ['escuro', 'Escuro', 'moon'], ['sistema', 'Sistema', 'smartphone']].map(([key, label, symbol]) =>
      `<button type="button" role="radio" aria-checked="${theme.choice === key}" data-action="tema/${key}">${icon(symbol, 20)}<span>${label}</span></button>`).join('')}</div>
      <p class="ios-note">${theme.choice === 'sistema' ? 'Segue o modo claro ou escuro do celular ou do computador.' : 'Vale para este aparelho.'}</p></section>
    <section class="ios-group"><h3>Mais telas</h3><div class="ios-list">${['orcamento', 'dotacoes', 'compromissos', 'pagamentos', 'fornecedores', 'recursos', 'receitas', 'fontes', 'indices', 'projecao', 'alertas', 'reuniao'].map((key) => link(key)).join('')}
      ${action('search', 'Buscar')}</div></section>
    <section class="ios-group"><h3>Ajuda e conta</h3><div class="ios-list">${action('help', 'O que significa cada termo')}${action('about', 'Sobre os dados')}
      ${action('password', 'Trocar minha senha')}${action('logout', 'Sair', 'danger')}</div></section>`;
}

const screens = {
  inicio: dashboard, secretarias: secretaryPage, financeiro: financePage, emendas: emendaPage,
  orcamento: executionPage, dotacoes: dotPage, fornecedores: supplierPage,
  compromissos: () => commitments('compromissos'),
  pagamentos: (origin) => page(menu.pagamentos[0], 'Empenhos já liquidados que aguardam pagamento, dos mais antigos aos mais novos.', paymentQueue(totals(current())),
    ['inicio', 'alertas'].includes(origin) ? origin : 'financeiro'),
  // O atalho Despesas do app real abre a Execução do orçamento; não há tela separada.
  despesas: () => { setTimeout(() => go('#orcamento', { replace: true })); return ''; },
};

function alignScope(key, id) {
  if (!id) return;
  const detail = key === 'secretarias' ? lookup(id)
    : key === 'dotacoes' ? dotacoes.find((item) => item.id === id)
    : key === 'emendas' ? emendas.find((item) => item.id === id)
    : undefined;
  if (detail && state.scope !== 'municipio') state.scope = detail.sec || detail.id;
}

const phoneLayout = window.matchMedia('(max-width: 760px)');

function arrangePhoneOverview() {
  const heading = $('#conteudo .page-head');
  const hero = $('.dashboard-top .hero');
  const overview = $('.dashboard-top');
  // A unidade e o período estão no cabeçalho. O título da tela fica para leitores de tela,
  // e o nome do indicador ocupa a primeira linha do cartão, ao lado do botão de ocultar.
  $('.overview-source')?.remove();
  const title = heading.querySelector('h1');
  title.classList.add('sr-only');
  hero.querySelector('.hero-top').prepend(hero.querySelector('.hero-heading'));
  const link = hero.querySelector('.hero-link');
  if (link.matches('a')) link.setAttribute('href', '#recursos/inicio');
  link.querySelector('span').classList.add('sr-only');
  link.querySelector('svg').outerHTML = icon('chevron-right', 21);
  const amount = hero.querySelector('.hero-value');
  const amountRow = document.createElement('div');
  amountRow.className = 'hero-amount-row';
  amount.before(amountRow);
  amountRow.append(amount, link);

  const execution = overview.querySelector('.overview-right > .panel');
  const executionSummary = document.createElement('div');
  executionSummary.className = 'mobile-execution-summary';
  const executionLink = execution.querySelector('a');
  executionLink.querySelector('span').textContent = 'Ver execução do orçamento';
  executionLink.href = '#orcamento/inicio';
  executionLink.dataset.action = 'open-execution';
  executionSummary.append(execution.querySelector('.exec-summary'), executionLink);
  execution.replaceWith(executionSummary);

  overview.before(title, hero);
  heading.remove();
  const queueLink = $('.dashboard-bottom a[href="#pagamentos"]');
  if (queueLink) queueLink.href = '#pagamentos/inicio';
}

function render(focusSelector = '') {
  const { key, id } = getRoute();
  alignScope(key, id);
  document.body.dataset.screen = key;
  document.title = menu[key][0] + ' · Finance Hand';
  header(key);
  $('#conteudo').innerHTML = screens[key] ? screens[key](id) : supportingPage(key, id);
  if (key === 'inicio' && phoneLayout.matches) arrangePhoneOverview();
  if ($('#result-count')) updateListCount();
  if (focusSelector) $(focusSelector)?.focus({ preventScroll: true });
}

function renderResults() {
  const { key } = getRoute();
  const lists = { secretarias: secretaryResults, dotacoes: dotResults, emendas: emendaResults, fornecedores: supplierResults,
    compromissos: () => commitResults('compromissos'), fontes: sourceResults };
  if (!$('#results') || !lists[key]) return;
  $('#results').innerHTML = lists[key]();
  if (key === 'emendas') {
    $('#emenda-metrics').innerHTML = headerContext() ? emendaListSummary() : ledgerMetrics(totals(emendaRows()));
    document.querySelectorAll('[data-action^="emenda-tipo/"]').forEach((tab) =>
      tab.setAttribute('aria-pressed', String(tab.dataset.action.split('/')[1] === state.filter)));
  }
  updateListCount(true);
}

function updateListCount(speak = false) {
  const total = $('#results .data-list')?.childElementCount ?? 0;
  const summary = total === 1 ? '1 resultado' : `${integer(total)} resultados`;
  const count = $('#result-count');
  if (count) {
    count.hidden = total === 0;
    count.textContent = summary;
  }
  if (speak) announce(total ? summary : 'Nenhum resultado');
}

function announce(message) {
  $('#status').textContent = message;
}

function modal(title, body) {
  const dialog = $('#modal');
  dialog.innerHTML = `<div class="modal-head"><h2 id="modal-title">${title}</h2>
    <form method="dialog"><button class="icon-button" aria-label="Fechar">${icon('x', 20)}</button></form></div>
    <div class="modal-body">${body}</div>`;
  if (!dialog.open) dialog.showModal();
  dialog.querySelector('input, button')?.focus();
  dialog.querySelector('input')?.focus();
}

function globalSearch(query) {
  const q = normalize(query.trim());
  const records = [
    ...Object.entries(menu).map(([key, [title, symbol]]) => ({ title, symbol, href: '#' + key, meta: 'Módulo' })),
    ...current().map((item) => ({ title: item.nome, href: '#secretarias/' + item.id, meta: 'Secretaria', symbol: 'building-2' })),
    ...scoped(dotacoes).map((item) => ({ title: item.nome, href: '#dotacoes/' + item.id, meta: 'Dotação · ' + item.id, symbol: 'files' })),
    ...scoped(emendas).map((item) => ({ title: item.nome, href: '#emendas/' + item.id, meta: 'Emenda · ' + item.ano, symbol: 'flag' })),
  ];
  return dataList(q ? records.filter((item) => normalize(item.title + ' ' + item.meta).includes(q)).slice(0, 30) : records.slice(0, 8), row);
}

function exportCsv(key) {
  const dot = key === 'dotacoes';
  const rows = dot ? dotRows() : supplierRows();
  const cols = dot ? ['Código', 'Dotação', 'Secretaria', 'Saldo disponível (R$)'] : ['Código', 'Fornecedor', 'Secretaria', 'Pago (R$)'];
  const values = rows.map((item) => [item.id, item.nome, lookup(item.sec).nome, dot ? balance(item) : item.valor]);
  const metadata = [['Finance Hand · Dados fictícios'], ['Município', 'Jacarezinho'], ['Unidade', scopeLabel()],
    ['Período', recortes[state.period].nome], ['Data de referência', recortes[state.period].data]];
  const csv = [...metadata, [], cols, ...values].map((line) =>
    line.map((cell) => '"' + String(cell).replaceAll('"', '""') + '"').join(';')).join('\r\n');
  const url = URL.createObjectURL(new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8;' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'finance-hand-' + key + '-' + state.period + '.csv';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  announce('Planilha CSV preparada');
}

function runAction(button) {
  const [action, parameter] = button.dataset.action.split('/');
  const actions = {
    tema: () => { theme.choice = parameter; try { localStorage.setItem('fh-tema', parameter); } catch {} applyTheme();
      $('#modal .modal-body').innerHTML = accountMenu(); $(`#modal [data-action="tema/${parameter}"]`)?.focus(); },
    'menu-mask': () => { state.hidden = !state.hidden; render(); $('#modal .modal-body').innerHTML = accountMenu(); announce(state.hidden ? 'Valores ocultos' : 'Valores visíveis'); },
    about: () => modal('Sobre os dados', `<p class="modal-text">Os valores vêm da contabilidade da prefeitura e são atualizados uma vez por dia. A data de cada leitura aparece junto do saldo. Neste protótipo, todos os números são fictícios.</p>`),
    password: () => modal('Trocar minha senha', `<p class="modal-text">No app, a troca de senha abre aqui. O protótipo não tem contas de verdade.</p>`),
    logout: () => modal('Sair', `<p class="modal-text">No app, este botão encerra a sessão. O protótipo não tem contas de verdade.</p>`),
    more: () => modal('Menu', accountMenu()),
    'old-more': () => modal('Todos os módulos', `<div class="module-grid">${[...operacao, 'alertas', ...secondary].map(moduleCard).join('')}</div>
      <div class="action-strip">${helpButton()}</div>`),
    help: () => modal('Glossário financeiro', `<dl class="glossary">${definitions.map(([term, detail]) => `<div><dt>${term}</dt><dd>${detail}</dd></div>`).join('')}</dl>`),
    search: () => modal('Buscar no painel', `<label class="search-field">${icon('search', 18)}<span class="sr-only">Buscar módulo ou registro</span><input type="search" id="global-search" placeholder="Módulo, secretaria, dotação ou emenda"></label><div id="global-results">${globalSearch('')}</div>`),
    mask: () => { state.hidden = !state.hidden; render('[data-action="mask"]'); announce(state.hidden ? 'Valores ocultos' : 'Valores visíveis'); },
    'scope-dotacoes': () => { state.scope = parameter; go('#dotacoes'); },
    'open-execution': () => { state.unit = 'ano'; },
    profile: () => modal('Menu', accountMenu()),
    'old-profile': () => modal('Perfil', `<div class="profile-card"><span class="profile-avatar">${icon('circle-user-round', 28)}</span>
      <div><strong>Equipe de finanças</strong><small>Prefeitura de Jacarezinho · protótipo</small></div></div>
      <div class="action-strip">${helpButton()}</div>
      <p class="context-note">${icon('info', 15)} Conta fictícia. No app, aqui ficam os dados da pessoa e a saída da conta.</p>`),
    'emenda-tipo': () => { state.filter = parameter || ''; renderResults(); },
    context: () => modal('Recorte do painel', contextPicker()),
    pick: () => { const [key, choice] = parameter.split(':'); applyContext(key, choice); $('#modal .modal-body').innerHTML = contextPicker();
      $(`#modal [data-action="pick/${key}:${choice}"]`)?.focus(); },
    view: () => { const [key, option] = parameter.split(':'); state.view = { ...state.view, [key]: option }; render(`[data-action="view/${parameter}"]`); },
    range: () => { state.range = parameter; render('[data-action="range/' + parameter + '"]'); },
    unit: () => { state.unit = parameter; render('[data-action="unit/' + parameter + '"]'); },
    csv: () => { if (!state.hidden) exportCsv(parameter); else modal('Valores ocultos', '<p>Mostre os valores na Visão geral antes de exportar a planilha.</p>'); },
    print: () => window.print(),
  };
  actions[action]?.();
}

function helpButton() {
  return button('Glossário financeiro', 'help', 'circle-help');
}

document.addEventListener('input', (event) => {
  if (event.target.id === 'list-search') {
    state.query = event.target.value;
    renderResults();
  }
  if (event.target.id === 'global-search') $('#global-results').innerHTML = globalSearch(event.target.value);
});

document.addEventListener('change', (event) => {
  const id = event.target.id;
  if (id === 'list-filter' || id === 'list-sort') {
    state[id === 'list-filter' ? 'filter' : 'sort'] = event.target.value;
    renderResults();
    return;
  }
  if (id !== 'scope' && id !== 'period') return;
  applyContext(id, event.target.value, '#' + id);
});

function applyContext(id, choice, focus = '') {
  state[id] = choice;
  const { key, id: detail } = getRoute();
  if (id === 'scope' && detail && ['secretarias', 'dotacoes', 'emendas'].includes(key) &&
    (key !== 'secretarias' || (state.scope !== 'municipio' && detail !== state.scope))) {
    go('#' + key);
  } else {
    render(focus);
  }
  announce('Recorte atualizado. ' + scopeLabel() + '. ' + recortes[state.period].nome);
}

// Seleção de unidade e período no estilo das listas do iOS: grupos com rótulo, uma linha por opção e marca de seleção.
function contextPicker() {
  const group = (key, title, options) => `<section class="ios-group"><h3>${title}</h3><div class="ios-list" role="radiogroup" aria-label="${title}">${options.map(([value, label, detail]) =>
    `<button type="button" class="ios-option" role="radio" aria-checked="${state[key] === value}" data-action="pick/${key}:${value}"><span><strong>${label}</strong>${detail ? `<small>${detail}</small>` : ''}</span>${state[key] === value ? icon('check', 20) : ''}</button>`).join('')}</div></section>`;
  return group('scope', 'Unidade', [['municipio', 'Jacarezinho', 'Município inteiro'], ...departamentos.map((item) => [item.id, item.nome, 'Saldo disponível ' + (state.hidden ? '••••' : money(balance(snapshot(item)))) ])]) +
    group('period', 'Período', Object.entries(recortes).reverse().map(([key, item]) => [key, item.nome, 'Dados até ' + item.data])) +
    `<form method="dialog" class="ios-done"><button class="button primary">Concluído</button></form>`;
}

phoneLayout.addEventListener('change', () => {
  render();
});

const mobileListViews = new Map();

// Toques e cliques. O app trata ele mesmo links internos, botões de ação, fechar janelas e abrir detalhes.
// Motivo: em alguns visualizadores (o protótipo publicado aberto no app do Claude, por exemplo) o endereço não muda
// e o clique pode não chegar à página; o toque (pointerup) chega. Um toque já tratado cancela o clique que vem depois.
const TAPPABLE = 'a[data-href], a[href^="#"], [data-action], form[method="dialog"] button, summary';
// Links internos perdem o href: sem ele, o navegador (ou o visualizador) nunca tenta abrir outro endereço,
// o que no app do Claude recarregava o protótipo e o devolvia à Visão geral. O destino fica em data-href.
function holdLinks(root = document) {
  root.querySelectorAll('a[href^="#"]:not(.skip)').forEach((link) => {
    link.dataset.href = link.getAttribute('href');
    link.removeAttribute('href');
    link.setAttribute('role', 'link');
    link.tabIndex = 0;
  });
}
new MutationObserver(() => holdLinks()).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['href'] });
document.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && event.target.matches?.('a[data-href]')) { event.preventDefault(); activate(event.target); }
});
let tap = null;
let tapHandledAt = 0;
let swallowTouch = false;
function activate(target) {
  const element = target.closest(TAPPABLE);
  if (!element) return;
  if (element.matches('summary')) { const details = element.parentElement; details.open = !details.open; return; }
  if (element.matches('form[method="dialog"] button')) { element.closest('dialog')?.close(); return; }
  if (element.matches('[data-action]')) runAction(element);
  if (element.matches('a[data-href], a[href^="#"]')) {
    const hash = element.dataset.href || element.getAttribute('href');
    if (hash === '#conteudo' || hash === '#') { $('#conteudo')?.focus(); return; }
    // Dentro da janela, a tela troca por trás e a janela fecha logo depois: o toque não "atravessa" para a página.
    if ($('#modal')?.open) { go(hash); setTimeout(() => $('#modal').open && $('#modal').close(), 350); return; }
    go(hash);
  }
}
window.addEventListener('pointerdown', (event) => {
  swallowTouch = false;
  tap = event.button > 0 || event.target.closest('select, input, textarea') ? null
    : { x: event.clientX, y: event.clientY, element: event.target.closest(TAPPABLE) };
}, true);
window.addEventListener('pointercancel', () => { tap = null; }, true);
window.addEventListener('pointerup', (event) => {
  const start = tap;
  tap = null;
  if (!start?.element || Math.hypot(event.clientX - start.x, event.clientY - start.y) > 16) return;
  if (event.target.closest(TAPPABLE) !== start.element) return;
  tapHandledAt = Date.now();
  swallowTouch = true;
  activate(event.target);
}, true);
// Um toque já tratado não gera o clique de compatibilidade do navegador (que, em alguns celulares, caía no que estava atrás).
window.addEventListener('touchend', (event) => { if (swallowTouch && event.cancelable) event.preventDefault(); swallowTouch = false; }, { capture: true, passive: false });
window.addEventListener('click', (event) => {
  const element = event.target.closest(TAPPABLE);
  if (!element || event.metaKey || event.ctrlKey || event.shiftKey) return;
  event.preventDefault();
  if (Date.now() - tapHandledAt < 800) return;
  activate(event.target);
}, true);

window.addEventListener('hashchange', (event) => {
  if (event.isTrusted) routeHash = location.hash;
  const previous = getRoute(new URL(event.oldURL).hash);
  const next = getRoute();
  const onPhone = phoneLayout.matches;
  if (onPhone && !previous.id && $('#list-search')) {
    const { query, filter, sort, scope, period } = state;
    mobileListViews.set(previous.key, { query, filter, sort, scope, period, scroll: window.scrollY });
  }
  const saved = onPhone && !next.id ? mobileListViews.get(next.key) : undefined;
  const valid = saved?.scope === state.scope && saved?.period === state.period;
  state.query = valid ? saved.query : '';
  state.filter = valid ? saved.filter : '';
  state.sort = valid ? saved.sort : '';
  render('#conteudo');
  window.scrollTo(0, valid ? saved.scroll : 0);
});

render();

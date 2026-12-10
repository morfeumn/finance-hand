const $ = (selector) => document.querySelector(selector);
const root = 'capturas/';
const zoom = $('#zoom');
const picker = $('#screen-picker');
const nav = $('#screen-nav');
const before = $('#before-image');
const after = $('#after-image');
let displayed = 0;
let opener;

function escapeText(text) {
  return String(text).replace(/[&<>"']/g, (char) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[char]);
}

function time(value) {
  const seconds = Math.floor(value);
  return String(Math.floor(seconds / 60)).padStart(2, '0') + ':' + String(seconds % 60).padStart(2, '0');
}

function path(item, version) {
  return root + item.id + '-' + version + '.webp';
}

function groups() {
  return Object.entries(GRUPOS).map(([key, label]) => [label, COMPARACOES.filter((item) => item.grupo === key)]);
}

const grouped = groups();
picker.innerHTML = grouped.map(([label, entries]) => '<optgroup label="' + escapeText(label) + '">' +
  entries.map((item) => '<option value="' + item.id + '">' + escapeText(item.titulo) + '</option>').join('') +
  '</optgroup>').join('');
nav.innerHTML = grouped.map(([label, entries]) => '<h3>' + escapeText(label) + '</h3>' +
  entries.map((item) => '<a href="#' + item.id + '">' + escapeText(item.titulo) + '</a>').join('')).join('');

function populate() {
  const index = COMPARACOES.findIndex((item) => '#' + item.id === location.hash);
  displayed = Math.max(index, 0);
  const item = COMPARACOES[displayed];
  const known = item.tempo !== null;
  picker.value = item.id;
  for (const link of nav.querySelectorAll('a')) {
    if (link.hash === '#' + item.id) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  }

  const beforeSource = known ? 'Aplicativo original · ' + time(item.tempo) : 'Rascunho inicial';
  $('#group-label').textContent = GRUPOS[item.grupo];
  $('#screen-title').textContent = item.titulo;
  $('#position').textContent = (displayed + 1) + ' de ' + COMPARACOES.length;
  $('#before-source').textContent = beforeSource;
  before.src = path(item, 'antes');
  before.alt = item.titulo + ' · ' + beforeSource;
  after.src = path(item, 'depois');
  after.alt = item.titulo + ' · Protótipo atual';
  $('#before-note').textContent = item.antes;
  $('#after-note').textContent = item.depois;
  $('#reason').textContent = item.motivo;
  $('#previous').disabled = displayed === 0;
  $('#next').disabled = displayed === COMPARACOES.length - 1;
}

function go(index) {
  if (!COMPARACOES[index]) return;
  location.hash = COMPARACOES[index].id;
}

picker.addEventListener('change', () => { location.hash = picker.value; });
$('#previous').addEventListener('click', () => go(displayed - 1));
$('#next').addEventListener('click', () => go(displayed + 1));
window.addEventListener('hashchange', () => {
  if (location.hash !== '#comparacao') populate();
});
for (const button of document.querySelectorAll('[data-enlarge]')) {
  button.addEventListener('click', () => {
    const image = button.dataset.enlarge === 'antes' ? before : after;
    opener = button;
    const expanded = $('#zoom-image');
    expanded.src = image.src;
    expanded.alt = image.alt;
    $('#zoom-title').textContent = image.alt;
    zoom.showModal();
  });
}
zoom.addEventListener('close', () => opener?.focus());
populate();

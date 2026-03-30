/* ════════════════════════════════════════════════════════════════════════════
   UTILS — Terminal output helpers & virtual filesystem operations
   ════════════════════════════════════════════════════════════════════════════ */

// ── DOM REFERENCES ────────────────────────────────────────────────────
const O    = document.getElementById('output');
const CI   = document.getElementById('ci');
const PS   = document.getElementById('ps');
const SIDEBAR         = document.getElementById('sidebarPanel');
const SIDEBAR_HEADER  = document.getElementById('sidebarHeader');
const SIDEBAR_CONTENT = document.getElementById('sidebarContent');
const SIDEBAR_RESIZE  = document.getElementById('resizeHandle');
const MINIMIZE_BTN    = document.getElementById('minimizeBtn');
const CLOSE_BTN       = document.getElementById('closeBtn');
const TOGGLE_SIDEBAR_BTN = document.getElementById('toggleSidebarBtn');
const MATRIX_CANVAS   = document.getElementById('matrixRain');
const VIEW_BTNS       = document.querySelectorAll('.view-btn');
const THEME_PICKER    = document.getElementById('themePicker');
const THEME_GRID      = document.getElementById('themeGrid');

// ── OUTPUT HELPERS ────────────────────────────────────────────────────
function ln(html = '') {
  const line = document.createElement('div');
  line.className = 'line';
  line.innerHTML = html;
  O.appendChild(line);
  O.scrollTop = O.scrollHeight;
  if (captureMode) captureBuf.push(html.replace(/<[^>]*>/g, ''));
}

function blk() {
  O.appendChild(document.createElement('div')).className = 'blk';
}

function er(msg) {
  ln(`<span class="err">Error: ${esc(msg)}</span>`);
}

function esc(str) {
  return (str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function cln(inp) {
  ln(`<span class="oc">${gps()}${esc(inp)}</span>`);
}

function gps() {
  return `<span class="prompt">root@kali:${cwd}#</span> `;
}

function upP() {
  PS.textContent = `root@kali:${cwd}#`;
}

// ── FILESYSTEM HELPERS ────────────────────────────────────────────────
function getN(p) {
  const abs = res(p);
  if (!abs) return null;
  // Direct key match (e.g. FS['/root'], FS['/'])
  if (FS[abs] !== undefined) return FS[abs];
  // Walk tree, preferring direct FS keys at each level
  const parts = abs.split('/').filter(Boolean);
  let node = FS['/'];
  let curPath = '';
  for (const pt of parts) {
    if (!node || node.type !== 'dir' || !node.children) return null;
    curPath += '/' + pt;
    node = FS[curPath] !== undefined ? FS[curPath] : node.children[pt];
    if (node === undefined) return null;
  }
  return node || null;
}

function setN(p, v) {
  const abs = res(p);
  if (!abs || abs === '/') return;
  const d = abs.lastIndexOf('/');
  const parPath = d === 0 ? '/' : abs.slice(0, d);
  const name = abs.slice(d + 1);
  const parNode = getN(parPath);
  if (parNode && parNode.type === 'dir') parNode.children[name] = v;
}

function pan(p) {
  const r = res(p);
  const d = r.lastIndexOf('/');
  return { par: d === 0 ? '/' : r.slice(0, d), name: r.slice(d + 1) };
}

function res(p) {
  if (!p || p === '~') return '/root';
  if (p.startsWith('~/')) return '/root' + p.slice(1);
  if (!p.startsWith('/')) p = cwd + '/' + p;
  const parts = [];
  for (const pt of p.split('/')) {
    if (!pt || pt === '.') continue;
    if (pt === '..') { if (parts.length) parts.pop(); }
    else parts.push(pt);
  }
  return '/' + parts.join('/');
}

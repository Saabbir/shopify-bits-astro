// Shopify Bits: client-side behaviour shared by every page.
// Copy buttons, syntax highlighting, search across all parts, and reading progress.

const BASE = (document.body.dataset.base || '/').replace(/\/?$/, '/');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// ---------- Copy buttons on every code block ----------
for (const pre of document.querySelectorAll('main pre')) {
  const wrap = document.createElement('div');
  wrap.className = 'codewrap';
  pre.before(wrap);
  wrap.append(pre);
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'copy-btn';
  button.textContent = 'Copy';
  button.setAttribute('aria-label', 'Copy code');
  wrap.append(button);
}
document.addEventListener('click', async (event) => {
  const button = event.target.closest('.copy-btn');
  if (!button) return;
  const pre = button.parentElement.querySelector('pre');
  const reset = () => setTimeout(() => { button.textContent = 'Copy'; }, 1800);
  try {
    await navigator.clipboard.writeText(pre.innerText);
    button.textContent = 'Copied';
  } catch (error) {
    const range = document.createRange();
    range.selectNodeContents(pre);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    button.textContent = /Mac/.test(navigator.platform) ? 'Press \u2318C' : 'Press Ctrl+C';
  }
  reset();
});

// ---------- Syntax highlighting ----------
// Colours plain text inside code blocks. Existing diff lines, comments and marks keep their own colours.
const escHtml = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const wrapTok = (cls, t) => '<span class="' + cls + '">' + escHtml(t) + '</span>';
const JS_KW = 'const|let|var|function|return|if|else|for|of|in|async|await|new|class|extends|try|catch|finally|throw|import|export|from|default|this|typeof|null|true|false|undefined|break|continue|while|switch|case|instanceof';
const LIQ_KW = 'if|elsif|else|endif|unless|endunless|for|endfor|in|limit|offset|assign|capture|endcapture|case|when|endcase|render|section|sections|form|endform|paginate|endpaginate|by|schema|endschema|comment|endcomment|liquid|echo|content_for|doc|enddoc|continue|break|layout|style|endstyle|javascript|endjavascript|and|or|contains|cycle|increment|raw|endraw|block|endblock|with|as|window_size|true|false|nil|blank|empty';
const LIQ_INNER = new RegExp('("(?:\\\\.|[^"\\\\])*"|\'(?:\\\\.|[^\'\\\\])*\')|(\\|\\s*[a-z_]+)|\\b(' + LIQ_KW + ')\\b|(\\b\\d+(?:\\.\\d+)?\\b)', 'g');
function liquidToken(tok) {
  const m = /^(\{[{%]-?)([\s\S]*?)(-?[}%]\})$/.exec(tok);
  if (!m) return wrapTok('t-liq', tok);
  let out = '', last = 0, inner = m[2], x;
  LIQ_INNER.lastIndex = 0;
  while ((x = LIQ_INNER.exec(inner))) {
    out += escHtml(inner.slice(last, x.index));
    if (x[1]) out += wrapTok('t-str', x[1]);
    else if (x[2]) out += wrapTok('t-flt', x[2]);
    else if (x[3]) out += wrapTok('t-liq', x[3]);
    else out += wrapTok('t-num', x[4]);
    last = LIQ_INNER.lastIndex;
  }
  out += escHtml(inner.slice(last));
  return wrapTok('t-liq', m[1]) + out + wrapTok('t-liq', m[3]);
}
const MASTER = new RegExp([
  '(\\{%-?[\\s\\S]*?-?%\\}|\\{\\{-?[\\s\\S]*?-?\\}\\})',                              // 1 Liquid
  '(<!--[\\s\\S]*?-->|\\/\\*[\\s\\S]*?\\*\\/|(?:^|(?<=[\\s;(,{]))\\/\\/[^\\n]*)',        // 2 comments
  '("(?:\\\\.|[^"\\\\\\n])*"|(?<![A-Za-z])\'(?:\\\\.|[^\'\\\\\\n])*\'|`(?:\\\\.|[^`\\\\])*`)', // 3 strings
  '(<\\/?[A-Za-z][\\w:-]*)',                                                         // 4 HTML tag
  '((?<=\\s)[A-Za-z_@:][\\w:.-]*(?==)|(?<=\\s)--?[a-z][\\w-]*)',                       // 5 attribute or CLI flag
  '\\b(' + JS_KW + ')\\b',                                                             // 6 keyword
  '(\\b\\d+(?:\\.\\d+)?(?:px|rem|em|ms|vw|vh|s|%)?)',                                  // 7 number
  '([A-Za-z_][\\w-]*(?=\\s*:(?!:)))'                                                  // 8 property / key
].join('|'), 'gm');
function highlightText(text) {
  let out = '', last = 0, m;
  MASTER.lastIndex = 0;
  while ((m = MASTER.exec(text))) {
    if (m[0] === '') { MASTER.lastIndex++; continue; }
    out += escHtml(text.slice(last, m.index));
    if (m[1]) out += liquidToken(m[1]);
    else if (m[2]) out += wrapTok('t-com', m[2]);
    else if (m[3]) out += wrapTok(/^\s*:/.test(text.slice(MASTER.lastIndex)) && m[3][0] === '"' ? 't-prop' : 't-str', m[3]);
    else if (m[4]) out += wrapTok('t-tag', m[4]);
    else if (m[5]) out += wrapTok('t-att', m[5]);
    else if (m[6]) out += wrapTok('t-kw', m[6]);
    else if (m[7]) out += wrapTok('t-num', m[7]);
    else out += wrapTok('t-prop', m[8]);
    last = MASTER.lastIndex;
  }
  return out + escHtml(text.slice(last));
}
function highlight(code) {
  const walker = document.createTreeWalker(code, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (node.parentElement.closest('.del, .add, .c, mark')) continue;
    nodes.push(node);
  }
  for (const node of nodes) {
    const html = highlightText(node.nodeValue);
    if (html === escHtml(node.nodeValue)) continue;
    const tpl = document.createElement('template');
    tpl.innerHTML = html;
    node.replaceWith(tpl.content);
  }
}
try {
  document.querySelectorAll('main pre code').forEach(highlight);
} catch (error) {
  console.warn('Highlighting skipped', error);       // code stays readable, just uncoloured
}


// ---------- Reading progress (stored in this browser only) ----------
const READ_KEY = 'shopify-bits-read';
const LAST_KEY = 'shopify-bits-last';
const readSet = new Set((() => { try { return JSON.parse(localStorage.getItem(READ_KEY) || '[]'); } catch (e) { return []; } })());
const saveRead = () => { try { localStorage.setItem(READ_KEY, JSON.stringify([...readSet])); } catch (e) {} };
const readCount = (seriesId, total) => {
  let n = 0;
  for (let i = 1; i <= total; i++) if (readSet.has(seriesId + '-' + i)) n++;
  return n;
};

const currentKey = document.body.dataset.part;
if (currentKey) {
  readSet.add(currentKey);
  saveRead();
  try {
    localStorage.setItem(LAST_KEY, JSON.stringify({
      key: currentKey,
      url: location.pathname,
      title: document.querySelector('main h1')?.textContent.trim() || document.title,
      series: document.querySelector('#series-name')?.textContent.trim() || ''
    }));
  } catch (e) {}
}

function paintProgress() {
  // Individual parts (sidebar on series and part pages)
  document.querySelectorAll('a[data-key]').forEach((a) => a.classList.toggle('is-read', readSet.has(a.dataset.key)));
  // Whole series (home sidebar, learning path, cards, series pages)
  document.querySelectorAll('[data-series][data-total]').forEach((el) => {
    const total = Number(el.dataset.total);
    const r = readCount(el.dataset.series, total);
    const done = r === total;
    if (el.matches('.card')) {
      const k = el.querySelector('.k');
      const status = done ? ' · <span class="done">✓ read</span>' : r ? ' · ' + r + ' of ' + total + ' read' : '';
      k.innerHTML = esc(el.dataset.label) + status;
      const go = el.querySelector('.go');
      if (go) go.textContent = done ? 'Read again →' : r ? 'Continue →' : 'Start reading →';
      if (r && !done) {
        for (let i = 1; i <= total; i++) {
          if (!readSet.has(el.dataset.series + '-' + i)) { const u = el.dataset['part' + i]; if (u) el.href = u; break; }
        }
      }
    } else {
      el.classList.toggle('is-read', done);
      const old = el.querySelector('.prog');
      if (old) old.remove();
      if (r && !done && el.closest('#toc')) {
        const em = document.createElement('em');
        em.className = 'prog';
        em.textContent = r + '/' + total;
        el.lastElementChild.append(em);
      }
    }
  });
  // Home: resume link and progress summary
  const resume = document.getElementById('resume');
  if (resume) {
    let last = null;
    try { last = JSON.parse(localStorage.getItem(LAST_KEY) || 'null'); } catch (e) {}
    if (last && last.url) {
      resume.innerHTML = 'Pick up where you left off: <a href="' + esc(last.url) + '">' + esc(last.series ? last.series + ' · ' : '') + esc(last.title) + '</a>';
      resume.hidden = false;
    } else resume.hidden = true;
  }
  const tools = document.getElementById('progress-tools');
  if (tools) {
    const total = Number(tools.dataset.total);
    const done = [...readSet].length;
    tools.hidden = done === 0;
    tools.innerHTML = 'You\u2019ve opened ' + Math.min(done, total) + ' of ' + total + ' parts in this browser. <button type="button" class="linkbtn" id="reset-progress">Clear reading progress</button>';
  }
}
paintProgress();
document.addEventListener('click', (event) => {
  if (!event.target.closest('#reset-progress')) return;
  readSet.clear();
  try { localStorage.removeItem(READ_KEY); localStorage.removeItem(LAST_KEY); } catch (e) {}
  paintProgress();
});

// ---------- Search across every part ----------
const searchInput = document.getElementById('site-search');
const searchStatus = document.getElementById('search-status');
const results = document.getElementById('search-results');
const toc = document.getElementById('toc');
const hideWhileSearching = [document.getElementById('crumb'), document.getElementById('series-name'), toc].filter(Boolean);
let index = null;
let loading = null;

function loadIndex() {
  if (index) return Promise.resolve(index);
  if (!loading) {
    loading = fetch(BASE + 'search-index.json')
      .then((r) => r.json())
      .then((data) => (index = data.map((e) => ({ ...e, lower: e.x.toLowerCase(), titleLower: (e.t + ' ' + e.s).toLowerCase() }))))
      .catch(() => { loading = null; return null; });
  }
  return loading;
}
const escapeRe = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function snippet(entry, terms) {
  const first = terms.find((t) => entry.lower.includes(t)) || terms[0];
  const at = Math.max(0, entry.lower.indexOf(first));
  const start = Math.max(0, at - 60);
  let text = (start > 0 ? '\u2026' : '') + entry.x.slice(start, at + 110) + (at + 110 < entry.x.length ? '\u2026' : '');
  text = esc(text);
  const re = new RegExp('(' + terms.map((t) => escapeRe(esc(t))).join('|') + ')', 'gi');
  return text.replace(re, '<mark>$1</mark>');
}
async function runSearch() {
  const q = searchInput.value.trim().toLowerCase();
  const active = q.length >= 2;
  results.hidden = !active;
  hideWhileSearching.forEach((el) => { el.hidden = active; });
  if (!active) { results.innerHTML = ''; searchStatus.textContent = ''; return; }
  searchStatus.textContent = index ? '' : 'Loading\u2026';
  const data = await loadIndex();
  if (!data) { searchStatus.textContent = 'Search isn\u2019t available right now'; return; }
  if (searchInput.value.trim().toLowerCase() !== q) return;   // a newer search is on its way
  const terms = q.split(/\s+/).filter(Boolean);
  const found = data
    .filter((e) => terms.every((t) => e.lower.includes(t) || e.titleLower.includes(t)))
    .map((e) => ({ e, score: terms.reduce((n, t) => n + (e.titleLower.includes(t) ? 10 : 0) + Math.min(5, e.lower.split(t).length - 1), 0) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 30);
  searchStatus.textContent = found.length ? found.length + (found.length === 30 ? '+ results' : found.length === 1 ? ' result' : ' results') : 'No parts match';
  results.innerHTML = found.map(({ e }) =>
    '<li><a href="' + esc(e.u) + '"><small>' + esc(e.s) + ' · Part ' + e.n + '</small><b>' + esc(e.t) + '</b><span>' + snippet(e, terms) + '</span></a></li>'
  ).join('');
}
if (searchInput) {
  let timer;
  searchInput.addEventListener('focus', loadIndex, { once: true });
  searchInput.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(runSearch, 120); });
  searchInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      const first = results.querySelector('a');
      if (first) { event.preventDefault(); location.href = first.href; }
    } else if (event.key === 'Escape') {
      searchInput.value = '';
      runSearch();
    }
  });
}

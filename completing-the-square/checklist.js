// Shared by the case study and the interactive lesson. Students control their own checkmarks.
(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const lesson = byId('lesson');
  const content = lesson || document.querySelector('.case-body');
  const guide = lesson ? '../projects/completing-the-square/' : '';
  const app = lesson ? '' : byId('task-practice').getAttribute('href').split('#')[0];
  const items = [
    ['predict', 'Prediction', 'Make a prediction', guide + '#prediction'],
    ['watch', 'First four minutes', 'Watch the first four minutes', guide + '#video'],
    ['guide', 'Guided practice', 'Work through the six steps', guide + '#guide'],
    ['practice', 'Practice questions', 'Try the practice questions', app + '#practice'],
    ['graph', 'Graph', 'Explore the graph', app + '#graph'],
    ['exit', 'Exit ticket', 'Complete the exit ticket', app + '#exit-ticket'],
    ['final', 'Final minute', 'Watch the final minute', guide + '#review-video'],
    ['review', 'Guided review', 'Review the guided practice', guide + '#guided-review'],
    ['downloads', 'Downloads', 'Download notes and exit ticket', guide + '#resources']
  ];
  const key = 'kjkportfolio.square.checklist.v1';
  const collapsedKey = 'kjkportfolio.square.collapsed';
  const desktop = matchMedia('(min-width: 64rem)');
  const shell = document.createElement('div');
  shell.className = lesson ? 'sq-shell sq-app' : 'sq-shell sq-story';
  const rail = document.createElement('aside');
  rail.className = 'sq-rail';
  rail.setAttribute('aria-label', 'Lesson progress');
  rail.innerHTML = `
    <div class="sq-panel">
      <div class="sq-head">
        <button id="sq-toggle" type="button" aria-expanded="false" aria-controls="sq-details">
          <span>Lesson checklist</span>
          <span id="sq-total" aria-live="polite" aria-atomic="true"></span>
          <svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18">
            <path d="m4 7 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
        <progress class="sq-meter" aria-label="Activities completed" value="0" max="${items.length}"></progress>
        <div class="sq-current">
          <div id="sq-activity"><span id="sq-number"></span><strong id="sq-title"></strong></div>
          <label><input type="checkbox" id="sq-mark" aria-describedby="sq-activity"><span id="sq-action"></span></label>
        </div>
      </div>
      <div id="sq-details" hidden>
        <ol id="sq-list" aria-label="All nine activities">
          ${items.map(([id, , title, url], i) => `
            <li>
              <label><input type="checkbox" value="${id}" aria-labelledby="task-${id}"></label>
              <a id="task-${id}" href="${url}"><span class="sq-index">${i+1}.</span><span>${title}</span>
                <span aria-hidden="true">→</span></a>
            </li>`).join('')}
        </ol>
        <div class="sq-meta">
          <span id="sq-save">Saved in this browser</span>
          <button id="sq-reset" type="button" disabled>Reset checklist</button>
        </div>
      </div>
    </div>`;

  // Leave the original linked checklist in place when JavaScript is unavailable.
  if (!lesson) {
    byId('square-count').remove();
    byId('checklist').innerHTML = `
      <a class="text-link" href="#video">Watch the first four minutes ↓</a>
      <button type="button" id="sq-open" aria-controls="sq-details">View checklist</button>`;
  }
  content.before(shell);
  shell.append(content, rail);
  const head = rail.querySelector('.sq-head');
  const meter = rail.querySelector('.sq-meter');
  const toggle = byId('sq-toggle');
  const details = byId('sq-details');
  const mark = byId('sq-mark');
  const reset = byId('sq-reset');
  const boxes = [...details.querySelectorAll('input')];
  const links = [...details.querySelectorAll('a')];
  let current = 0;
  let collapsed = false;
  let saved = new Set();

  function redrawMarks() {
    boxes.forEach(box => { box.checked = saved.has(box.value); });
    mark.checked = boxes[current].checked;
    byId('sq-action').textContent = mark.checked ? 'Completed' : 'Mark as complete';
    const total = saved.size;
    const text = total + ' of ' + boxes.length + ' complete';
    if (byId('sq-total').textContent !== text) byId('sq-total').textContent = text;
    meter.value = total;
    reset.disabled = total === 0;
  }
  function restore() {
    try {
      const data = JSON.parse(localStorage.getItem(key) || '[]');
      if (Array.isArray(data)) saved = new Set(boxes.map(b => b.value).filter(id => data.includes(id)));
    } catch {
      byId('sq-save').textContent = 'Saved on this page only';
    }
    redrawMarks();
  }
  function save() {
    try {
      if (saved.size) localStorage.setItem(key, JSON.stringify([...saved]));
      else localStorage.removeItem(key);
    } catch { byId('sq-save').textContent = 'Saved on this page only'; }
    redrawMarks();
  }
  function update(id, value) {
    if (value) saved.add(id);
    else saved.delete(id);
    save();
  }
  details.addEventListener('change', e => update(e.target.value, e.target.checked));
  mark.addEventListener('change', () => update(boxes[current].value, mark.checked));
  reset.addEventListener('click', () => {
    saved.clear();
    save();
    document.dispatchEvent(new Event('square:reset'));
    mark.focus({preventScroll: true});
  });
  window.addEventListener('storage', e => { if (!e.key || e.key === key) restore(); });
  window.addEventListener('pageshow', e => { if (e.persisted) restore(); });

  // Reveal a row within the checklist without moving the page or interrupting the video.
  function revealRow() {
    if (details.hidden) return;
    const row = links[current].parentElement;
    const offset = row.getBoundingClientRect().top - details.getBoundingClientRect().top;
    if (offset < 0) details.scrollTop += offset;
    else if (offset + row.offsetHeight > details.clientHeight)
      details.scrollTop += offset + row.offsetHeight - details.clientHeight;
  }
  function select(id) {
    const next = items.findIndex(item => item[0] === id);
    if (next < 0 || links[next].hasAttribute('aria-current')) return;
    links[current].removeAttribute('aria-current');
    current = next;
    links[current].setAttribute('aria-current', 'step');
    byId('sq-number').textContent = 'Step ' + (current + 1) + ' of ' + items.length;
    byId('sq-title').textContent = items[current][1];
    redrawMarks();
    if (desktop.matches) revealRow();
  }
  function expand(open) {
    details.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    if (open) revealRow();
  }
  function openChecklist() {
    expand(true);
    toggle.focus({preventScroll: true});
  }
  function adjust() {
    const h = desktop.matches ? 0 : Math.ceil(head.getBoundingClientRect().height);
    document.documentElement.style.setProperty('--sq-height', h + 'px');
    revealRow();
  }
  // Make room for the footer as it enters the viewport, keeping the header and current control visible.
  const footer = document.querySelector('.footer');
  function fitSidebar() {
    if (!desktop.matches) return;
    const visible = Math.max(0, Math.ceil(innerHeight - footer.getBoundingClientRect().top));
    const height = visible + 'px';
    if (rail.style.getPropertyValue('--sq-foot') !== height) {
      rail.style.setProperty('--sq-foot', height);
      revealRow();
    }
  }
  window.addEventListener('scroll', fitSidebar, {passive: true});
  window.addEventListener('resize', fitSidebar);
  function layout() {
    document.documentElement.classList.toggle('sq-docked', !desktop.matches);
    expand(desktop.matches && !collapsed);
    adjust();
    fitSidebar();
  }
  try { collapsed = localStorage.getItem(collapsedKey) === 'yes'; } catch { /* Use the default. */ }
  toggle.addEventListener('click', () => {
    expand(details.hidden);
    if (desktop.matches) {
      collapsed = details.hidden;
      try { localStorage.setItem(collapsedKey, collapsed ? 'yes' : 'no'); } catch { /* Optional preference. */ }
    }
  });
  byId('sq-open')?.addEventListener('click', openChecklist);
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || details.hidden || (desktop.matches && !rail.contains(e.target))) return;
    expand(false);
    toggle.focus({preventScroll: true});
  });
  document.addEventListener('focusin', e => {
    if (!desktop.matches && !rail.contains(e.target) && !details.hidden) expand(false);
  });
  document.addEventListener('click', e => {
    if (!desktop.matches && !rail.contains(e.target) && e.target.id !== 'sq-open' &&
        !e.target.closest('a[href$="#checklist"]')) expand(false);
  });
  details.addEventListener('click', e => {
    if (e.target.closest('a') && !desktop.matches && !e.ctrlKey && !e.metaKey) expand(false);
  });
  if (lesson) {
    document.querySelectorAll('a[href$="#checklist"]').forEach(a => a.addEventListener('click', e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      openChecklist();
    }));
  }
  desktop.addEventListener('change', layout);
  if (window.ResizeObserver) {
    new ResizeObserver(adjust).observe(head);
    new ResizeObserver(fitSidebar).observe(content);
  } else window.addEventListener('resize', adjust);
  restore();
  select('predict');
  layout();
  window.squareChecklist = {select, open: openChecklist};
})();

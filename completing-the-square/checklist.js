// A single expanded overview is the starting point and the return point on both pages.
(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const lesson = byId('lesson');
  const content = lesson || document.querySelector('.case-body');
  const guide = lesson ? '../projects/completing-the-square/' : '';
  const app = lesson ? '' : byId('task-practice').getAttribute('href').split('#')[0];
  const items = [
    ['predict', 'Prediction', 'Make a prediction', guide + '#prediction'],
    ['watch', 'Video', 'Watch the video', guide + '#video'],
    ['guide', 'Guided practice', 'Work through the six steps', guide + '#guide'],
    ['practice', 'Practice questions', 'Complete the interactive practice', app + '#practice'],
    ['graph', 'Interactive graph', 'Explore the interactive graph', app + '#graph'],
    ['exit', 'Exit ticket', 'Complete the exit ticket', app + '#exit-ticket'],
    ['final', 'Final minute', 'Watch the final minute', guide + '#review-video'],
    ['review', 'Guided review', 'Review the guided practice', guide + '#guided-review'],
    ['downloads', 'Downloads', 'Download the learning resources', guide + '#resources']
  ];
  const key = 'kjkportfolio.square.checklist.v1';
  const desktop = matchMedia('(min-width: 64rem)');
  const start = byId('start') || document.createElement('div');
  start.classList.add('sq-start', 'frame');
  if (!lesson) start.classList.add('case-body');
  const overview = byId('checklist') || document.createElement('details');
  overview.id = 'checklist';
  overview.className = 'sq-panel';
  overview.open = true;
  overview.innerHTML = `
    <summary id="sq-toggle" aria-controls="sq-details">
      <span>Lesson Checklist</span><span id="sq-total" role="status"></span>
      <svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18">
        <path d="m4 7 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </summary>
    <div id="sq-details">
      <progress class="sq-meter" aria-label="Activities completed" value="0" max="${items.length}"></progress>
      <p id="sq-help">Choose an activity. Select <strong>Mark as complete</strong> when you finish to return to this checklist.</p>
      <ol id="sq-list" aria-label="All nine activities">
        ${items.map(([id, , title, url], i) => `
          <li>
            <label><input type="checkbox" value="${id}" aria-labelledby="task-${id}"></label>
            <a id="task-${id}" href="${url}"><span class="sq-index">${i+1}.</span><span>${title}</span>
              <span class="sq-next" hidden>Next</span><span aria-hidden="true">→</span></a>
          </li>`).join('')}
      </ol>
      <div class="sq-meta">
        <span id="sq-save">Checkmarks are saved in this browser.</span>
        <button id="sq-reset" type="button" disabled>Reset checklist</button>
      </div>
    </div>`;
  if (lesson) start.append(overview);

  const shell = document.createElement('div');
  shell.className = lesson ? 'sq-shell sq-app' : 'sq-shell sq-story';
  const rail = document.createElement('aside');
  rail.className = 'sq-rail';
  rail.setAttribute('aria-label', 'Current activity');
  rail.innerHTML = `
    <div class="sq-card">
      <button id="sq-open" type="button" aria-controls="checklist">
        <span>Lesson checklist ↑</span><span id="sq-count"></span>
      </button>
      <progress class="sq-meter" aria-label="Activities completed" value="0" max="${items.length}"></progress>
      <div class="sq-current">
        <div id="sq-activity"><span id="sq-number"></span><strong id="sq-title"></strong></div>
        <label><input type="checkbox" id="sq-mark" aria-describedby="sq-activity"><span id="sq-action"></span></label>
      </div>
    </div>`;
  content.before(start, shell);
  shell.append(content, rail);
  const toggle = byId('sq-toggle');
  const reset = byId('sq-reset');
  const mark = byId('sq-mark');
  const boxes = [...overview.querySelectorAll('input')];
  const links = [...overview.querySelectorAll('a')];
  const help = byId('sq-help');
  const instructions = help.innerHTML;
  let current = 0;
  let saved = new Set();

  // Place a completion control directly after the prediction, even when the progress bar is offscreen.
  const prediction = byId('prediction-action');
  if (prediction) prediction.innerHTML = `
    <label><input type="checkbox" id="sq-predict" aria-describedby="prediction-heading">
      <span id="sq-predict-action"></span></label>`;
  function paintControl(box, label, checked) {
    box.checked = checked;
    label.textContent = checked ? 'Completed' : 'Mark as complete';
  }
  function updateCurrent() {
    byId('sq-number').textContent = 'Step ' + (current + 1) + ' of ' + items.length;
    byId('sq-title').textContent = items[current][1];
    paintControl(mark, byId('sq-action'), saved.has(items[current][0]));
  }
  function redraw() {
    const next = boxes.findIndex(box => !saved.has(box.value));
    boxes.forEach((box, i) => {
      box.checked = saved.has(box.value);
      if (i === next) links[i].setAttribute('aria-current', 'step');
      else links[i].removeAttribute('aria-current');
      links[i].querySelector('.sq-next').hidden = i !== next;
    });
    updateCurrent();
    if (prediction) paintControl(byId('sq-predict'), byId('sq-predict-action'), boxes[0].checked);
    const count = saved.size + ' of ' + boxes.length + ' complete';
    byId('sq-total').textContent = count;
    byId('sq-count').textContent = count;
    document.querySelectorAll('.sq-meter').forEach(meter => meter.value = saved.size);
    reset.disabled = saved.size === 0;
    help.innerHTML = next === -1
      ? '<strong>Lesson complete.</strong> You can revisit any activity below.'
      : instructions;
  }
  function storageWarning() {
    byId('sq-save').textContent = 'Checkmarks last until you leave this page.';
  }
  function restore() {
    try {
      const data = JSON.parse(localStorage.getItem(key) || '[]');
      if (Array.isArray(data)) saved = new Set(boxes.map(b => b.value).filter(id => data.includes(id)));
    } catch { storageWarning(); }
    redraw();
  }
  function save() {
    try {
      if (saved.size) localStorage.setItem(key, JSON.stringify([...saved]));
      else localStorage.removeItem(key);
    } catch { storageWarning(); }
    redraw();
  }

  // Opening the overview never launches the next activity or submits a student's work.
  function openChecklist(fromStart = false) {
    document.dispatchEvent(new Event('square:overview'));
    overview.open = true;
    if (!fromStart && location.hash !== '#checklist') history.replaceState(history.state, '', '#checklist');
    const next = links.find(link => link.hasAttribute('aria-current'));
    const target = fromStart ? start : overview;
    target.scrollIntoView({block: 'start'});
    const focus = fromStart ? start : (next || toggle);
    focus.focus({preventScroll: true});
    if (!fromStart && next && next.getBoundingClientRect().bottom > innerHeight - 12) {
      next.scrollIntoView({block: 'center'});
    }
    syncRail();
  }
  function update(id, checked) {
    if (checked) saved.add(id);
    else saved.delete(id);
    save();
    if (checked) openChecklist();
  }
  overview.addEventListener('change', event => update(event.target.value, event.target.checked));
  mark.addEventListener('change', () => update(items[current][0], mark.checked));
  byId('sq-predict')?.addEventListener('change', e => update('predict', e.target.checked));
  reset.addEventListener('click', () => {
    saved.clear();
    save();
    document.dispatchEvent(new Event('square:reset'));
    openChecklist();
  });
  byId('sq-open').addEventListener('click', () => openChecklist());
  overview.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    overview.open = false;
    toggle.focus();
  });
  if (lesson) {
    document.querySelectorAll('a[href$="#checklist"]').forEach(a => a.addEventListener('click', e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      openChecklist();
    }));
  }
  function select(id) {
    const next = items.findIndex(item => item[0] === id);
    if (next < 0 || next === current) return;
    current = next;
    updateCurrent();
    syncRail();
  }

  // Keep the active step within reach while the learner works, without covering the overview.
  function syncRail() {
    const working = overview.getBoundingClientRect().bottom <= Math.max(48, innerHeight * .25);
    rail.hidden = !working;
    // Only offer one completion control while the prediction box is in view.
    if (prediction) {
      const rect = prediction.getBoundingClientRect();
      mark.parentElement.hidden = current === 0 && rect.top >= 0 && rect.bottom <= innerHeight - 110;
    }
  }
  function adjust() {
    document.documentElement.classList.toggle('sq-docked', !desktop.matches);
    const height = desktop.matches ? 0 : Math.ceil(rail.getBoundingClientRect().height);
    if (height || desktop.matches) document.documentElement.style.setProperty('--sq-height', height + 'px');
    syncRail();
  }
  desktop.addEventListener('change', adjust);
  window.addEventListener('scroll', syncRail, {passive: true});
  window.addEventListener('resize', adjust);
  overview.addEventListener('toggle', syncRail);
  window.addEventListener('storage', e => { if (!e.key || e.key === key) restore(); });
  window.addEventListener('pageshow', e => {
    if (e.persisted) restore();
    syncRail();
  });
  if (window.ResizeObserver) {
    new ResizeObserver(adjust).observe(rail);
    new ResizeObserver(syncRail).observe(start);
  }
  restore();
  adjust();
  window.squareChecklist = {select, open: openChecklist};
})();

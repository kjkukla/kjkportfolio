// One set of checkmarks, shown at the start and directly under each activity.
(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const lesson = byId('lesson');
  const guide = lesson ? '../projects/completing-the-square/' : '';
  const app = lesson ? '' : byId('task-practice').getAttribute('href').split('#')[0];
  const items = [
    ['predict', 'Prediction', 'Make a prediction', guide + '#prediction'],
    ['watch', 'Video', 'Watch the video', guide + '#video'],
    ['guide', 'Guided practice', 'Work through the six steps', guide + '#guide'],
    ['practice', 'All six questions', 'Complete the interactive practice', app + '#practice'],
    ['graph', 'Interactive graph', 'Explore the interactive graph', app + '#graph'],
    ['exit', 'Exit ticket', 'Complete the exit ticket', app + '#exit-ticket'],
    ['final', 'Final minute', 'Watch the final minute', guide + '#review-video'],
    ['review', 'Guided review', 'Review the guided practice', guide + '#guided-review'],
    ['downloads', 'Downloads', 'Download the learning resources', guide + '#resources']
  ];
  const key = 'kjkportfolio.square.checklist.v1';
  const overview = byId('checklist') || document.createElement('details');
  if (lesson) {
    overview.id = 'checklist';
    lesson.before(overview);
  }
  const panels = [];
  let saved = new Set();

  function makeChecklist(host, prefix) {
    const local = !!host;
    const panel = local ? document.createElement('details') : overview;
    if (local) {
      host.innerHTML = `
        <div class="sq-step">
          <div><span class="sq-step-number"></span><strong class="sq-step-title"></strong></div>
          <button type="button" class="sq-mark">Mark as complete</button>
          <a class="sq-continue" hidden></a>
        </div>`;
      host.append(panel);
    }
    panel.className = 'sq-panel';
    panel.open = true;
    panel.innerHTML = `
      <summary>
        <span>Lesson Checklist</span><span class="sq-total"></span>
        <svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18">
          <path d="m4 7 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </summary>
      <progress class="sq-meter" aria-label="Activities completed" value="0" max="${items.length}"></progress>
      ${local ? '' : '<p id="sq-help"></p>'}
      <ol class="sq-list" aria-label="All nine activities">
        ${items.map(([id, , title, url], i) => `
          <li>
            <label><input type="checkbox" value="${id}" aria-labelledby="${prefix}task-${id}"></label>
            <a id="${prefix}task-${id}" href="${url}"><span class="sq-index">${i+1}.</span><span>${title}</span>
              <span class="sq-flag"></span><span aria-hidden="true">→</span></a>
          </li>`).join('')}
      </ol>
      ${local ? '' : `<div class="sq-meta">
        <span id="sq-save">Checkmarks are saved in this browser.</span>
        <button id="sq-reset" type="button" disabled>Reset checklist</button>
      </div>`}`;
    const view = {
      host, panel, summary: panel.querySelector('summary'),
      total: panel.querySelector('.sq-total'), meter: panel.querySelector('progress'),
      rows: [...panel.querySelectorAll('li')].map(row => ({
        box: row.querySelector('input'), link: row.querySelector('a'), flag: row.querySelector('.sq-flag')
      })),
      mark: host?.querySelector('.sq-mark'), next: host?.querySelector('.sq-continue')
    };
    if (!local) {
      view.summary.id = 'sq-toggle';
      view.total.id = 'sq-total';
      panel.querySelector('ol').id = 'sq-list';
    }
    panels.push(view);
    panel.addEventListener('change', e => update(e.target.value, e.target.checked));
    panel.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        panel.open = false;
        view.summary.focus();
      }
    });
    view.mark?.addEventListener('click', () => {
      panel.open = true;
      update(host.dataset.activity, true);
      // Keep keyboard focus at this activity. Navigation is always a separate choice.
      (view.next.hidden ? view.summary : view.next).focus({preventScroll: true});
    });
    return view;
  }

  makeChecklist(null, '');
  document.querySelectorAll('.sq-local').forEach(host => makeChecklist(host, host.dataset.activity + '-'));
  const reset = byId('sq-reset');
  const message = document.createElement('span');
  message.className = 'sq-announcement';
  message.setAttribute('role', 'status');
  document.body.append(message);

  function draw(view) {
    const {host, panel, total, meter, rows, mark, next} = view;
    const current = host ? items.findIndex(item => item[0] === host.dataset.activity) : -1;
    const done = current >= 0 && saved.has(items[current][0]);
    let upcoming = items.findIndex(([id], i) => i > current && !saved.has(id));
    if (upcoming === -1) upcoming = items.findIndex(([id]) => !saved.has(id));
    const highlight = current >= 0 && !done ? current : upcoming;
    total.textContent = saved.size + ' of ' + items.length + ' complete';
    meter.value = saved.size;
    rows.forEach(({box, link, flag}, i) => {
      box.checked = saved.has(box.value);
      if (i === highlight) link.setAttribute('aria-current', 'step');
      else link.removeAttribute('aria-current');
      flag.textContent = i !== highlight ? '' : i === current ? 'Here' : 'Next';
    });
    if (!host) return;
    const number = current + 1;
    const title = items[current][1];
    const step = 'Step ' + number;
    host.querySelector('.sq-step-number').textContent = done ? '✓ ' + step + ' complete' : step + ' of ' + items.length;
    host.querySelector('.sq-step-title').textContent = title;
    panel.setAttribute('aria-label', 'Lesson checklist after ' + title.toLowerCase());
    mark.setAttribute('aria-label', 'Mark as complete, ' + step + ', ' + title);
    mark.hidden = done;
    next.hidden = !done || upcoming < 0;
    if (!next.hidden) {
      next.href = items[upcoming][3];
      const label = (upcoming > current ? 'Continue to Step ' : 'Go to Step ') + (upcoming + 1);
      next.textContent = label + ' →';
      next.setAttribute('aria-label', label + ', ' + items[upcoming][1]);
    }
  }
  function redraw() {
    panels.forEach(draw);
    reset.disabled = !saved.size;
    const help = byId('sq-help');
    if (!saved.size) help.textContent = 'Select Step 1 to make your prediction.';
    else if (saved.size === items.length) help.textContent = 'Lesson complete. You can revisit any activity below.';
    else help.textContent = 'Select the highlighted step to continue where you left off.';
  }
  function storageWarning() {
    byId('sq-save').textContent = 'Checkmarks last until you leave this page.';
  }
  function restore() {
    try {
      const data = JSON.parse(localStorage.getItem(key) || '[]');
      if (Array.isArray(data)) saved = new Set(items.map(item => item[0]).filter(id => data.includes(id)));
    } catch { storageWarning(); }
    redraw();
  }
  function save() {
    try {
      if (saved.size) localStorage.setItem(key, JSON.stringify([...saved]));
      else localStorage.removeItem(key);
    } catch { storageWarning(); }
    redraw();
    message.textContent = byId('sq-total').textContent;
  }
  function update(id, checked) {
    if (checked) saved.add(id);
    else saved.delete(id);
    save();
  }
  reset.addEventListener('click', () => {
    saved.clear();
    save();
    document.dispatchEvent(new Event('square:reset'));
    byId('sq-toggle').focus({preventScroll: true});
  });
  window.addEventListener('storage', e => { if (!e.key || e.key === key) restore(); });
  window.addEventListener('pageshow', e => { if (e.persisted) restore(); });

  // Only explicit links to the starting overview move the learner back to it.
  function openChecklist(fromStart = false) {
    document.dispatchEvent(new Event('square:overview'));
    overview.open = true;
    const target = fromStart ? byId('start') : overview;
    target.scrollIntoView({block: 'start'});
    (fromStart ? target : byId('sq-toggle')).focus({preventScroll: true});
  }
  if (lesson) {
    document.querySelectorAll('a[href$="#checklist"]').forEach(a => a.addEventListener('click', e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      openChecklist();
    }));
  }
  // The two video segments share a player. Interactive exercises also reuse one stage.
  const shared = panels.find(view => view.host?.dataset.activity === (lesson ? 'predict' : 'watch'));
  function select(id) {
    if (!shared || shared.host.dataset.activity === id) return;
    shared.host.dataset.activity = id;
    shared.panel.open = true;
    draw(shared);
  }
  restore();
  window.squareChecklist = {select, open: openChecklist};
})();

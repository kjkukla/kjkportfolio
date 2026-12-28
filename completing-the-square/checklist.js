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
  const finish = byId('sq-finish');
  const result = byId('sq-finished');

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
    if (result && !result.hidden) showResult();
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
    if (finish) {
      result.hidden = true;
      finish.hidden = false;
    }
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

  // Prompt only at a forward transition. The checklist and the exit ticket
  // have separate state, so a checkmark never grants access to the answer key.
  const reminders = {
    predict: ['your prediction', 'Check that you’ve written down your prediction and one reason for it.'],
    watch: ['the video', 'Watch the example up to the pause at 4:00 before checking it off.'],
    guide: ['guided practice', 'Make sure you’ve worked through all six steps and checked your prediction.'],
    practice: ['interactive practice', 'Check that you’ve answered all six questions and read the feedback.'],
    graph: ['the graph', 'Check that you’ve compared the number of intersections at −4, −3, and −1.'],
    exit: ['the exit ticket', 'Check that you’ve answered all three questions on your own.'],
    final: ['the final minute', 'Compare your work with the solution in the final minute before checking it off.'],
    review: ['the guided review', 'Make sure you’ve tried a difficult step again and explained why it works.'],
    downloads: ['the downloads', 'Make sure you’ve saved the lesson notes and the exit ticket.']
  };
  const dialog = document.createElement('dialog');
  dialog.id = 'sq-prompt';
  dialog.setAttribute('aria-labelledby', 'sq-prompt-title');
  dialog.setAttribute('aria-describedby', 'sq-prompt-note');
  dialog.innerHTML = `
    <p id="sq-prompt-activity"></p>
    <h2 id="sq-prompt-title" tabindex="-1" autofocus></h2>
    <p id="sq-prompt-note"></p>
    <button id="sq-confirm" type="button"></button>
    <button id="sq-return" type="button"></button>
    <button id="sq-skip" type="button"></button>`;
  document.body.append(dialog);
  let pending = null;
  const stepIndex = id => items.findIndex(item => item[0] === id);
  function ask(from, to, proceed, onReturn) {
    const current = stepIndex(from);
    const finishing = to === 'finish';
    const next = finishing ? items.length : stepIndex(to);
    if (current < 0 || next <= current || saved.has(from)) return false;
    if (pending) return true;
    document.dispatchEvent(new Event('square:prompt'));
    pending = {from, proceed, onReturn};
    const [name, note] = reminders[from];
    byId('sq-prompt-activity').textContent = items[current][2];
    byId('sq-prompt-title').textContent = 'Have you completed Step ' + (current + 1) + '?';
    byId('sq-prompt-note').textContent = note;
    byId('sq-confirm').textContent = finishing
      ? 'Mark complete and finish' : 'Mark complete and continue to Step ' + (next + 1);
    byId('sq-return').textContent = 'Return to ' + name;
    byId('sq-skip').textContent = finishing
      ? 'Finish without marking complete' : 'Continue without marking complete';
    dialog.showModal();
    return true;
  }
  const viewFor = id => panels.find(view => view.host?.dataset.activity === id);
  function returnToActivity(id) {
    const target = lesson || viewFor(id)?.host.previousElementSibling;
    if (!target) return;
    if (!target.hasAttribute('tabindex')) target.tabIndex = -1;
    target.focus({preventScroll: true});
    target.scrollIntoView({block: 'start'});
  }
  function resolve(choice) {
    if (!pending) return;
    const {from, proceed, onReturn} = pending;
    pending = null;
    dialog.close();
    if (choice === 'return' || choice === 'cancel') {
      if (choice === 'return') onReturn?.();
      return;
    }
    if (choice === 'mark') {
      const view = viewFor(from);
      if (view) view.panel.open = true;
      update(from, true);
    }
    proceed();
  }
  byId('sq-confirm').onclick = () => resolve('mark');
  byId('sq-return').onclick = () => resolve('return');
  byId('sq-skip').onclick = () => resolve('skip');
  dialog.oncancel = event => { event.preventDefault(); resolve('cancel'); };
  window.addEventListener('pagehide', () => { pending = null; dialog.close(); });

  // Links in each copy of the checklist belong to the activity above it.
  // The opening list has no previous activity on a fresh visit.
  const destinations = new Map(items.map(([id, , , url]) => [new URL(url, location.href).hash, id]));
  destinations.set('#exit', 'exit');
  let active = destinations.get(location.hash);
  function visit(id) { active = id; }
  window.addEventListener('hashchange', () => {
    if (pending) resolve('cancel');
    if (destinations.has(location.hash)) visit(destinations.get(location.hash));
  });
  function origin(link) {
    const host = link.closest('.sq-local');
    if (host) return host.dataset.activity;
    if (lesson) return link.closest('#checklist') && !active ? null : shared.host.dataset.activity;
    if (link.closest('#video')) return shared.host.dataset.activity;
    if (link.closest('#exit')) return 'exit';
    if (link.closest('#guided-review')) return 'review';
    return active;
  }
  let resuming = null;
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (!link || link === resuming || event.defaultPrevented || event.button !== 0 ||
        event.ctrlKey || event.metaKey || event.shiftKey || event.altKey ||
        link.hasAttribute('download') || link.target === '_blank') return;
    const from = origin(link);
    const leaving = from === 'downloads' && link.closest('.return') && result?.hidden;
    const to = leaving ? 'finish' : destinations.get(link.hash);
    if (!to) return;
    const proceed = () => {
      visit(to);
      // Keep the original fragment, player and cross-page navigation behavior.
      resuming = link;
      try { link.click(); } finally { resuming = null; }
    };
    const onReturn = () => {
      if (link.closest('.sq-list, .study-links, #practice, #graph') || leaving) returnToActivity(from);
    };
    if (ask(from, to, proceed, onReturn)) {
      event.preventDefault();
      event.stopImmediatePropagation();
    } else visit(to);
  }, true);

  function showResult() {
    finish.hidden = true;
    result.hidden = false;
    result.textContent = saved.size === items.length
      ? 'Lesson complete. You’ve checked off all nine activities.'
      : saved.size + ' of 9 complete. You can revisit any unchecked activity below.';
  }
  if (finish) {
    finish.hidden = false;
    const finishLesson = () => {
      showResult();
      viewFor('downloads').panel.open = true;
      result.focus();
    };
    finish.onclick = () => {
      if (!ask('downloads', 'finish', finishLesson, () => returnToActivity('downloads'))) finishLesson();
    };
    byId('resources').addEventListener('click', () => visit('downloads'));
  }
  restore();
  window.squareChecklist = {select, open: openChecklist, ask, visit, get active() { return active; }};
})();

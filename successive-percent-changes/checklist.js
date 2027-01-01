// One set of checkmarks, shown at the start and directly under each activity.
(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const lesson = byId('lesson');
  const guide = lesson ? '../projects/successive-percent-changes/' : '';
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
  // Each record is an ordered prefix. There are no independent future flags
  // to check out of order, even when a second tab changes the record.
  const key = 'kjkportfolio.percentchanges.progress.v2';
  const legacy = 'kjkportfolio.percentchanges.checklist.v1';
  const ticketKey = 'kjkportfolio.percentchanges.ticket.v1';
  const indexOf = id => items.findIndex(item => item[0] === id);
  const reportURL = guide + '#completion-report';
  const finish = byId('sq-finish');
  const report = byId('completion-report');
  let count = 0;
  let completedOn = '';
  let storage;
  let ticketReady = false;
  try {
    storage = window.localStorage;
    storage.getItem(key);
  } catch {
    try { storage = window.sessionStorage; } catch { /* Explain the limitation in the checklist. */ }
  }
  function current() { return items[count]?.[0]; }
  function canOpen(id) {
    if (id === 'finish') return count === items.length;
    const i = indexOf(id);
    return i >= 0 && i <= count;
  }
  function canMark(id) {
    if (id !== current()) return false;
    if (id === 'exit') return ticketReady;
    if (id === 'practice' || id === 'graph') return !!lesson && shared.host.dataset.activity === id && lesson.dataset[id] === 'true';
    if (id === 'final') return !lesson && shared.host.dataset.activity === id;
    return !lesson;
  }
  function today() {
    const d = new Date();
    return [d.getFullYear(), String(d.getMonth()+1).padStart(2,'0'), String(d.getDate()).padStart(2,'0')].join('-');
  }
  function read() {
    try {
      const record = JSON.parse(storage.getItem(key) || 'null');
      if (record && Number.isInteger(record.count) && record.count >= 0 && record.count <= items.length) {
        count = record.count;
        completedOn = count === items.length ? record.completedOn || '' : '';
      } else {
        // Carry over consecutive checkmarks from the optional checklist.
        const old = JSON.parse(storage.getItem(legacy) || '[]');
        count = 0;
        while (count < items.length && Array.isArray(old) && old.includes(current())) count++;
        completedOn = '';
      }
    } catch { storageWarning(); }
    try { ticketReady = sessionStorage.getItem(ticketKey) === 'done'; } catch { /* Same-page use. */ }
    if (count < indexOf('exit') && ticketReady) {
      ticketReady = false;
      try { sessionStorage.removeItem(ticketKey); } catch { /* Another tab reset the lesson. */ }
    }
  }
  function save() {
    try {
      storage.setItem(key, JSON.stringify({count, completedOn}));
    } catch { storageWarning(); }
    redraw();
    message.textContent = byId('sq-total').textContent;
  }
  function mark(id) {
    if (!canMark(id)) return false;
    count++;
    if (count === items.length) completedOn = today();
    save();
    return true;
  }
  function storageWarning() {
    byId('sq-save').textContent = 'Enable browser storage to save your progress between lesson pages.';
  }
  const overview = byId('checklist') || document.createElement('details');
  if (lesson) {
    overview.id = 'checklist';
    overview.hidden = true;
    lesson.before(overview);
  }
  const panels = [];
  function makeChecklist(host, prefix) {
    const local = !!host;
    const panel = local ? document.createElement('details') : overview;
    if (local) {
      host.innerHTML = `
        <div class="sq-step">
          <div><span class="sq-step-number"></span><strong class="sq-step-title"></strong></div>
          <button type="button" class="sq-mark">Mark as complete</button>
          <a class="sq-continue" hidden></a>
        </div>
        <p class="sq-ticket-note" hidden>To check off Step 6, select <strong>See results</strong> or confirm that you finished on paper or in the PDF.</p>`;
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
        <a id="sq-report-link" href="${reportURL}" hidden>View completion report</a>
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
    // A disabled checkbox normally swallows taps. Its label offers the same
    // explanation or navigation as the activity title beside it.
    panel.addEventListener('click', e => {
      const label = e.target.closest('label');
      if (!label || !label.querySelector('input:disabled')) return;
      e.preventDefault();
      label.nextElementSibling.click();
    });
    panel.addEventListener('change', e => {
      if (!host || e.target.value !== host.dataset.activity || !e.target.checked) return draw(view);
      completeHere(view);
    });
    panel.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        panel.open = false;
        view.summary.focus();
      }
    });
    view.mark?.addEventListener('click', () => completeHere(view));
    return view;
  }
  function completeHere(view) {
    const id = view.host.dataset.activity;
    view.panel.open = true;
    if (!mark(id)) {
      draw(view);
      return;
    }
    if (id === 'downloads') showReport();
    else (view.next.hidden ? view.summary : view.next).focus({preventScroll:true});
  }

  makeChecklist(null, '');
  document.querySelectorAll('.sq-local').forEach(host => makeChecklist(host, host.dataset.activity + '-'));
  const reset = byId('sq-reset');
  const message = document.createElement('span');
  message.className = 'sq-announcement';
  message.setAttribute('role', 'status');
  document.body.append(message);

  const shared = panels.find(view => view.host?.dataset.activity === (lesson ? 'predict' : 'watch'));
  const viewFor = id => panels.find(view => view.host?.dataset.activity === id);
  function draw(view) {
    const {host, panel, total, meter, rows, mark: button, next} = view;
    const id = host?.dataset.activity;
    const i = indexOf(id);
    const here = i === count;
    const allowed = here && canMark(id);
    total.textContent = count + ' of ' + items.length + ' complete';
    meter.value = count;
    rows.forEach(({box,link,flag}, n) => {
      const locked = n > count;
      const prompt = locked && n === count + 1 && here && allowed;
      box.checked = n < count;
      box.disabled = !(allowed && n === i);
      if (n === count) link.setAttribute('aria-current','step');
      else link.removeAttribute('aria-current');
      flag.textContent = n === count ? (here ? 'Here' : 'Next') : '';
      const row = link.parentElement;
      row.classList.toggle('sq-locked',locked);
      link.lastElementChild.textContent = locked ? '' : '→';
      if (locked) {
        link.removeAttribute('href');
        link.setAttribute('aria-label', 'Step ' + (n+1) + ', ' + items[n][2] +
          (prompt ? '. Mark Step ' + (count+1) + ' complete to continue.' : '. Locked. Complete Step ' + (count+1) + ' first.'));
        link.setAttribute('role','button');
        link.tabIndex = 0;
        link.dataset.advance = items[n][0];
      } else {
        link.setAttribute('href',items[n][3]);
        for (const attribute of ['aria-disabled','aria-label','role','tabindex','data-advance']) link.removeAttribute(attribute);
      }
    });
    if (!host) return;
    const done = i < count;
    const step = 'Step ' + (i + 1);
    const title = items[i][1];
    host.querySelector('.sq-step-number').textContent = done ? '✓ ' + step + ' complete' : step + ' of ' + items.length;
    host.querySelector('.sq-step-title').textContent = title;
    panel.setAttribute('aria-label','Lesson checklist after ' + title.toLowerCase());
    button.setAttribute('aria-label','Mark as complete, ' + step + ', ' + title);
    button.hidden = !allowed;
    const note = host.querySelector('.sq-ticket-note');
    note.hidden = !(id === 'exit' && here && !allowed);
    if (!note.hidden) note.textContent = 'To check off Step 6, select See results or confirm that you finished on paper or in the PDF.';
    next.hidden = true;
    if (done && count < items.length) {
      next.href = items[count][3];
      next.textContent = 'Continue to Step ' + (count + 1) + ' →';
      next.setAttribute('aria-label','Continue to Step ' + (count + 1) + ', ' + items[count][1]);
      next.hidden = false;
    } else if (done && count === items.length) {
      next.href = reportURL;
      next.textContent = 'View report →';
      next.setAttribute('aria-label','View completion report');
      next.hidden = false;
    } else if (here && !allowed && (id === 'practice' || id === 'graph')) {
      if (lesson) {
        const hint = host.querySelector('.sq-ticket-note');
        hint.hidden = false;
        hint.textContent = id === 'practice' ? 'Finish the six practice questions to mark Step 4 complete.' : 'Test all four pairs of percent changes to mark Step 5 complete.';
        return;
      }
      next.href = items[i][3];
      next.textContent = id === 'practice' ? 'Open practice →' : 'Open graph →';
      next.setAttribute('aria-label',items[i][2]);
      next.hidden = false;
    }
  }
  function redraw() {
    panels.forEach(draw);
    reset.disabled = reset.hidden = count === 0;
    const done = count === items.length;
    byId('sq-report-link').hidden = !done;
    const help = byId('sq-help');
    if (!count) help.textContent = 'Select Step 1 to make your prediction. Mark it complete to unlock Step 2.';
    else if (done) help.textContent = 'Lesson complete. You can revisit any activity below.';
    else help.textContent = 'Select Step ' + (count+1) + ' to continue. You can review any checked step.';
    if (finish) {
      finish.hidden = done;
      if (!done) report.hidden = true;
      if (!done) {
        byId('sq-name').value = '';
        byId('sq-report-status').textContent = '';
      }
    }
    document.dispatchEvent(new Event('square:progress'));
  }
  function select(id) {
    if (!shared || !canOpen(id) || shared.host.dataset.activity === id) return;
    shared.host.dataset.activity = id;
    shared.panel.open = true;
    draw(shared);
    if (!lesson && !shared.host.hidden) byId('sq-position').textContent = 'Step ' + (indexOf(id)+1) + ' of 9 · ' + items[indexOf(id)][1];
  }
  function confirmTicket(ready) {
    ticketReady = ready && canOpen('exit');
    const view = viewFor('exit');
    if (view) draw(view);
  }
  function openChecklist(fromStart = false) {
    const hash = fromStart ? '#start' : '#checklist';
    if (lesson) location.href = guide + hash;
    else if (location.hash === hash) checkAddress();
    else location.hash = hash;
  }
  function showReport() {
    if (!report || count !== items.length) return;
    if (location.hash === '#completion-report') checkAddress();
    else location.hash = '#completion-report';
  }
  function goCurrent() {
    if (current()) location.href = items[count][3];
    else location.href = reportURL;
  }
  function returnToActivity(id) {
    if (lesson && shared.host.dataset.activity !== id) return goCurrent();
    const target = lesson || viewFor(id)?.host.previousElementSibling;
    if (!target || target.hidden) return goCurrent();
    target.tabIndex = -1;
    target.focus({preventScroll:true});
    target.scrollIntoView({block:'start'});
  }
  const reminders = {
    predict: ['your prediction', 'Check that you’ve written down your prediction and one reason for it.'],
    watch: ['the video', 'Watch the example up to the pause at 4:00 before checking it off.'],
    guide: ['guided practice', 'Make sure you’ve worked through all six steps and checked your prediction.'],
    practice: ['interactive practice', 'Check that you’ve answered all six questions and read the feedback.'],
    graph: ['the graph', 'Check that you’ve tested all four pairs of percent changes.'],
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
    `;
  document.body.append(dialog);
  let pending;
  function ask(from, to, proceed, onReturn) {
    if (canOpen(to)) return false;
    if (pending) return true;
    document.dispatchEvent(new Event('square:prompt'));
    const id = current();
    const adjacent = (to === 'finish' ? items.length : indexOf(to)) === count + 1;
    const confirm = adjacent && from === id && canMark(id);
    const [name, note] = reminders[id];
    const step = 'Step ' + (count + 1);
    const finishing = to === 'finish';
    pending = {id, proceed, onReturn, confirm};
    byId('sq-prompt-activity').textContent = items[count][2];
    byId('sq-prompt-title').textContent = confirm ? 'Have you completed ' + step + '?' : 'Complete ' + step + ' first';
    byId('sq-prompt-note').textContent = confirm ? note :
      id === 'exit' && !ticketReady ? 'Answer all three questions online, on paper, or in the PDF. Select See results or confirm your paper or PDF work, then mark Step 6 complete.' :
      lesson && from === id && !canMark(id) && id === 'practice' ? 'Answer all six practice questions correctly, then mark Step 4 complete.' :
      lesson && from === id && !canMark(id) && id === 'graph' ? 'Test all four pairs of percent changes, then mark Step 5 complete.' :
      'Complete the highlighted activity and mark it complete to unlock the next step.';
    const button = byId('sq-confirm');
    button.hidden = !confirm;
    button.textContent = finishing ? 'Mark complete and finish' : 'Mark complete and continue to Step ' + (count + 2);
    byId('sq-return').textContent = from === id ? 'Return to ' + name : 'Go to ' + step;
    dialog.showModal();
    return true;
  }
  function close() {
    pending = null;
    if (dialog.open) dialog.close();
  }
  byId('sq-confirm').onclick = () => {
    if (!pending?.confirm) return;
    const {id, proceed} = pending;
    close();
    if (!mark(id)) return openChecklist();
    const view = viewFor(id);
    if (view) view.panel.open = true;
    proceed();
  };
  byId('sq-return').onclick = () => {
    const action = pending?.onReturn;
    close();
    action?.();
  };
  dialog.oncancel = event => { event.preventDefault(); close(); };
  window.addEventListener('pagehide', close);

  // Links, the interactive player and direct addresses share the same boundary.
  const destinations = new Map(items.map(([id, , , url]) => [new URL(url, location.href).hash, id]));
  destinations.set('#exit', 'exit');
  destinations.set('#completion-report','finish');
  for (const hash of ['#guide-equal','#guide-variables','#guide-solve']) destinations.set(hash,'guide');
  for (const hash of ['#square-pending','#square-solution']) destinations.set(hash,'exit');
  let active;
  function visit(id) { active = id; }

  // The cover and case study are outside the nine-step student sequence.
  // The Start link from either gallery opens the same first screen as the cover.
  const intro = ['#start', '#objective', '#success-criteria'];
  const startKey = 'kjkportfolio.percentchanges.started';
  let started = false;
  try { started = sessionStorage.getItem(startKey) === 'yes'; } catch {}
  function begin() {
    started = true;
    try { sessionStorage.setItem(startKey,'yes'); } catch {}
  }
  const cover = document.querySelector('.project-lead');
  const bar = byId('sq-bar');
  if (!lesson) {
    // A Start click on either gallery already counts. A pasted activity link
    // in a fresh browser should show the cover first.
    const source = document.referrer && new URL(document.referrer);
    const galleries = ['../','../../'].map(path => new URL(path, location.href).pathname);
    if (location.hash === '#start' && source.origin === location.origin && galleries.includes(source.pathname)) begin();
    document.querySelectorAll('a[href$="#start"]').forEach(link => link.addEventListener('click',begin));
  }
  function showScreen(hash, id) {
    const page = intro.indexOf(hash);
    const study = ['#case-study','#design-rationale','#look-for'].includes(hash);
    const list = hash === '#checklist';
    const home = !id && !study && !list && page < 0;
    const onIntro = page >= 0;
    const position = byId('sq-position');
    const nav = byId('sq-overview-link');
    const sections = document.querySelectorAll('.sq-opening > section');
    cover.hidden = !home;
    bar.hidden = home;
    byId('start').hidden = !(onIntro || list);
    byId('case-study').hidden = !study;
    report.hidden = id !== 'finish';
    document.querySelector('.sq-opening').hidden = !onIntro;
    sections.forEach((section, n) => section.hidden = n !== page);
    byId('sq-intro-nav').hidden = !onIntro;
    overview.hidden = !list;
    nav.hidden = study || (onIntro && !count);
    nav.href = list ? '#start' : '#checklist';
    nav.textContent = list ? 'Instructions' : onIntro ? 'Resume checklist' : 'Lesson checklist';
    // Steps 2 and 7 use the same video player.
    const video = id === 'watch' || id === 'final';
    if (video) select(id);
    const view = video ? shared : id ? viewFor(id) : null;
    for (const item of panels) {
      if (!item.host) continue;
      item.host.hidden = item !== view;
      item.host.previousElementSibling.hidden = item !== view;
      if (item === view) item.panel.open = true;
    }
    if (!video) document.dispatchEvent(new Event('square:overview'));
    if (home) {
      if (!hash) window.scrollTo(0,0);
      return;
    }
    if (study) {
      position.textContent = 'Instructional design · Case study';
    } else if (onIntro) {
      position.textContent = 'Before you begin · ' + (page+1) + ' of 3';
      const back = byId('sq-intro-back');
      const next = byId('sq-intro-next');
      back.href = intro[page-1] || location.pathname;
      back.textContent = page === 0 ? '← Lesson cover' : '← Back';
      next.href = intro[page+1] || '#checklist';
      next.textContent = ['Learning objective →','Success criteria →','Open checklist →'][page];
    } else if (list) {
      position.textContent = 'Lesson checklist';
      overview.open = true;
    } else if (id === 'finish') {
      position.textContent = 'Lesson complete';
    } else {
      position.textContent = 'Step ' + (indexOf(id)+1) + ' of 9 · ' + items[indexOf(id)][1];
    }
    const anchor = byId(hash.slice(1));
    const target = (hash.startsWith('#guide-') || hash === '#look-for' || hash.startsWith('#square-')) &&
      anchor && !anchor.hidden ? anchor : bar;
    target.tabIndex = -1;
    target.focus({preventScroll:true});
    if (target === bar) window.scrollTo(0,0);
    else target.scrollIntoView({block:'start'});
  }
  function checkAddress() {
    close();
    let hash = location.hash;
    let id = destinations.get(hash);
    if (lesson) {
      if (!canOpen('practice') || (id && !canOpen(id)) || hash === '#checklist') {
        location.replace(guide + (count ? '#checklist' : ''));
      }
      return;
    }
    if (hash === '#start' && count) begin();
    if (!count && !started && (id || hash === '#checklist' || intro.includes(hash))) {
      history.replaceState(null,'',location.pathname);
      hash = '';
      id = null;
    }
    const blocked = id && !canOpen(id) ? id : null;
    if (blocked) {
      history.replaceState(null,'','#checklist');
      hash = '#checklist';
      id = null;
    }
    visit(id);
    showScreen(hash,id);
    if (blocked) ask(null,blocked,null,goCurrent);
  }
  window.addEventListener('hashchange',checkAddress);
  // On a new page, the browser's initial anchor scroll can hide the step title.
  if (!lesson && location.hash && !location.hash.startsWith('#guide-') && location.hash !== '#look-for') {
    window.addEventListener('load', () => requestAnimationFrame(() => {
      if (!bar.hidden && document.activeElement === bar) window.scrollTo(0,0);
    }), {once:true});
  }
  dialog.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  document.addEventListener('keydown',event => {
    const action = event.target.closest('[data-advance]');
    if (action && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      action.click();
    }
  });
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href], a[data-advance]');
    if (!link || event.defaultPrevented || event.button !== 0 || link.hasAttribute('download')) return;
    if (['#top','#main','#lesson','#contact'].includes(link.hash) && link.pathname === location.pathname &&
        !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
      const target = byId(link.hash.slice(1));
      if (target) {
        event.preventDefault();
        target.tabIndex = -1;
        target.focus({preventScroll:true});
        target.scrollIntoView({block:'start'});
      }
      return;
    }
    const leaving = !lesson && active === 'downloads' && current() === 'downloads' && link.closest('.return');
    const to = leaving ? 'finish' : link.dataset.advance || destinations.get(link.hash);
    if (!to) return;
    if (canOpen(to)) {
      if (!lesson && link.pathname === location.pathname && link.hash === location.hash && !event.metaKey && !event.ctrlKey) {
        event.preventDefault();
        checkAddress();
      }
      return;
    }
    event.preventDefault();
    event.stopImmediatePropagation();
    const local = link.closest('.sq-local') || link.closest('figure, section')?.nextElementSibling;
    const from = local?.dataset.activity || (lesson ? shared.host.dataset.activity : leaving ? 'downloads' : active);
    const id = current();
    const proceed = () => {
      if (leaving) return showReport();
      if (link.hasAttribute('href')) link.click();
      else location.href = items[indexOf(to)][3];
    };
    ask(from, to, proceed, () => returnToActivity(id));
  }, true);
  if (finish) {
    finish.onclick = () => {
      if (!ask('downloads','finish',showReport,() => returnToActivity('downloads'))) showReport();
    };
  }
  function refresh() {
    close();
    read();
    if (!canOpen(shared.host.dataset.activity)) shared.host.dataset.activity = lesson ? 'practice' : 'watch';
    redraw();
    checkAddress();
  }
  reset.addEventListener('click', () => {
    if (!window.confirm('Reset this lesson? This clears your checkmarks and completion date in this browser.')) return;
    close();
    begin();
    count = 0;
    completedOn = '';
    ticketReady = false;
    try { sessionStorage.removeItem(ticketKey); } catch { /* Storage unavailable. */ }
    shared.host.dataset.activity = lesson ? 'practice' : 'watch';
    save();
    document.dispatchEvent(new Event('square:reset'));
    if (lesson) location.replace(guide + '#start');
    else {
      history.replaceState(null,'','#start');
      visit(null);
      openChecklist(true);
    }
  });
  window.addEventListener('storage', event => {
    if (!event.key || event.key === key) refresh();
  });
  window.addEventListener('pageshow', e => { if (e.persisted) refresh(); });
  window.squareChecklist = {
    ask, canOpen, select, visit, confirmTicket, open: openChecklist,
    update() { draw(shared); },
    get active() { return active; },
    get ticketComplete() { return count > indexOf('exit') || ticketReady; },
    get report() {
      if (count !== items.length) return null;
      return { date:completedOn, activities:items.map(item => item[2]) };
    },
    // Older checklists did not store a completion date.
    confirmDate() {
      if (count === items.length && !completedOn) { completedOn = today(); save(); }
    }
  };
  refresh();
})();

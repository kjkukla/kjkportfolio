// Student checklist and the two parts of the worked example.
(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const tasks = [...byId('square-tasks').querySelectorAll('input')];
  const key = 'kjkportfolio.square.checklist.v1';
  const meter = byId('square-progress');
  const count = byId('square-count');
  const reset = byId('square-reset');
  const hint = byId('square-save');
  function update() {
    const done = tasks.filter(task => task.checked).map(task => task.value);
    meter.max = tasks.length;
    meter.value = done.length;
    meter.hidden = false;
    count.textContent = done.length + ' of ' + tasks.length + ' complete';
    reset.hidden = !done.length;
    try {
      if (done.length) localStorage.setItem(key, JSON.stringify(done));
      else localStorage.removeItem(key);
      hint.textContent = 'Checkmarks are saved in this browser.';
    } catch {
      hint.textContent = 'Checkmarks last until you leave this page.';
    }
  }
  function restore() {
    try {
      const saved = JSON.parse(localStorage.getItem(key) || '[]');
      if (Array.isArray(saved)) tasks.forEach(task => task.checked = saved.includes(task.value));
    } catch { /* The checklist also works without browser storage. */ }
    update();
  }
  byId('square-tasks').addEventListener('change', update);
  reset.addEventListener('click', () => {
    tasks.forEach(task => task.checked = false);
    update();
    setComplete(false);
    tasks[0].focus();
  });
  restore();
  window.addEventListener('pageshow', e => { if (e.persisted) restore(); });

  // Only completion travels between the lesson and its case study in this tab.
  // The checklist marks do not reveal the exit ticket answers.
  const ticketKey = 'kjkportfolio.square.ticket.v1';
  const film = byId('review-video');
  const plan = byId('start');
  const stop = byId('square-stop');
  const solution = byId('square-solution');
  const paper = byId('square-paper');
  const boundary = 240;
  let complete = false;
  let reviewing = false;
  let startingReview = false;
  const pauseMessage = stop.innerHTML;
  byId('square-timing').textContent = 'The video pauses at 4:00 for guided practice. Watch the final minute after the exit ticket.';

  function showReview(value) {
    complete = value;
    byId('square-reminder').hidden = true;
    solution.hidden = !value;
    byId('square-key-pdf').hidden = !value;
    byId('square-pending').hidden = value;
    byId('square-questions-pdf').hidden = value;
    if (!value) {
      reviewing = false;
      if (film.currentTime >= boundary) {
        film.pause();
        film.currentTime = 0;
        stop.hidden = true;
      }
    }
  }
  function setComplete(value) {
    showReview(value);
    try {
      if (value) sessionStorage.setItem(ticketKey, 'done');
      else sessionStorage.removeItem(ticketKey);
    } catch { /* Confirmation also works without browser storage. */ }
  }
  function restoreCompletion() {
    try { showReview(sessionStorage.getItem(ticketKey) === 'done'); }
    catch { showReview(complete); }
  }
  paper.hidden = false;
  paper.addEventListener('click', () => {
    setComplete(true);
    solution.focus();
  });
  restoreCompletion();
  window.addEventListener('pageshow', event => {
    if (event.persisted) restoreCompletion();
  });

  function checkTime() {
    if (startingReview) return;
    if (film.currentTime < boundary) {
      if (film.currentTime < boundary - 0.5) {
        stop.hidden = true;
        reviewing = false;
      }
      return;
    }
    if (reviewing && complete) return;
    film.pause();
    if (film.currentTime > boundary + 0.05) film.currentTime = boundary;
    const message = complete
      ? 'Paused at 4:00. <a href="#square-solution">Review your answer and watch the last minute</a>.'
      : pauseMessage;
    if (stop.innerHTML !== message) stop.innerHTML = message;
    stop.hidden = false;
  }
  ['timeupdate', 'seeking', 'play'].forEach(name => film.addEventListener(name, checkTime));

  function playReview() {
    if (!complete) {
      film.pause();
      // Keep the browser's initial fragment scroll on the reminder, even from the PDF.
      history.replaceState(history.state, '', '#exit');
      byId('square-reminder').hidden = false;
      byId('exit').focus({preventScroll: true});
      byId('exit').scrollIntoView({block: 'start'});
      return;
    }
    stop.hidden = true;
    reviewing = true;
    startingReview = true;
    function positionFilm() {
      if (reviewing && complete) film.currentTime = boundary;
      else if (film.currentTime >= boundary - 0.1) film.currentTime = 0;
      startingReview = false;
    }
    if (film.readyState) positionFilm();
    else film.addEventListener('loadedmetadata', positionFilm, {once: true});
    film.focus({preventScroll: true});
    byId('video').scrollIntoView({block: 'start'});
    film.play().catch(() => {
      stop.textContent = 'Select Play to watch the final minute.';
      stop.hidden = false;
    });
  }
  function followLink() {
    if (location.hash === '#review-video') {
      playReview();
    } else if (['#start', '#prediction', '#checklist'].includes(location.hash)) {
      film.pause();
      plan.open = true;
      const target = byId(location.hash.slice(1));
      const focus = target === plan ? plan.querySelector('summary') : target;
      focus.focus({preventScroll: true});
      target.scrollIntoView({block: 'start'});
    } else if (location.hash === '#video') {
      // The checklist points directly to the player. Students start it themselves.
      film.pause();
      if (film.currentTime >= boundary) film.currentTime = 0;
      film.focus({preventScroll: true});
      byId('video').scrollIntoView({block: 'start'});
    } else if (location.hash) {
      film.pause();
    }
  }
  // Handle repeated links too, including a return to a collapsed checklist.
  document.querySelectorAll('a[href$="#video"], a[href="#review-video"], a[href$="#start"], a[href="#prediction"], a[href="#checklist"]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (location.hash !== link.hash) history.pushState(null, '', link.hash);
      followLink();
    });
  });
  plan.querySelector('summary').addEventListener('click', () => { if (!plan.open) film.pause(); });
  film.addEventListener('ended', () => {
    if (!reviewing || !complete) return;
    reviewing = false;
    stop.innerHTML = 'Next, <a href="#guided-review">review the guided practice</a>. Then <a href="#resources">download the lesson notes and exit ticket</a>.';
    stop.hidden = false;
  });
  window.addEventListener('hashchange', followLink);
  followLink();
})();

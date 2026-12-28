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
    tasks[0].focus();
  });
  restore();
  window.addEventListener('pageshow', e => { if (e.persisted) restore(); });

  const film = byId('video').querySelector('video');
  const stop = byId('square-stop');
  const review = byId('square-review');
  const boundary = 240;
  const pauseMessage = stop.innerHTML;
  let reviewing = false;
  let startingReview = false;
  byId('square-timing').textContent = 'The video pauses at 4:00. Try the six steps below. Return for the last minute after the exit ticket.';
  function checkTime() {
    if (startingReview) return;
    if (film.currentTime < boundary) {
      if (film.currentTime < boundary - 0.5) {
        stop.hidden = true;
        reviewing = false;
      }
      return;
    }
    if (reviewing || film.ended) return;
    film.pause();
    if (stop.innerHTML !== pauseMessage) stop.innerHTML = pauseMessage;
    if (film.currentTime > boundary + 0.05) film.currentTime = boundary;
    stop.hidden = false;
  }
  // Catch both normal playback and jumps made with native media controls.
  ['timeupdate', 'seeking', 'play'].forEach(name => film.addEventListener(name, checkTime));
  function playReview() {
    reviewing = true;
    stop.hidden = true;
    function startAtReview() {
      film.currentTime = boundary;
      startingReview = false;
    }
    startingReview = true;
    if (film.readyState) startAtReview();
    else film.addEventListener('loadedmetadata', startAtReview, {once: true});
    film.focus({preventScroll: true});
    byId('video').scrollIntoView({block: 'start'});
    film.play().catch(() => {
      if (!reviewing) return;
      film.preload = 'metadata';
      stop.textContent = 'Select Play to watch the final minute.';
      stop.hidden = false;
    });
  }
  review.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    playReview();
  });
  film.addEventListener('ended', () => {
    reviewing = false;
    stop.innerHTML = 'Reviewed the solution? <a href="#resources">Download the notes</a> or <a href="#start">finish your checklist</a>.';
    stop.hidden = false;
  });
  // A direct link from the completed exit ticket may need a user gesture to play.
  if (location.hash === '#review-video') playReview();
  else if (location.hash === '#video') film.play().catch(() => {});
})();

// Student checklist and the two parts of the worked example.
(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  // Only completion travels between the lesson and its case study in this tab.
  // The checklist marks do not reveal the exit ticket answers.
  const ticketKey = 'kjkportfolio.square.ticket.v1';
  const film = byId('review-video');
  document.addEventListener('square:overview', () => film.pause());
  document.addEventListener('square:prompt', () => film.pause());
  const timing = byId('square-timing');
  const opening = 'The video pauses at 4:00 for guided practice. Watch the final minute after the exit ticket.';
  function videoActivity(name) {
    const cue = name === 'final' ? 'Compare your exit ticket with the solution in the final minute.' : opening;
    if (timing.textContent !== cue) timing.textContent = cue;
    window.squareChecklist?.select(name);
  }
  const stop = byId('square-stop');
  const solution = byId('square-solution');
  const paper = byId('square-paper');
  const boundary = 240;
  let complete = false;
  let reviewing = false;
  let startingReview = false;
  const pauseMessage = stop.innerHTML;
  timing.textContent = opening;

  function showReview(value) {
    complete = value;
    byId('square-reminder').hidden = true;
    solution.hidden = !value;
    byId('square-key-pdf').hidden = !value;
    byId('square-pending').hidden = value;
    byId('square-questions-pdf').hidden = value;
    if (!value) {
      reviewing = false;
      videoActivity('watch');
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
  document.addEventListener('square:reset', () => setComplete(false));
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
      stop.hidden = true;
      if (film.currentTime < boundary - 0.5) {
        reviewing = false;
        videoActivity('watch');
      }
      return;
    }
    if (reviewing && complete) return;
    film.pause();
    if (film.currentTime > boundary + 0.05) film.currentTime = boundary;
    const message = complete
      ? pauseMessage + '<a class="text-link" href="#square-solution">Review your answer and watch the final minute</a>'
      : pauseMessage;
    if (stop.innerHTML !== message) stop.innerHTML = message;
    stop.hidden = false;
  }
  // A student can scroll straight from the prediction to the native player.
  film.addEventListener('play', () => {
    if (reviewing || startingReview) return;
    const list = window.squareChecklist;
    if (list?.active === 'predict' && list.ask('predict', 'watch', () => {
      list.visit('watch');
      film.play().catch(() => { /* Native controls remain available. */ });
    }, () => byId('prediction').focus())) return;
    list?.visit('watch');
  });
  ['timeupdate', 'seeking', 'play'].forEach(name => film.addEventListener(name, checkTime));

  function playReview() {
    if (!complete) {
      film.pause();
      // Keep the browser's initial fragment scroll on the reminder, even from the PDF.
      history.replaceState(history.state, '', '#exit');
      window.squareChecklist?.visit('exit');
      byId('square-reminder').hidden = false;
      byId('exit').focus({preventScroll: true});
      byId('exit').scrollIntoView({block: 'start'});
      return;
    }
    stop.hidden = true;
    reviewing = true;
    window.squareChecklist?.visit('final');
    videoActivity('final');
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
    } else if (location.hash === '#start' || location.hash === '#checklist') {
      film.pause();
      const fromStart = location.hash === '#start';
      if (fromStart) window.squareChecklist?.visit(null);
      if (window.squareChecklist) window.squareChecklist.open(fromStart);
      else {
        byId('checklist').open = true;
        byId(fromStart ? 'start' : 'checklist').scrollIntoView({block: 'start'});
      }
    } else if (location.hash === '#prediction') {
      film.pause();
      byId('prediction').focus({preventScroll: true});
      byId('prediction').scrollIntoView({block: 'start'});
    } else if (location.hash === '#video') {
      // The checklist points directly to the player. Students start it themselves.
      film.pause();
      reviewing = false;
      videoActivity('watch');
      if (film.currentTime >= boundary) film.currentTime = 0;
      film.focus({preventScroll: true});
      byId('video').scrollIntoView({block: 'start'});
    } else if (location.hash) {
      film.pause();
    }
  }
  // The local Continue links change as students check off each activity.
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href$="#video"], a[href="#review-video"], a[href$="#start"], a[href="#prediction"], a[href="#checklist"]');
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (location.hash !== link.hash) history.pushState(null, '', link.hash);
    followLink();
  });
  film.addEventListener('ended', () => {
    if (!reviewing || !complete) return;
    reviewing = false;
    stop.innerHTML = 'Check off Step 7 below, then <a href="#guided-review">review the guided practice</a>.';
    stop.hidden = false;
  });
  window.addEventListener('hashchange', followLink);
  followLink();
})();

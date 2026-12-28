// The timestamp in each link uses the same clock as its MP4. Without
// JavaScript, the link still opens that file at its media fragment.
(() => {
  'use strict';
  const player = document.querySelector('#video video');
  const menu = document.getElementById('video-chapters');
  const sections = Array.from(menu.querySelectorAll('ol[data-source]'), list => ({
    source: new URL(list.dataset.source, document.baseURI).href,
    label: list.getAttribute('aria-label'),
    group: list.closest('.chapter-section'),
    cues: Array.from(list.querySelectorAll('a'), link => ({
      link, time: Number(link.hash.slice(3))
    }))
  }));
  let current = 0;
  let highlighted;
  let pendingTime = null;
  const firstLabel = player.getAttribute('aria-label');

  function highlight() {
    const time = pendingTime ?? player.currentTime;
    let active;
    for (const cue of sections[current].cues) {
      if (cue.time > time) break;
      active = cue.link;
    }
    if (highlighted === active) return;
    highlighted?.removeAttribute('aria-current');
    active?.setAttribute('aria-current', 'time');
    highlighted = active;
  }

  function seek(time) {
    pendingTime = player.readyState ? null : time;
    if (pendingTime === null) player.currentTime = time;
    highlight();
  }

  player.addEventListener('loadedmetadata', () => {
    if (pendingTime !== null) seek(pendingTime);
  });
  player.addEventListener('timeupdate', highlight);
  player.addEventListener('seeking', highlight);

  function playSection(index, time, fromMenu) {
    const part = sections[index];
    if (index !== current) {
      current = index;
      player.removeAttribute('poster');
      player.setAttribute('aria-label', index === 0 ? firstLabel : part.label);
      player.querySelector('a').href = part.source;
      player.src = part.source;
      player.load();
      sections.forEach(section => { section.group.open = section === part; });
    }
    seek(time);
    if (fromMenu) {
      menu.open = false;
      player.focus({preventScroll: true});
      player.scrollIntoView({block: 'center'});
    }
    // Keep native controls available when a browser requires another tap.
    player.play().catch(() => {});
  }

  const start = new URLSearchParams(location.search).get('start');
  sections.forEach((section, index) => {
    section.cues.forEach(({link, time}) => {
      link.addEventListener('click', event => {
        if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        playSection(index, time, true);
      });
      // Preserve the link from the short dynamics review to the free responses.
      if (index === 0 && start && start === link.dataset.start) seek(time);
    });
  });
  player.addEventListener('ended', () => {
    if (current + 1 < sections.length) playSection(current + 1, 0, false);
  });
  highlight();
})();

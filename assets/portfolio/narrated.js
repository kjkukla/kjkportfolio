(() => {
  const clip = document.querySelector('video.voice-player');
  if (!clip) return;
  const play = () => clip.play().catch(() => clip.focus());
  const jump = document.querySelector('.voice-jump a[href="#narrated"]');
  jump?.addEventListener('click', play);
  const button = document.querySelector('[data-play-voice]');
  if (button) {
    const original = button.textContent;
    button.addEventListener('click', event => {
      event.preventDefault();
      if (clip.paused) {
        clip.scrollIntoView({block: 'nearest'});
        play();
      } else clip.pause();
    });
    for (const name of ['play', 'pause', 'ended']) clip.addEventListener(name, () => {
      button.textContent = clip.ended ? 'Replay clip' : clip.paused ? original : 'Pause clip';
      button.toggleAttribute('data-playing', !clip.paused);
    });
  }
  const lesson = document.querySelector('#video video');
  lesson?.addEventListener('play', () => clip.pause());
  clip.addEventListener('play', () => lesson?.pause());
  const lines = [...document.querySelectorAll('.voice-lines [data-seconds]')];
  if (!lines.length) return;
  let active;
  function highlight() {
    const next = lines.filter(line => Number(line.dataset.seconds) <= clip.currentTime).pop();
    if (active === next) return;
    active?.removeAttribute('aria-current');
    next?.setAttribute('aria-current','time');
    active = next;
  }
  clip.addEventListener('timeupdate', highlight);
  for (const line of lines) line.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    clip.currentTime = Number(line.dataset.seconds);
    clip.scrollIntoView({block: 'nearest'});
    play();
  });
})();

(() => {
  const track = document.querySelector('#soundtrack');
  const buttons = document.querySelectorAll('.sound');
  let enabled = true;
  let waiting = false;
  let fade;

  function update(failed = false) {
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(enabled));
      button.setAttribute('aria-label', enabled ? 'Pause music' : 'Play A Little Dream of Me');
      button.querySelector('span').textContent = failed ? 'Retry sound' : waiting ? 'Play music' : enabled ? 'Sound on' : 'Sound off';
    }
  }

  async function sync() {
    cancelAnimationFrame(fade);
    update();
    if (!enabled || document.hidden) {
      track.pause();
      return;
    }
    try {
      // Native playback also works when the exhibition opens from file://.
      track.volume = .02;
      await track.play();
      const start = performance.now();
      function fadeIn(now) {
        if (track.paused) return;
        const progress = Math.min(1, Math.max(0, (now - start) / 1800));
        track.volume = .02 + .7 * progress;
        if (progress < 1) fade = requestAnimationFrame(fadeIn);
      }
      fade = requestAnimationFrame(fadeIn);
    } catch (error) {
      if (error.name === 'AbortError' || document.hidden) return;
      enabled = false;
      track.pause();
      waiting = error.name === 'NotAllowedError';
      update(!waiting);
    }
  }

  buttons.forEach(button => {
    button.onclick = () => {
      waiting = false;
      enabled = !enabled;
      sync();
    };
  });
  function unlock(event) {
    if (!waiting || event.target.closest?.('.sound')) return;
    if (event.type === 'keydown' && (event.repeat || event.ctrlKey || event.metaKey || event.altKey)) return;
    waiting = false;
    enabled = true;
    sync();
  }
  for (const type of ['click', 'keydown', 'touchend']) {
    document.addEventListener(type, unlock, { capture: true, passive: true });
  }
  document.addEventListener('visibilitychange', sync);
  sync();
})();

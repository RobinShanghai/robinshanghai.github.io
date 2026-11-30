/* Choose the file before an image starts loading. Originals also serve as fallbacks. */
const LifeMotion = (() => {
  const settingsKey = 'life_scene_motion';
  const preference = globalThis.window?.matchMedia?.('(prefers-reduced-motion: reduce)');
  let paused = false;
  try { paused = window.localStorage?.getItem(settingsKey) === 'paused'; } catch {}
  const reduced = () => Boolean(preference?.matches);
  const playing = () => !paused && !reduced();
  const gif = file => file.replace(/\.(?:jpg|webp)(?:\?.*)?$/, '.gif');
  function attributes(still, animated = gif(still), animate = playing()) {
    return `data-still="${still}" data-animation="${animated}" src="${animate ? animated : still}"`;
  }
  function refresh() {
    const doc = globalThis.document;
    for (const image of doc?.querySelectorAll?.('img[data-animation]') || []) {
      const next = playing() ? image.dataset.animation : image.dataset.still;
      if (image.getAttribute('src') !== next) image.src = next;
    }
    for (const badge of doc?.querySelectorAll?.('.action-icon') || []) {
      badge.dataset.animated = String(playing());
      const image = badge.querySelector('[data-icon-gif]');
      if (playing() && image) image.src = image.dataset.iconGif;
      else image?.removeAttribute('src');
    }
    for (const button of doc?.querySelectorAll?.('[data-motion-toggle], [data-action="scene-motion"]') || []) {
      button.textContent = playing() ? '暂停动图' : '播放动图';
      button.disabled = Boolean(preference?.matches);
    }
    for (const container of doc?.querySelectorAll?.('.scene-heading, .choices') || []) container.dataset.paused = String(!playing());
  }
  function setPaused(value) {
    paused = value;
    try { window.localStorage?.setItem(settingsKey, value ? 'paused' : 'playing'); } catch {}
    refresh();
  }
  preference?.addEventListener?.('change', refresh);
  globalThis.document?.addEventListener?.('click', event => {
    if (event.target.closest?.('[data-motion-toggle]')) setPaused(!paused);
  });
  globalThis.document?.addEventListener?.('error', event => {
    const image = event.target;
    if (image?.dataset?.iconGif) {
      image.closest('.action-icon').dataset.animated = 'false';
      image.remove();
      return;
    }
    if (!image?.dataset?.animation || image.getAttribute('src') !== image.dataset.animation) return;
    delete image.dataset.animation;
    image.src = image.dataset.still;
    event.stopImmediatePropagation();
  }, true);
  refresh();
  return { attributes, playing, reduced, setPaused };
})();
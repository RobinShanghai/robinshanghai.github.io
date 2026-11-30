/* Original still photographs only. Retained as a compatibility helper for older views. */
const LifeMotion = Object.freeze({
  attributes: still => `src="${still}"`,
  playing: () => false,
  reduced: () => true,
  setPaused: () => {}
});

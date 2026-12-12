import { actors, cues, validatePlan } from './plan.mjs';

const controls = document.querySelector('#controls');
const play = document.querySelector('#play');
const finish = document.querySelector('#finish');
const layer = document.querySelector('#layer');
const dock = document.querySelector('#dock');
const glyph = document.querySelector('#dock-glyph');
const announcement = document.querySelector('#announcement');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const targets = new Map();
const applied = new Set();
let running = false;
let frame = 0;
let started = 0;
let boundsDirty = true;
let handoffStart;
let activeActors = [];

const endTime = Math.max(...cues.map(cue => cue.drop));
const ease = t => t * t * (3 - 2 * t);
const clamp = (value, low, high) => Math.max(low, Math.min(value, high));
const translate = (element, x, y) => {
  element.style.transform = `translate3d(${x}px,${y}px,0)`;
};

function createActor(name, tone) {
  const cursor = document.createElement('div');
  const label = document.createElement('span');
  const outline = document.createElement('div');
  cursor.className = 'cursor';
  label.className = 'cursor-label';
  outline.className = 'selection';
  cursor.innerHTML = '<svg width="20" height="24" viewBox="0 0 20 24"><path d="M2 2v18l5-5 3 7 3-1-3-7h7z"/></svg>';
  outline.style.setProperty('--tone', tone);
  cursor.style.setProperty('--tone', tone);
  cursor.append(label);
  cursor.hidden = label.hidden = outline.hidden = true;
  layer.append(outline, cursor);
  return { cursor, label, outline, name, position: { x: innerWidth / 2, y: innerHeight / 2 } };
}

function measure() {
  const viewport = layer.getBoundingClientRect();
  for (const target of targets.values()) {
    const rect = target.el.getBoundingClientRect();
    const x = Math.max(rect.left, viewport.left);
    const y = Math.max(rect.top, viewport.top);
    const width = Math.min(rect.right, viewport.right) - x;
    const height = Math.min(rect.bottom, viewport.bottom) - y;
    target.box = width > 0 && height > 0
      ? { x: x - viewport.left, y: y - viewport.top, width, height }
      : null;
  }
  boundsDirty = false;
  for (const actor of activeActors) actor.labelSize = null;
}

function setLabel(actor, cue, point) {
  const message = actor.name + ' / ' + cue.action;
  if (actor.label.textContent !== message) {
    actor.label.textContent = message;
    actor.labelSize = null;
  }
  actor.label.hidden = false;
  actor.labelSize ??= { width: actor.label.offsetWidth, height: actor.label.offsetHeight };
  const { width, height } = actor.labelSize;
  const x = point.x + 16 + width <= innerWidth - 8 ? point.x + 16 : point.x - width - 8;
  const y = point.y + 15 + height <= innerHeight - 8 ? point.y + 15 : point.y - height - 8;
  translate(actor.label, clamp(x, 8, innerWidth - width - 8) - point.x,
    clamp(y, 8, innerHeight - height - 8) - point.y);
}

function drawActor(actor, elapsed) {
  const cue = cues.find(item => item.actor === actor.name && item.start <= elapsed && elapsed < item.drop);
  const box = cue && targets.get(cue.id).box;
  if (actor.current !== cue) {
    actor.current = cue;
    actor.from = actor.position;
  }
  actor.outline.hidden = !box;
  actor.label.hidden = !box;
  if (!box) return;

  actor.cursor.hidden = false;
  const hotspot = { x: box.x + Math.min(12, box.width / 2), y: box.y + Math.min(5, box.height / 2) };
  const t = ease(clamp((elapsed - cue.start) / (cue.drop - cue.start), 0, 1));
  const dx = (actor.from.x + 2 - hotspot.x) * (1 - t);
  const dy = (actor.from.y + 2 - hotspot.y) * (1 - t);
  actor.position = { x: hotspot.x - 2 + dx, y: hotspot.y - 2 + dy };
  actor.outline.style.width = box.width + 'px';
  actor.outline.style.height = box.height + 'px';
  translate(actor.outline, box.x + dx, box.y + dy);
  translate(actor.cursor, actor.position.x, actor.position.y);
  setLabel(actor, cue, actor.position);
}

function restore(message, arrived = false) {
  running = false;
  cancelAnimationFrame(frame);
  for (const { el } of targets.values()) delete el.dataset.pending;
  layer.replaceChildren();
  layer.hidden = true;
  finish.hidden = true;
  play.hidden = false;
  if (arrived) dock.classList.add('arrived');
  announcement.textContent = message;
  play.focus();
}

function drawHandoff(now) {
  const rect = glyph.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;
  if (x < 0 || x >= innerWidth || y < 0 || y >= innerHeight) return true;
  handoffStart ??= now;
  const elapsed = now - handoffStart;
  activeActors.forEach((actor, index) => {
    actor.outline.hidden = actor.label.hidden = true;
    if (actor.cursor.hidden) return;
    actor.landingFrom ??= actor.position;
    const from = actor.landingFrom;
    const t = ease(clamp((elapsed - index * 45) / 470, 0, 1));
    translate(actor.cursor, from.x + (x - 2 - from.x) * t, from.y + (y - 2 - from.y) * t);
  });
  return elapsed >= 670;
}

function tick(now) {
  if (!running) return;
  try {
    const elapsed = now - started;
    if (boundsDirty) measure();
    for (const cue of cues) {
      if (elapsed >= cue.drop && !applied.has(cue.id)) {
        delete targets.get(cue.id).el.dataset.pending;
        applied.add(cue.id);
      }
    }
    if (elapsed < endTime) {
      for (const actor of activeActors) drawActor(actor, elapsed);
    } else if (drawHandoff(now)) {
      restore('Build complete.', true);
      return;
    }
    frame = requestAnimationFrame(tick);
  } catch (error) {
    restore('Final page shown.');
    console.error(error);
  }
}

function start() {
  if (running) return;
  if (motion.matches) {
    restore('Final page shown with reduced motion.');
    return;
  }
  try {
    running = true;
    boundsDirty = true;
    handoffStart = undefined;
    applied.clear();
    dock.classList.remove('arrived');
    layer.hidden = false;
    for (const { el } of targets.values()) el.dataset.pending = '';
    activeActors = Object.entries(actors).map(([name, tone]) => createActor(name, tone));
    play.hidden = true;
    finish.hidden = false;
    finish.focus();
    announcement.textContent = 'Build replay started.';
    started = performance.now();
    frame = requestAnimationFrame(tick);
  } catch (error) {
    restore('Final page shown.');
    console.error(error);
  }
}

validatePlan(cues, actors);
for (const cue of cues) {
  const matches = document.querySelectorAll(`[data-cue="${CSS.escape(cue.id)}"]`);
  if (matches.length !== 1) throw new Error('Expected one target for ' + cue.id);
  targets.set(cue.id, { el: matches[0], box: null });
}
controls.hidden = false;
play.addEventListener('click', start);
finish.addEventListener('click', () => restore('Build finished.'));
addEventListener('keydown', event => {
  if (running && event.key === 'Escape') restore('Build finished.');
});
const invalidate = () => { boundsDirty = true; };
addEventListener('resize', invalidate);
addEventListener('scroll', invalidate, { passive: true });
document.fonts?.addEventListener('loadingdone', invalidate);
motion.addEventListener('change', () => {
  if (running && motion.matches) restore('Final page shown with reduced motion.');
});

// Home page: the maple in the right column (static/maple/, built from the tree-d repository).
// It is one stored tree, the same for everyone. It grows in, rotates slowly and can be
// turned with the mouse; a joystick and two buttons move and scale it, two more change the
// size of the text. What a visitor chooses is kept in their browser only.
// Without JS or WebGL nothing here runs and the home page is an ordinary page.

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

const store = {
  get(name) {
    try { return JSON.parse(localStorage.getItem(name)); } catch { return null; }
  },
  set(name, value) {
    try { localStorage.setItem(name, JSON.stringify(value)); } catch { /* private window */ }
  },
};

const el = (tag, props = {}, attrs = {}) => {
  const e = Object.assign(document.createElement(tag), props);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  return e;
};

// ---------------------------------------------------------------- size of the text

const TEXT = { min: 0.8, max: 1.6, step: 0.1 };

function textControls() {
  const header = document.querySelector('.home-text .site-header');
  if (!header) return;
  const saved = store.get('text-scale');
  let scale = Number.isFinite(saved) ? clamp(saved, TEXT.min, TEXT.max) : 1;
  const smaller = el('button', { type: 'button', className: 'text-smaller', textContent: 'A' }, { 'aria-label': 'Smaller text' });
  const larger = el('button', { type: 'button', className: 'text-larger', textContent: 'A' }, { 'aria-label': 'Larger text' });
  const apply = () => {
    document.documentElement.style.setProperty('--text-scale', scale);
    smaller.disabled = scale <= TEXT.min;
    larger.disabled = scale >= TEXT.max;
  };
  const change = (by) => {
    scale = clamp(Math.round((scale + by) * 10) / 10, TEXT.min, TEXT.max);
    store.set('text-scale', scale);
    apply();
  };
  smaller.addEventListener('click', () => change(-TEXT.step));
  larger.addEventListener('click', () => change(TEXT.step));
  const box = el('div', { className: 'text-size' }, { role: 'group', 'aria-label': 'Text size' });
  box.append(smaller, larger);
  header.append(box);
  apply();
}

// ---------------------------------------------------------------- the tree

const container = document.getElementById('tree');

// Where the tree stands at first, as shares of its canvas (see `frame` in tree-d): on a wide
// screen the canvas covers the whole window; on a phone it is a block from the top of the page
// (behind the quotes) that fades out at its top and bottom. x and y are the foot of the trunk: the top of the island is just above the bottom
// edge, the rest of it is below and out of sight.
const START = {
  wide: { height: 0.78, maxWidth: 1.02, x: 0.77, y: 0.94 },
  narrow: { height: 0.85, maxWidth: 1.78, x: 0.5, y: 0.91 },
};
const LIMITS = { scale: [0.3, 2.2], x: [0.1, 0.9] };
// limits for the foot of the trunk that keep a good part of the tree on the screen: it stands
// above its foot, so how far it may go up or down depends on its height (a share of the canvas)
const limitsY = (height) => [clamp(height / 2, 0.3, 0.5), Math.min(1 + 0.3 * height, 1.4)];

const kindOf = (width) => (width >= 768 ? 'wide' : 'narrow');
const unmoved = () => ({ scale: 1, dx: 0, dy: 0 });

function limited(kind, v) {
  const { height, x, y } = START[kind];
  const scale = clamp(v.scale, ...LIMITS.scale);
  return {
    scale,
    dx: clamp(x + v.dx, ...LIMITS.x) - x,
    dy: clamp(y + v.dy, ...limitsY(height * scale)) - y,
  };
}

// what the visitor changed, for each kind of screen
const views = {};
for (const kind of Object.keys(START)) {
  const v = store.get(`tree-${kind}`);
  views[kind] = v && [v.scale, v.dx, v.dy].every(Number.isFinite) ? limited(kind, v) : unmoved();
}

function frame(width) {
  const kind = kindOf(width);
  const s = START[kind];
  const v = views[kind];
  return { height: s.height * v.scale, maxWidth: s.maxWidth * v.scale, x: s.x + v.dx, y: s.y + v.dy };
}

function treeControls(tree) {
  const SPEED = 450; // px per second with the joystick pushed all the way
  const ZOOM = 0.9; // per second, exponential
  const push = { x: 0, y: 0, zoom: 0 };
  let raf = 0;
  let last = 0;

  const box = el('div', { className: 'tree-controls' }, { role: 'group', 'aria-label': 'Place and size of the tree' });
  const reset = el('button', { type: 'button', className: 'tree-reset', textContent: 'reset' }, { 'aria-label': 'Put the tree back' });

  const shown = () => {
    const v = views[kindOf(container.clientWidth)];
    reset.hidden = v.scale === 1 && v.dx === 0 && v.dy === 0;
  };
  const save = () => {
    const kind = kindOf(container.clientWidth);
    store.set(`tree-${kind}`, views[kind]);
    shown();
  };
  /** scale by a factor, move by pixels */
  const change = (factor, px, py) => {
    const kind = kindOf(container.clientWidth);
    const old = views[kind];
    const v = limited(kind, {
      scale: old.scale * factor,
      dx: old.dx + px / container.clientWidth,
      dy: old.dy + py / container.clientHeight,
    });
    tree.adjustView({ scale: v.scale / old.scale, dx: v.dx - old.dx, dy: v.dy - old.dy });
    views[kind] = v;
  };
  const loop = (now) => {
    const dt = clamp((now - last) / 1000, 0, 0.05);
    last = now;
    change(Math.exp(push.zoom * ZOOM * dt), push.x * SPEED * dt, push.y * SPEED * dt);
    raf = push.x || push.y || push.zoom ? requestAnimationFrame(loop) : 0;
    if (!raf) save();
  };
  const run = () => {
    if (raf) return;
    last = performance.now();
    raf = requestAnimationFrame(loop);
  };

  // What is held now: pointer id -> { el, type, stop }. Browsers sometimes lose the end of a
  // press (a context menu, a system gesture, another window), and then the tree would move on
  // by itself. So a press also ends when its pointer moves without a button, when a new press
  // of the same kind begins, and in halt().
  const held = new Map();
  const hold = (e, el, stop) => {
    el.setPointerCapture(e.pointerId);
    held.set(e.pointerId, { el, type: e.pointerType, stop });
  };
  const letGo = (id) => {
    const press = held.get(id);
    held.delete(id);
    press?.stop();
  };
  const endsOn = (el) => {
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
      el.addEventListener(type, (e) => {
        if (held.get(e.pointerId)?.el === el) letGo(e.pointerId);
      });
    }
  };
  /** stop at once and remember the place (frames don't run in a hidden tab) */
  const halt = () => {
    for (const id of [...held.keys()]) letGo(id);
    push.x = push.y = push.zoom = 0;
    if (!raf) return;
    cancelAnimationFrame(raf);
    raf = 0;
    save();
  };
  window.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'touch' && !(e.buttons & 1)) letGo(e.pointerId); // a finger always touches
  }, true);
  window.addEventListener('pointerdown', (e) => {
    if (!e.isPrimary) return; // one more finger
    for (const [id, press] of [...held]) if (press.type === e.pointerType) letGo(id);
  }, true);

  // joystick: it moves the view, like a camera, so the tree goes the opposite way; faster
  // when the knob is pushed further
  const pad = el('div', { className: 'joystick', tabIndex: 0 }, {
    role: 'application',
    'aria-label': 'Move the view of the tree: drag the joystick or use the arrow keys',
  });
  const knob = el('span', { className: 'joystick-knob' });
  pad.append(knob);
  const steer = (e) => {
    const r = pad.getBoundingClientRect();
    const reach = (r.width - knob.offsetWidth) / 2;
    let x = (e.clientX - r.left - r.width / 2) / reach;
    let y = (e.clientY - r.top - r.height / 2) / reach;
    const length = Math.hypot(x, y);
    if (length > 1) [x, y] = [x / length, y / length];
    knob.style.transform = `translate(${x * reach}px, ${y * reach}px)`;
    const gain = length < 0.12 ? 0 : Math.min(1, length); // slow near the middle, for precision
    push.x = -x * gain;
    push.y = -y * gain;
    run();
  };
  const release = () => {
    push.x = push.y = 0;
    knob.style.transform = '';
  };
  pad.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    hold(e, pad, release);
    steer(e);
  });
  pad.addEventListener('pointermove', (e) => {
    if (held.get(e.pointerId)?.el === pad) steer(e);
  });
  endsOn(pad);
  const ARROWS = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
  pad.addEventListener('keydown', (e) => {
    const step = ARROWS[e.key];
    if (!step) return;
    e.preventDefault();
    change(1, -step[0] * 20, -step[1] * 20);
    save();
  });

  // size: one click is a small step, holding the button goes on
  const zoomButton = (text, label, sign) => {
    const b = el('button', { type: 'button', textContent: text }, { 'aria-label': label });
    const stop = () => { push.zoom = 0; };
    b.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      hold(e, b, stop);
      change(Math.exp(sign * 0.05), 0, 0);
      push.zoom = sign;
      run();
    });
    endsOn(b);
    b.addEventListener('click', (e) => {
      if (e.detail !== 0) return; // pressed with the pointer: done above
      change(Math.exp(sign * 0.1), 0, 0);
      save();
    });
    return b;
  };

  reset.addEventListener('click', () => {
    halt();
    views[kindOf(container.clientWidth)] = unmoved();
    tree.resetView();
    save();
    pad.focus({ preventScroll: true }); // the button disappears
  });
  // a page that was left in the middle of a push must not keep moving the tree
  window.addEventListener('blur', halt);
  window.addEventListener('pagehide', halt);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) halt();
  });
  // a menu opened with the mouse swallows the end of the press; a long touch may ask for a
  // menu too, but there it is only someone holding the joystick or a button
  window.addEventListener('contextmenu', (e) => {
    const touch = [...held.values()].some((press) => press.type !== 'mouse');
    if (touch && box.contains(e.target)) e.preventDefault();
    else halt();
  });
  window.addEventListener('resize', shown);

  box.append(zoomButton('−', 'Smaller tree', -1), pad, zoomButton('+', 'Larger tree', 1), reset);
  document.querySelector('.home-tree').append(box);
  shown();
}

textControls();

if (container) {
  try {
    const { mountTree } = await import(container.dataset.lib);
    document.body.classList.add('tree-live');
    container.hidden = false;
    const inputElement = document.querySelector('.tree-drag');
    const palette = JSON.parse(container.dataset.palette);
    treeControls(mountTree(container, { palette, frame, inputElement }));
  } catch (err) {
    console.warn('maple: not shown', err);
    container.hidden = true;
    document.body.classList.remove('tree-live');
  }
}

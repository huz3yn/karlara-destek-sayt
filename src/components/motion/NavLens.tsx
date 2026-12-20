'use client';

import { useEffect } from 'react';

/**
 * Liquid glass selection lens for link groups (glass sample only; mounted by GlassAmbient).
 *
 * Modelled on the iOS 26/27 tab bar, using the numbers of Liquidum (a Flutter rebuild of
 * Apple's bar from the iOS 26.5 simulator) and the refraction recipe of kube.io:
 * - At rest the current link sits on a soft frosted pill.
 * - When the selection travels (hover, focus, press or finger), it lifts into a clear lens:
 *   it swells past the bar, the links under it are magnified and refracted at its rim, and
 *   the rim splits light into colours (dispersion). When it stops, it lands back as the pill.
 * - Pressed or under a finger the lens follows the pointer exactly; on release it springs to
 *   the link under it. Motion uses damped springs (response / damping fraction, as UIKit).
 *
 * Optics (Chromium only, where backdrop-filter accepts an SVG filter; elsewhere a clear pill):
 * - Displacement map: convex rim bezel (sag = 1 - sqrt(1 - u^2)), 17.5pt inward refraction over
 *   a 7pt bezel, scaled to a 70pt lens; plus a uniform magnification (1.15x in the bars, 1.035x on wide menu rows).
 * - Dispersion: a second map, full at the rim and none 14pt in; red and blue are displaced in
 *   opposite directions, green stays. Colour comes only from what is under the lens.
 * - Rim light: a 1pt band whose strength is |n . L| for a key light up-left and fill down-right.
 * Nothing here changes layout: the lens is positioned by transform. The pill sits inside the group;
 * the lens is fixed on <body>, because inside the header capsule (itself a backdrop-filter, so a
 * backdrop root) it would only see the capsule's translucent layer, not the scene behind it.
 */

const GROUPS: { host: string; items: string; axis: 'x' | 'y' }[] = [
  { host: '.kd-nav-desktop > ul', items: ':scope > li > a', axis: 'x' },
  // Sub-pages under "Fəaliyyətimiz" (.kd-menu-sub) are not lens items: only the row links are
  { host: '.kd-menu-list', items: '.kd-menu-item:not(.kd-menu-join) > a, .kd-menu-item > .kd-menu-row > a', axis: 'y' },
  { host: '.kd-menu-lang', items: 'a', axis: 'x' },
  { host: '.kd-foot-lang', items: 'a', axis: 'x' },
  { host: '.kd-a11y-size', items: 'button', axis: 'x' },
];

const SVGNS = 'http://www.w3.org/2000/svg';
let uid = 0;

type Spring = { x: number; v: number };
/** Damped spring step (mass 1). response = period in seconds, zeta = damping fraction. */
function step(s: Spring, target: number, dt: number, response: number, zeta: number) {
  const k = (2 * Math.PI / response) ** 2;
  const c = (4 * Math.PI * zeta) / response;
  const n = Math.max(1, Math.ceil(dt / 0.004));
  const h = dt / n;
  for (let i = 0; i < n; i++) {
    s.v += (-k * (s.x - target) - c * s.v) * h;
    s.x += s.v * h;
  }
}

/** Capsule geometry: depth inside the edge and the outward normal, for a point relative to the centre. */
function capsule(px: number, py: number, W: number, H: number) {
  const r = Math.min(W, H) / 2;
  const ax = W / 2 - r;
  const ay = H / 2 - r;
  const qx = Math.max(Math.abs(px) - ax, 0) * Math.sign(px);
  const qy = Math.max(Math.abs(py) - ay, 0) * Math.sign(py);
  const d = Math.hypot(qx, qy);
  return { depth: r - d, nx: d ? qx / d : 0, ny: d ? qy / d : 0 };
}

/** Builds the refraction and dispersion maps and the rim light for a lens of W x H CSS px. */
function buildMaps(W: number, H: number, magnify: number) {
  const k = H / 70; // Liquidum's numbers are for a 70pt lens
  const inner = 17.5 * k;
  const bezel = 7 * k;
  const reach = 14 * k;
  // Maps at 2x: at 1x the magnified text breaks into stray pixels on 2x screens
  const R = 2;
  const w = Math.ceil(W * R);
  const h = Math.ceil(H * R);
  const off = new Float32Array(w * h * 2);
  const disp = new Float32Array(w * h * 2);
  let max = 0.01;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const px = (x + 0.5) / R - W / 2;
      const py = (y + 0.5) / R - H / 2;
      const { depth, nx, ny } = capsule(px, py, W, H);
      const i = (y * w + x) * 2;
      if (depth <= 0) continue;
      // Sample closer to the centre: magnification, plus the rim bending light inward
      const u = Math.min(Math.max(1 - depth / bezel, 0), 1);
      const sag = 1 - Math.sqrt(1 - u * u);
      const ox = -px * (1 - 1 / magnify) - nx * inner * sag;
      const oy = -py * (1 - 1 / magnify) - ny * inner * sag;
      off[i] = ox;
      off[i + 1] = oy;
      max = Math.max(max, Math.abs(ox), Math.abs(oy));
      // Dispersion: outward, strongest at the rim, gone `reach` px inside
      const spread = Math.min(Math.max(1 - depth / reach, 0), 1);
      disp[i] = nx * spread * spread;
      disp[i + 1] = ny * spread * spread;
    }
  }
  const scale = max * 2;
  const enc = (data: Float32Array, norm: number) => {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const ctx = c.getContext('2d')!;
    const img = ctx.createImageData(w, h);
    for (let p = 0; p < w * h; p++) {
      img.data[p * 4] = Math.round(128 + (data[p * 2] / norm) * 127);
      img.data[p * 4 + 1] = Math.round(128 + (data[p * 2 + 1] / norm) * 127);
      img.data[p * 4 + 2] = 128;
      img.data[p * 4 + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
    return c.toDataURL();
  };
  // Rim light, drawn at 2x for a crisp 1pt band
  const s = R;
  const sc = document.createElement('canvas');
  sc.width = w;
  sc.height = h;
  const sctx = sc.getContext('2d')!;
  const simg = sctx.createImageData(w, h);
  const band = Math.max(1, 1.1 * k * 1.4);
  const L = Math.SQRT1_2;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const px = (x + 0.5) / s - W / 2;
      const py = (y + 0.5) / s - H / 2;
      const { depth, nx, ny } = capsule(px, py, W, H);
      if (depth <= 0 || depth > band + 1) continue;
      const fade = Math.min(Math.max((band - depth) / band + 0.35, 0), 1) * Math.min(depth * 2, 1);
      const lit = Math.abs(nx * -L + ny * -L); // key light up-left, fill down-right
      const a = (0.18 + 0.82 * lit) * fade;
      const o = (y * w + x) * 4;
      simg.data[o] = simg.data[o + 1] = simg.data[o + 2] = 255;
      simg.data[o + 3] = Math.round(a * 235);
    }
  }
  sctx.putImageData(simg, 0, 0);
  return { map: enc(off, max), scale, dmap: enc(disp, 1), dscale: 3.7 * k, rim: sc.toDataURL() };
}

type Host = HTMLElement & { __lens?: () => void };
const attached = new Set<Host>();

function attach(host: Host, itemSel: string, axis: 'x' | 'y', still: boolean, optics: boolean) {
  if (host.__lens) return;
  host.classList.add('kd-lens-host');

  const pill = document.createElement('span');
  pill.className = 'kd-lens-pill';
  const lens = document.createElement('span');
  lens.className = axis === 'y' ? 'kd-lens kd-lens--rows' : 'kd-lens';
  // Safari and Firefox cannot refract through an SVG backdrop filter: they get a plain glass lens (CSS)
  if (!optics) lens.classList.add('kd-lens--plain');
  // Groups inside the accessibility panel (z-index 60) need their lens above it
  if (host.closest('.kd-a11y-fab')) lens.style.zIndex = '61';
  const glass = document.createElement('span');
  glass.className = 'kd-lens-glass';
  lens.appendChild(glass);
  // The pill marks the current item, so it stays in readable mode; only the moving lens is decoration
  pill.setAttribute('aria-hidden', 'true');
  lens.setAttribute('aria-hidden', 'true');
  lens.dataset.decorative = '';

  // The SVG filters used as the glass's backdrop-filter: one per lens size, built once and reused.
  // Rebuilding the maps (or changing filter attributes) while the lens moves made hovering stutter.
  const svg = document.createElementNS(SVGNS, 'svg');
  svg.setAttribute('width', '0');
  svg.setAttribute('height', '0');
  svg.setAttribute('aria-hidden', 'true');
  svg.style.position = 'absolute';
  const filters = new Map<string, { id: string; rim: string }>();
  const filterFor = (W: number, H: number) => {
    const key = `${Math.round(W)}x${Math.round(H)}`;
    const known = filters.get(key);
    if (known) return known;
    const fid = `kd-lens-${++uid}`;
    // A wide menu row magnified 1.15x would shift its ends by 20px or more: rows get a light zoom
    const m = buildMaps(W, H, axis === 'x' ? 1.15 : 1.035);
    const s = (n: number) => n.toFixed(2);
    svg.insertAdjacentHTML('beforeend', `<filter id="${fid}" x="0" y="0" width="${s(W)}" height="${s(H)}" filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
    <feImage href="${m.map}" result="map" x="0" y="0" width="${s(W)}" height="${s(H)}" preserveAspectRatio="none"/>
    <feImage href="${m.dmap}" result="dmap" x="0" y="0" width="${s(W)}" height="${s(H)}" preserveAspectRatio="none"/>
    <feDisplacementMap in="SourceGraphic" in2="map" scale="${s(m.scale)}" xChannelSelector="R" yChannelSelector="G" result="base"/>
    <feDisplacementMap in="base" in2="dmap" scale="${s(m.dscale)}" xChannelSelector="R" yChannelSelector="G" result="rs"/>
    <feDisplacementMap in="base" in2="dmap" scale="${s(-m.dscale)}" xChannelSelector="R" yChannelSelector="G" result="bs"/>
    <feColorMatrix in="rs" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="r"/>
    <feColorMatrix in="base" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="g"/>
    <feColorMatrix in="bs" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="b"/>
    <feBlend in="r" in2="g" mode="screen" result="rg"/>
    <feBlend in="rg" in2="b" mode="screen" result="rgb"/>
    <feColorMatrix in="rgb" type="saturate" values="1.15"/>
  </filter>`);
    const f = { id: fid, rim: m.rim };
    filters.set(key, f);
    return f;
  };

  host.prepend(pill);
  // A still lens never lifts, so it is not put on the page at all (no fixed layer, no backdrop filter)
  if (!still) {
    document.body.appendChild(lens);
    document.body.appendChild(svg);
  }

  // Spring state, in host coordinates: centre position along the axis, the pill's size, lift 0..1
  const pos: Spring = { x: 0, v: 0 };
  const cross: Spring = { x: 0, v: 0 };
  const size: Spring = { x: 0, v: 0 };
  const lift: Spring = { x: 0, v: 0 };
  let thick = 0; // pill size across the axis
  let shown = false;
  let target: HTMLElement | null = null;
  let pressed = false;
  let follow: number | null = null; // pointer coordinate along the axis while pressed
  let liftTarget = 0;
  let idleSince = 0;
  let raf = 0;
  let last = 0;

  // Geometry is measured once and cached until something resizes or scrolls; frames only write transforms
  type Box = { at: number; across: number; len: number; thick: number };
  let list: HTMLElement[] | null = null;
  let fitted: HTMLElement | null = null;
  let hostRect: DOMRect | null = null;
  const boxes = new Map<HTMLElement, Box>();
  const invalidate = () => {
    fitted = null;
    list = null;
    hostRect = null;
    boxes.clear();
  };
  const items = () => (list ??= Array.from(host.querySelectorAll<HTMLElement>(itemSel)).filter((a) => a.offsetParent));
  // The current item: a link marked aria-current, or a pressed toggle button (text size)
  const resting = () =>
    items().find((a) => a.getAttribute('aria-current') === 'page' || a.getAttribute('aria-current') === 'true' || a.getAttribute('aria-pressed') === 'true') ?? null;
  const hostBox = () => (hostRect ??= host.getBoundingClientRect());
  const box = (el: HTMLElement): Box => {
    let b = boxes.get(el);
    if (!b) {
      const c = hostBox();
      const r = el.getBoundingClientRect();
      const x = r.left - c.left + host.scrollLeft + r.width / 2;
      const y = r.top - c.top + host.scrollTop + r.height / 2;
      b = axis === 'x' ? { at: x, across: y, len: r.width, thick: r.height } : { at: y, across: x, len: r.height, thick: r.width };
      boxes.set(el, b);
    }
    return b;
  };
  const lensSize = (len: number, th: number) => {
    // Lifted lens: swells past the bar (Liquidum: 70pt lens on a bar with 4pt padding)
    const grow = axis === 'x' ? Math.max(10, th * 0.32) : Math.max(8, Math.min(th, 64) * 0.2);
    return axis === 'x' ? { W: len + grow * 1.4, H: th + grow } : { W: th + 4, H: len + grow };
  };

  // Sizes are set only when the target changes; in between, the springs are shown with scale
  let lw = 1;
  let lh = 1;
  let plen = 1;
  const fit = (b: Box) => {
    thick = b.thick;
    plen = b.len;
    pill.style.width = `${axis === 'x' ? b.len : b.thick}px`;
    pill.style.height = `${axis === 'x' ? b.thick : b.len}px`;
    const { W, H } = lensSize(b.len, b.thick);
    if (Math.abs(W - lw) < 0.5 && Math.abs(H - lh) < 0.5) return;
    lw = W;
    lh = H;
    lens.style.width = `${W}px`;
    lens.style.height = `${H}px`;
    if (optics) {
      const f = filterFor(W, H);
      glass.style.setProperty('--kd-lens-filter', `url(#${f.id})`);
      glass.style.backgroundImage = `url(${f.rim})`;
    }
  };

  // Writes only values that changed, so a settled lens costs nothing per frame
  const written = new WeakMap<HTMLElement, { transform?: string; opacity?: string }>();
  const write = (el: HTMLElement, prop: 'transform' | 'opacity', v: string) => {
    const rec = written.get(el) ?? {};
    if (rec[prop] === v) return;
    rec[prop] = v;
    written.set(el, rec);
    el.style[prop] = v;
  };
  const render = () => {
    if (target && target !== fitted) {
      fit(box(target));
      fitted = target;
    }
    const l = still ? 0 : Math.max(0, lift.x);
    const fade = Math.min(1, l * 4); // material fades in during the first quarter of the lift
    const cx = axis === 'x' ? pos.x : cross.x;
    const cy = axis === 'x' ? cross.x : pos.x;
    // Rest pill: its element has the target's size; scale shows the size spring catching up
    const pw = axis === 'x' ? plen : thick;
    const ph = axis === 'x' ? thick : plen;
    const ps = (size.x / plen).toFixed(4);
    write(pill, 'transform', `translate(${(cx - pw / 2).toFixed(2)}px, ${(cy - ph / 2).toFixed(2)}px) scale(${axis === 'x' ? `${ps}, 1` : `1, ${ps}`})`);
    write(pill, 'opacity', shown ? (1 - fade).toFixed(3) : '0');
    // Lens: grows from the pill's size to its own, stretches with speed along the axis
    const { W, H } = lensSize(size.x, thick);
    const cpw = axis === 'x' ? size.x : thick;
    const cph = axis === 'x' ? thick : size.x;
    const stretch = 1 + Math.min(Math.abs(pos.v) / 2600, 0.12) * l;
    const along = (s0: number) => (s0 + (1 - s0) * l) * stretch;
    const acrossS = (s0: number) => (s0 + (1 - s0) * l) / Math.sqrt(stretch);
    const sx = (W / lw) * (axis === 'x' ? along(cpw / W) : acrossS(cpw / W));
    const sy = (H / lh) * (axis === 'x' ? acrossS(cph / H) : along(cph / H));
    const hr = hostBox();
    const vx = hr.left - host.scrollLeft + cx;
    const vy = hr.top - host.scrollTop + cy;
    write(lens, 'transform', `translate(${(vx - lw / 2).toFixed(2)}px, ${(vy - lh / 2).toFixed(2)}px) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`);
    // Opacity goes on the glass: on its parent it would make a backdrop root and empty the backdrop
    write(glass, 'opacity', shown ? fade.toFixed(3) : '0');
  };

  const tick = (t: number) => {
    const dt = Math.min(0.05, (t - last) / 1000 || 0.016);
    last = t;
    const b = target ? box(target) : null;
    if (b || follow !== null) {
      const goal = follow ?? b!.at;
      if (pressed && follow !== null) step(pos, goal, dt, 0.12, 1); // follows the finger
      else step(pos, goal, dt, 0.42, 0.8);
      if (b) {
        step(size, b.len, dt, 0.42, 0.85);
        step(cross, b.across, dt, 0.42, 0.85);
      }
    }
    // Lift while travelling or pressed; land once the selection has settled
    const moving = Math.abs(pos.v) > 18 || (b !== null && Math.abs(b.at - pos.x) > 0.75);
    if (pressed || moving) {
      liftTarget = 1;
      idleSince = t;
    } else if (t - idleSince > 90) liftTarget = 0;
    if (liftTarget) step(lift, 1, dt, 0.26, 0.62);
    else step(lift, 0, dt, 0.36, 0.92);
    render();
    const atRest = !pressed && !moving && Math.abs(lift.x) < 0.002 && Math.abs(lift.v) < 0.01;
    if (atRest) {
      lift.x = lift.v = 0;
      render();
      raf = 0;
      return;
    }
    raf = requestAnimationFrame(tick);
  };
  const kick = () => {
    if (!raf) {
      last = performance.now();
      raf = requestAnimationFrame(tick);
    }
  };

  const goTo = (el: HTMLElement | null, jump = false) => {
    if (!el) {
      target = null;
      shown = false;
      render();
      return;
    }
    const b = box(el);
    if (!shown || jump || still) {
      pos.x = b.at;
      pos.v = 0;
      size.x = b.len;
      size.v = 0;
      cross.x = b.across;
      cross.v = 0;
      thick = b.thick;
    }
    if (still) {
      target = el;
      shown = true;
      render();
      return;
    }
    shown = true;
    target = el;
    kick();
  };

  const itemAt = (node: EventTarget | null) => {
    const a = (node as Element | null)?.closest?.('a, button') as HTMLElement | null;
    return a && items().includes(a) ? a : null;
  };
  const coord = (e: { clientX: number; clientY: number }) => {
    const c = hostBox();
    const raw = axis === 'x' ? e.clientX - c.left + host.scrollLeft : e.clientY - c.top + host.scrollTop;
    const list = items().map(box);
    if (!list.length) return raw;
    return Math.min(Math.max(raw, list[0].at), list[list.length - 1].at);
  };
  const nearest = (v: number) => {
    let best: HTMLElement | null = null;
    let d = Infinity;
    for (const a of items()) {
      const dd = Math.abs(box(a).at - v);
      if (dd < d) { d = dd; best = a; }
    }
    return best;
  };

  goTo(resting(), true);

  // Each interaction starts from fresh measurements: rows can still be moving in (the menu's entrance)
  const onEnter = () => invalidate();
  const onOver = (e: PointerEvent) => {
    // Hover is the mouse's only: a phone sends pointerover on every touch, which left the lens on the touched row
    if (pressed || e.pointerType !== 'mouse') return;
    const a = itemAt(e.target);
    if (a && a !== target) goTo(a);
  };
  const onLeave = (e: PointerEvent) => {
    if (e.pointerType === 'mouse' && !pressed) goTo(resting());
  };
  const onDown = (e: PointerEvent) => {
    if (still || !itemAt(e.target)) return;
    invalidate();
    pressed = true;
    follow = coord(e);
    target = nearest(follow);
    shown = true;
    kick();
  };
  const onMove = (e: PointerEvent) => {
    if (!pressed) return;
    follow = coord(e);
    target = nearest(follow);
    kick();
  };
  const onTouchMove = (e: TouchEvent) => {
    const t = e.touches[0];
    if (!pressed || !t) return;
    follow = coord(t);
    target = nearest(follow);
    kick();
  };
  const onUp = () => {
    if (!pressed) return;
    pressed = false;
    follow = null; // springs onto the link under the pointer, then lands
    kick();
  };
  const onTouchEnd = () => {
    onUp();
    window.setTimeout(() => { if (!pressed) goTo(resting()); }, 700);
  };
  const onFocus = (e: FocusEvent) => {
    const a = itemAt(e.target);
    // Keyboard focus only: a tap can focus the link too, and the lens would stay on it
    if (!a || !a.matches(':focus-visible')) return;
    invalidate();
    goTo(a);
  };
  const onBlur = (e: FocusEvent) => { if (!host.contains(e.relatedTarget as Node)) goTo(resting()); };
  const reflow = () => {
    invalidate();
    if (target && target.isConnected) goTo(target, true);
    else goTo(resting(), true);
  };
  // Scrolling moves the group on screen (the lens is fixed): measure its position again
  const onScroll = () => { hostRect = null; };

  host.addEventListener('pointerenter', onEnter);
  host.addEventListener('pointerover', onOver);
  host.addEventListener('pointerleave', onLeave);
  host.addEventListener('pointerdown', onDown);
  window.addEventListener('pointermove', onMove, { passive: true });
  window.addEventListener('pointerup', onUp);
  host.addEventListener('touchmove', onTouchMove, { passive: true });
  host.addEventListener('touchend', onTouchEnd);
  host.addEventListener('touchcancel', onTouchEnd);
  host.addEventListener('focusin', onFocus);
  host.addEventListener('focusout', onBlur);
  const ro = new ResizeObserver(reflow);
  ro.observe(host);
  const mo = new MutationObserver(() => {
    invalidate();
    if (!host.matches(':hover') && !pressed) goTo(resting());
  });
  mo.observe(host, { subtree: true, childList: true, attributes: true, attributeFilter: ['aria-current', 'aria-pressed'] });
  window.addEventListener('scroll', onScroll, { capture: true, passive: true });
  window.addEventListener('resize', reflow);

  // The mobile menu's rows slide in after it mounts: place the resting pill again once they have landed
  const settle = globalThis.setTimeout(() => { if (!pressed && !host.matches(':hover')) reflow(); }, 850);
  // ...and again as each row's entrance animation ends (kd-menu-in), which also covers touch screens,
  // where a stale :hover can block the timer above
  const onAnimEnd = (e: AnimationEvent) => { if (e.target !== pill && !pressed) reflow(); };
  host.addEventListener('animationend', onAnimEnd);

  // Build each link's filter ahead of time, one per idle moment, so the first hover does no work
  let warm = 0;
  if (optics && !still) {
    const queue = items().slice();
    const idle = (cb: () => void) => ('requestIdleCallback' in window ? window.requestIdleCallback(cb, { timeout: 1500 }) : globalThis.setTimeout(cb, 120) as unknown as number);
    const next = () => {
      const a = queue.shift();
      if (!a || !a.isConnected) return;
      const b = box(a);
      const { W, H } = lensSize(b.len, b.thick);
      filterFor(W, H);
      if (queue.length) warm = idle(next);
    };
    warm = idle(next);
  }

  attached.add(host);
  host.__lens = () => {
    attached.delete(host);
    cancelAnimationFrame(raf);
    if ('cancelIdleCallback' in window) window.cancelIdleCallback(warm);
    else globalThis.clearTimeout(warm);
    window.removeEventListener('scroll', onScroll, { capture: true });
    window.removeEventListener('resize', reflow);
    ro.disconnect();
    mo.disconnect();
    host.removeEventListener('pointerenter', onEnter);
    host.removeEventListener('pointerover', onOver);
    globalThis.clearTimeout(settle);
    host.removeEventListener('animationend', onAnimEnd);
    host.removeEventListener('pointerleave', onLeave);
    host.removeEventListener('pointerdown', onDown);
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('pointerup', onUp);
    host.removeEventListener('touchmove', onTouchMove);
    host.removeEventListener('touchend', onTouchEnd);
    host.removeEventListener('touchcancel', onTouchEnd);
    host.removeEventListener('focusin', onFocus);
    host.removeEventListener('focusout', onBlur);
    pill.remove();
    lens.remove();
    svg.remove();
    host.classList.remove('kd-lens-host');
    delete host.__lens;
  };
}

export function NavLens() {
  useEffect(() => {
    const root = document.documentElement;
    // Touch screens get the resting pill only: the floating lens is fixed on <body>, so while the mobile menu
    // animated it was measured off its row, and on a tap that navigated it stayed on the next page as a bar
    const touch = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
    const still = touch || window.matchMedia('(prefers-reduced-motion: reduce)').matches || root.dataset.motion === 'reduce';
    // Refraction (an SVG displacement filter as backdrop-filter, Chromium only) is off everywhere: it bent and
    // colour-fringed the labels under the lens and cost a filter pass on every frame of its movement.
    // Every browser now gets the clear glass drop (kd-lens--plain). The optics code stays for a later try.
    const optics = false;
    const scan = () => {
      // A group that left the page (the mobile menu closed) takes its lens with it
      for (const h of Array.from(attached)) if (!h.isConnected) h.__lens?.();
      for (const g of GROUPS) document.querySelectorAll<Host>(g.host).forEach((h) => attach(h, g.items, g.axis, still, optics));
    };
    scan();
    // The mobile menu and the accessibility panel mount and unmount; attach to their groups when they appear
    const mo = new MutationObserver(scan);
    for (const el of document.querySelectorAll('header, .kd-a11y-fab')) mo.observe(el, { childList: true, subtree: true });
    return () => {
      mo.disconnect();
      for (const h of Array.from(attached)) h.__lens?.();
    };
  }, []);
  return null;
}

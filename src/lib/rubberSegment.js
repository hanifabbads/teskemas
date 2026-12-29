import { prefersReducedMotion } from './format';

export function mountRubberSegment(track, { radius, index, pick }) {
  if (!track) return { sync: () => {}, stop: () => {} };
  let alive = true;
  const reduce = prefersReducedMotion;
    const RADIUS = radius, INSET = 5, STRETCH = 100, SQUASH = 3, GLIDE = 75;
    const DILATE = 190, HANDOFF = 105, FLICK = 110, DEADZONE = 4, SLOP = 10, RUBBER = 0.55;
    const thumb = track.querySelector('.rubber-segment__thumb');
    const items = () => [...track.querySelectorAll('[role="radio"]')];
    const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
    const rubber = (over, dim) => (over * dim * RUBBER) / (dim + RUBBER * Math.abs(over));
    const project = (v) => { const d = 1 - 0.1 * Math.pow(0.05, GLIDE / 100); return ((v / 1000) * d) / (1 - d); };
    const velocityOf = (hist, now) => {
      const recent = hist.filter(([t]) => now - t <= 100);
      if (recent.length < 2) return 0;
      const [t0, x0] = recent[0], [t1, x1] = recent[recent.length - 1];
      return t1 - t0 >= 8 ? ((x1 - x0) / (t1 - t0)) * 1000 : 0;
    };
    // Kurva sama dengan library motion: easeOut (0.23, 1, 0.32, 1) dan pegas berbasis durasi.
    const easeOut = (p) => {
      let lo = 0, hi = 1, u = p;
      for (let i = 0; i < 24; i++) { u = (lo + hi) / 2; const x = 3 * (1 - u) * (1 - u) * u * 0.23 + 3 * (1 - u) * u * u * 0.32 + u * u * u; if (x < p) lo = u; else hi = u; }
      return 3 * (1 - u) * (1 - u) * u + 3 * (1 - u) * u * u + u * u * u;
    };
    const spring = (seconds, bounce) => {
      const z = 1 - bounce;
      const rest = (w) => z < 1 ? (z / Math.sqrt(1 - z * z)) * Math.exp(-z * w * seconds) : Math.exp(-w * seconds) * (w * seconds + 1);
      let lo = 0, hi = 60 / seconds;
      for (let i = 0; i < 50; i++) { const mid = (lo + hi) / 2; if (rest(mid) > 0.001) lo = mid; else hi = mid; }
      const w = hi, wd = w * Math.sqrt(1 - z * z);
      return (p) => { const t = p * seconds; return z < 1 ? 1 - Math.exp(-z * w * t) * (((z * w) / wd) * Math.sin(wd * t) + Math.cos(wd * t)) : 1 - Math.exp(-w * t) * (1 + w * t); };
    };
    const SPRING_UI = [300, spring(0.3, 0)], SPRING_MOMENTUM = [400, spring(0.4, 0.2)], SPRING_RELAX = [160, spring(0.16, 0)];

    let slots = [], left = 0, scale = 1, width = 0, committed = index(), handoff = 0, drag = null, gen = 0, raf = 0;
    const L = { x: 0, anim: null }, R = { x: 0, anim: null };
    const paint = () => { thumb.style.clipPath = `inset(0 ${Math.max(0, width - R.x)}px 0 ${Math.max(0, L.x)}px round ${RADIUS - INSET}px)`; };
    const frame = (now) => {
      raf = 0;
      [L, R].forEach((edge) => {
        const a = edge.anim;
        if (!a) return;
        if (a.start === null) a.start = now;
        const p = clamp((now - a.start) / a.ms, 0, 1);
        edge.x = p >= 1 ? a.to : a.from + (a.to - a.from) * a.curve(p);
        if (p >= 1) { edge.anim = null; if (a.done) a.done(); }
      });
      paint();
      if ((L.anim || R.anim) && !raf) raf = requestAnimationFrame(frame);
    };
    const move = (edge, to, [ms, curve], done) => { edge.anim = { from: edge.x, to, ms, curve, done, start: null }; if (!raf) raf = requestAnimationFrame(frame); };
    const place = (l, r) => { L.anim = R.anim = null; L.x = l; R.x = r; paint(); };
    const jumpTo = (i) => { const s = slots[i]; if (!s) return; clearTimeout(handoff); gen += 1; place(s.l, s.r); };
    const box = () => { const rect = track.getBoundingClientRect(); scale = rect.width / track.offsetWidth || 1; left = rect.left; return rect; };
    const measure = () => {
      const rect = box();
      slots = items().map((el) => { const r = el.getBoundingClientRect(); return { l: (r.left - rect.left) / scale - INSET, r: (r.right - rect.left) / scale - INSET }; });
      width = rect.width / scale - INSET * 2;
      jumpTo(committed);
    };
    const commit = (i) => { const changed = i !== index(); committed = i; if (changed) pick(i); };
    const land = (to, flick, withSquash) => {
      const b = slots[to];
      if (!b) return;
      const g = ++gen;
      const dir = Math.sign((b.l + b.r) / 2 - (L.x + R.x) / 2) || 1;
      const [lead, leadTo, trail, trailTo] = dir > 0 ? [R, b.r, L, b.l] : [L, b.l, R, b.r];
      move(lead, leadTo, flick ? SPRING_MOMENTUM : SPRING_UI);
      if (!withSquash) { move(trail, trailTo, SPRING_UI); return; }
      move(trail, trailTo + dir * SQUASH, SPRING_UI, () => { if (gen === g) move(trail, trailTo, SPRING_RELAX); });
    };
    const travel = (from, to) => {
      const a = slots[from], b = slots[to];
      if (!a || !b) return;
      if (reduce()) { jumpTo(to); return; }
      clearTimeout(handoff);
      gen += 1;
      const u = STRETCH / (100 * Math.sqrt(Math.abs(to - from) || 1));
      move(L, b.l + (Math.min(a.l, b.l) - b.l) * u, [DILATE, easeOut]);
      move(R, b.r + (Math.max(a.r, b.r) - b.r) * u, [DILATE, easeOut]);
      handoff = setTimeout(() => land(to, false, true), HANDOFF);
    };
    const localX = (e) => (e.clientX - left) / scale - INSET;
    const slotOf = (e) => items().indexOf(e.target.closest('[role="radio"]'));
    const onDown = (e) => {
      const i = slotOf(e);
      if (i < 0 || drag || e.button !== 0) return;
      box();
      const el = items()[i];
      try { el.setPointerCapture(e.pointerId); } catch {}
      const x = localX(e), onThumb = x >= L.x && x <= R.x;
      drag = { id: e.pointerId, x0: x, slot: i, el, onThumb, live: false, offset: 0, w: 0, hist: [[e.timeStamp, x]] };
      if (onThumb) { clearTimeout(handoff); gen += 1; L.anim = R.anim = null; }
      else if (!reduce()) el.dataset.pressed = '';
    };
    const onMove = (e) => {
      const d = drag;
      if (!d || e.pointerId !== d.id || !d.onThumb) return;
      const x = localX(e);
      d.hist.push([e.timeStamp, x]);
      if (d.hist.length > 8) d.hist.shift();
      if (!d.live) {
        if (Math.abs(x - d.x0) < DEADZONE) return;
        d.live = true; d.offset = d.x0 - L.x; d.w = R.x - L.x; track.dataset.held = '';
      }
      const l = x - d.offset, maxL = width - d.w;
      if (reduce()) { const c = clamp(l, 0, maxL); place(c, c + d.w); }
      else if (l < 0) place(0, d.w - rubber(-l, d.w));
      else if (l > maxL) place(maxL + rubber(l - maxL, d.w), width);
      else place(l, l + d.w);
    };
    const release = () => { const d = drag; drag = null; delete track.dataset.held; delete d.el.dataset.pressed; return d; };
    const settle = () => { if (reduce()) jumpTo(committed); else land(committed, false, false); };
    const onUp = (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      const d = release(), x = localX(e);
      if (!d.live) {
        if (Math.abs(x - d.x0) <= SLOP && d.slot !== committed) { const from = committed; commit(d.slot); travel(from, d.slot); }
        else if (d.onThumb) settle();
        return;
      }
      const v = velocityOf(d.hist, e.timeStamp), flick = Math.abs(v) > FLICK, aim = (L.x + R.x) / 2 + project(v);
      let to = slots.reduce((best, s, i) => Math.abs((s.l + s.r) / 2 - aim) < Math.abs((slots[best].l + slots[best].r) / 2 - aim) ? i : best, 0);
      if (flick && to === committed) to = clamp(to + Math.sign(v), 0, slots.length - 1);
      commit(to);
      if (reduce()) jumpTo(to); else land(to, flick, flick);
    };
    const onCancel = (e) => { if (!drag || e.pointerId !== drag.id) return; if (release().onThumb) settle(); };
    const go = (next) => { const from = committed; if (next === from) return; commit(next); travel(from, next); const el = items()[next]; if (el) el.focus(); };
    const onKey = (e) => {
      const last = slots.length - 1;
      const next = { ArrowRight: committed + 1, ArrowDown: committed + 1, ArrowLeft: committed - 1, ArrowUp: committed - 1, Home: 0, End: last }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      go(clamp(next, 0, last));
    };
    const onClick = (e) => { const i = slotOf(e); if (e.detail === 0 && i >= 0) go(i); };
    const events = [['pointerdown', onDown], ['pointermove', onMove], ['pointerup', onUp], ['pointercancel', onCancel], ['lostpointercapture', onCancel], ['keydown', onKey], ['click', onClick]];
    events.forEach(([name, fn]) => track.addEventListener(name, fn));
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    if (document.fonts) document.fonts.ready.then(() => { if (alive) measure(); });
    // sync: pilihan diubah dari luar, misalnya lewat button "Kembali ke angka awal".
    const sync = (i) => { if (i === committed) return; const from = committed; committed = i; travel(from, i); };
    measure();
    return { sync, stop: () => { alive = false; clearTimeout(handoff); cancelAnimationFrame(raf); observer.disconnect(); events.forEach(([name, fn]) => track.removeEventListener(name, fn)); } };
}

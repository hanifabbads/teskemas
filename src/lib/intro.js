import { prefersReducedMotion } from './format';

export function createIntro(root, done) {
  const reduce = prefersReducedMotion;
    const el = root.querySelector('[data-intro]'), hero = root.querySelector('[data-hero]'), view = document.documentElement;
    if (!el || !hero || !el.animate) return null;
    const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
    // Kanvas editor (sangat tinggi), gerakan dikurangi, atau pengunjung menuju bagian lain: langsung ke halaman.
    if (view.clientHeight > 1700 || window.scrollY > 4 || (target && target.id !== 'top') || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return null;

    const $ = (name) => el.querySelector(`[data-intro-${name}]`);
    const logo = $('logo'), mark = $('mark'), page = $('page'), frame = $('frame'), sweep = $('sweep'), letters = [...$('word').children];
    const OUT = 'cubic-bezier(.22,1,.36,1)', IN_OUT = 'cubic-bezier(.76,0,.24,1)', SMOOTH = 'cubic-bezier(.5,0,0,1)';
    const move = (x, y) => `translate(${x}px,${y}px)`;
    const play = (node, frames, duration, delay = 0, easing = OUT) => node.animate(frames, { duration, delay, easing, fill: 'both' });
    let over = false, timer = 0;

    const close = () => {
      clearTimeout(timer);
      el.getAnimations({ subtree: true }).forEach((a) => a.cancel());
      el.classList.remove('on'); el.style.pointerEvents = ''; frame.replaceChildren();
    };
    const EVENTS = ['wheel', 'touchmove', 'pointerdown', 'keydown'];
    const finish = () => {
      if (over) return;
      over = true; EVENTS.forEach((name) => window.removeEventListener(name, finish));
      done();
      el.style.pointerEvents = 'none';
      play(el, [{ opacity: 1 }, { opacity: 0 }], 240, 0, 'ease-out').finished.then(() => { close(); el.style.pointerEvents = ''; }, () => {});
    };

    const open = () => {
      if (over) return;
      const scene = hero.parentNode.cloneNode(false), copy = hero.cloneNode(true);
      scene.removeAttribute('data-scene'); copy.removeAttribute('aria-labelledby');
      copy.querySelectorAll('[id]').forEach((n) => n.removeAttribute('id'));
      copy.querySelectorAll('canvas,[data-hero-dots]').forEach((n) => n.remove());
      scene.append(copy); frame.inert = true; frame.replaceChildren(scene);
      // Layar logo memudar, gradient gelap menyapu dari bawah ke atas, hero menyusul di belakangnya dengan easing Smooth dari desain.
      play(logo, [{ opacity: 1, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(.94)' }], 320, 0, 'ease-in');
      play(page, [{ opacity: 1 }, { opacity: 0 }], 520, 240, 'ease-in-out');
      play(sweep, [{ transform: 'translateY(46%)' }, { transform: 'translateY(-100%)' }], 1400, 60, SMOOTH);
      play(frame, [{ opacity: 0 }, { opacity: 1 }], 640, 440, 'ease-out');
      play(copy.querySelector('.hcopy'), [{ transform: 'translateY(90px)' }, { transform: 'translateY(0px)' }], 1100, 260, SMOOTH);
      const grow = play(copy.querySelector('.hpack'), [{ transform: 'translateY(24vh) scale(.9)' }, { transform: 'translateY(0vh) scale(1)' }], 1200, 280, SMOOTH);
      grow.finished.then(finish, () => {});
    };

    el.classList.add('on');
    // Tiga sisi kubus datang dari tiga arah, lalu bergeser memberi tempat untuk nama.
    [[0, -90], [-78, 45], [78, 45]].forEach(([x, y], i) => play(mark.children[i], [{ opacity: 0, transform: move(x, y) }, { opacity: 1, transform: move(0, 0) }], 520, 60 + i * 60));
    play(mark, [{ transform: move(340, 0) }, { transform: move(0, 0) }], 600, 430, IN_OUT);
    const typed = letters.map((n, i) => play(n, [{ opacity: 0, transform: move(-18, 0) }, { opacity: 1, transform: move(0, 0) }], 360, 810 + i * 28));
    // Hero baru dimunculkan setelah gambar kemasan siap, paling lama 2,5 detik.
    const ready = Promise.all([...hero.querySelectorAll('img')].map((n) => (n.decode ? n.decode().catch(() => {}) : null)).concat(document.fonts ? document.fonts.ready : []));
    const limit = new Promise((resolve) => { timer = setTimeout(resolve, 2500); });
    Promise.all([typed[typed.length - 1].finished, Promise.race([ready, limit])]).then(open, () => {});
    // Pengunjung yang langsung scroll, mengetuk, atau menekan tombol tidak perlu menunggu.
    EVENTS.forEach((name) => window.addEventListener(name, finish, { passive: true }));

    return () => { over = true; EVENTS.forEach((name) => window.removeEventListener(name, finish)); close(); };
}

export function createReveal(root, landed) {
  const reduce = prefersReducedMotion;
    const ITEMS = [
      'header > .wrap > div', '[data-copy]', '.hpack',
      '#harga .pk-h > *', '.pkc', '.pkn',
      '#masalah-title', '.t-prob', '.cost', '.t-costh', '.t-ctl', '.t-out',
      '#siapa-title', '#siapa-title + div', '.t-role',
      '#suara .pk-h > *', '.fbg', '.fbc', '.fbi',
      '#faq-title', '.faqi',
      '.cta', '.ctah', '.ctad', '.ctas',
    ].join(',');
    const STEP = 120, MAX_DELAY = 960;
    const tall = document.documentElement.clientHeight > 1700; // kanvas editor menampilkan seluruh halaman sekaligus
    if (tall || typeof IntersectionObserver === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
    const items = [...root.querySelectorAll(ITEMS)].filter((el) => !(landed && el.closest('[data-hero]'))); // setelah pembuka, isi hero sudah tampil
    const running = [];
    let next = 0;
    const observer = new IntersectionObserver((entries) => {
      const now = performance.now();
      entries.filter((e) => e.isIntersecting || e.boundingClientRect.top < 0).forEach(({ target }) => {
        observer.unobserve(target);
        next = Math.max(now, Math.min(next, now + MAX_DELAY));
        // Kemasan hero hanya memudar: posisinya sedang diukur oleh HeroScene.
        const from = target.matches('.hpack') ? { opacity: 0 } : { opacity: 0, translate: '0 40px' };
        running.push(target.animate([from, {}], { duration: 800, delay: next - now, easing: 'cubic-bezier(.215,.61,.355,1)', fill: 'backwards' }));
        target.classList.remove('rvw');
        next += STEP;
      });
    }, { threshold: 0.01, rootMargin: '0px 0px -2% 0px' });
    items.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.bottom < 0) return; // elemen di atas viewport tidak boleh terjebak tersembunyi
      el.classList.add('rvw');
      observer.observe(el);
    });
    return () => { observer.disconnect(); running.forEach((a) => a.cancel()); items.forEach((el) => el.classList.remove('rvw')); };
}

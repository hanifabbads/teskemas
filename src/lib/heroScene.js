export function mountHeroScene(root) {
  if (!root) return () => {};
  let stopScene = () => {};
    function createHeroScene(root) {
      const scene = root.querySelector('[data-scene]');
      if (!scene) return null;
      const $ = (s) => scene.querySelector(s);
      const hero = $('[data-hero]'), dots = $('[data-hero-dots]'), sky = $('[data-hero-sky]'), sides = [...scene.querySelectorAll('[data-side]')], pouch = $('[data-pouch]'), img = $('[data-pouch-img]');
      const canvas = $('[data-pouch-canvas]'), next = $('[data-next]');
      const copy = [...scene.querySelectorAll('[data-copy]')], nextItems = [...scene.querySelectorAll('[data-next-item]')];
      const row = $('[data-how-row]'), list = $('[data-steps]');
      const steps = [...scene.querySelectorAll('[data-step]')], views = [...scene.querySelectorAll('[data-view]')], anchors = [...scene.querySelectorAll('[data-anchor]')];
      const ctx = canvas && canvas.getContext('2d');
      if (!hero || !pouch || !img || !next || !row || !ctx) return null;

      // Koordinat dalam piksel gambar kemasan (1024 x 1536). TEAR = tinggi tear notch.
      const W = 1024, H = 1536, TEAR = 270, TOP = 178, L = 84, R = 938, SEAL_L = 152, SEAL_R = 877, WARP = 470;
      const EDGE_L = 99, EDGE_R = 922; // tepi badan persis di tinggi notch
      const PAD_X = 60, PAD_T = 340, SAG = 66, BACK = 18, LAP = 14; // LAP: tumpang tindih canvas dan gambar supaya tidak ada garis sambungan
      const clamp = (v) => Math.min(1, Math.max(0, v));
      const ease = (p, a, b) => { const x = clamp((p - a) / (b - a)); return x * x * (3 - 2 * x); };
      const mix = (a, b, x) => a + (b - a) * x;
      const jag = (x) => Math.sin(x * 0.21) * 0.5 + Math.sin(x * 0.083 + 2) * 0.8 + Math.sin(x * 0.031) * 0.9;
      canvas.width = W + PAD_X * 2; canvas.height = PAD_T + WARP + LAP;

      let dark = null, layout = null, live = false, lastKey = '';
      // Salinan gambar yang digelapkan, untuk bagian dalam pouch dan sisi strip yang melengkung.
      const prepare = () => {
        if (dark || !img.complete || !img.naturalWidth) return Boolean(dark);
        dark = document.createElement('canvas'); dark.width = W; dark.height = WARP;
        const d = dark.getContext('2d');
        d.drawImage(img, 0, 0, W, WARP, 0, 0, W, WARP);
        d.globalCompositeOperation = 'source-atop'; d.fillStyle = 'rgba(58,68,88,.42)'; d.fillRect(0, 0, W, WARP);
        return true;
      };

      const drawStrip = (t, f, flat) => {
        const front = mix(R + 4, L - 4, t), step = 6;
        if (front > L) ctx.drawImage(img, 0, 0, front, TEAR, 0, 0, front, TEAR);
        if (t <= 0) return;
        ctx.save();
        const cx = (L + R) / 2;
        ctx.translate(cx, TEAR + 3 * f); ctx.scale(1 - 0.02 * f, 1 - 0.26 * f); ctx.translate(-cx, -TEAR);
        const bend = 0.36 * ease(t, 0, 0.5) * (1 - flat), start = Math.max(front, L - 4);
        let x = start, y = TEAR;
        for (let s = 0; start + s < R + 2; s += step) {
          const a = -bend * ease(s, 0, 520), sx = start + s, w = Math.min(step + 1.5, W - sx), cut = TEAR + jag(sx) * Math.min(1, s / 30);
          ctx.save(); ctx.translate(x, y); ctx.rotate(a);
          ctx.drawImage(img, sx, TOP - 4, w, cut - TOP + 4, 0, TOP - 4 - TEAR, w, cut - TOP + 4);
          const shade = Math.min(0.5, -a * 0.75 + 0.34 * f);
          if (shade > 0.01) { ctx.globalAlpha = shade; ctx.drawImage(dark, sx, TOP - 4, w, cut - TOP + 4, 0, TOP - 4 - TEAR, w, cut - TOP + 4); ctx.globalAlpha = 1; }
          if (sx > EDGE_L && sx < EDGE_R - step) { ctx.fillStyle = 'rgba(255,255,255,.95)'; ctx.fillRect(0, cut - TEAR - 2.4, w, 2.4); }
          ctx.restore();
          x += Math.cos(a) * step; y += Math.sin(a) * step;
        }
        ctx.restore();
      };

      const draw = (t, m, f, flat) => {
        const key = [t, m, f, flat].map((n) => n.toFixed(4)).join('|');
        if (key === lastKey) return;
        lastKey = key;
        ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, canvas.width, canvas.height); ctx.translate(PAD_X, PAD_T);
        const front = mix(R + 4, L - 4, t);
        const torn = (x) => clamp((x - front) / 90);
        const arch = (x) => { const u = clamp((x - SEAL_L) / (SEAL_R - SEAL_L)); return Math.pow(Math.sin(Math.PI * u), 0.8); };
        const open = (x) => (0.13 * Math.min(1, t * 2) + 0.87 * m) * arch(x) * torn(x);
        const lip = (x) => TEAR + SAG * open(x) + jag(x + 40) * torn(x);
        const back = (x) => TEAR - BACK * open(x) + jag(x * 1.3) * 0.7 * torn(x);

        drawStrip(t, f, flat);

        // Bagian dalam: panel belakang (dengan jalur zipper-nya) yang makin gelap ke bawah.
        ctx.save(); ctx.beginPath(); ctx.moveTo(SEAL_L, TEAR);
        for (let x = SEAL_L; x <= SEAL_R; x += 3) ctx.lineTo(x, back(x));
        for (let x = SEAL_R; x >= SEAL_L; x -= 3) ctx.lineTo(x, lip(x) + 3);
        ctx.closePath(); ctx.clip();
        ctx.drawImage(dark, SEAL_L, TEAR, SEAL_R - SEAL_L, 110, SEAL_L, TEAR - BACK * m, SEAL_R - SEAL_L, 110);
        const depth = ctx.createLinearGradient(0, TEAR - BACK, 0, TEAR + SAG);
        depth.addColorStop(0, 'rgba(24,32,48,.1)'); depth.addColorStop(1, 'rgba(24,32,48,.72)');
        ctx.fillStyle = depth; ctx.fillRect(SEAL_L, TEAR - BACK - 6, SEAL_R - SEAL_L, SAG + BACK + 16);
        const side = ctx.createLinearGradient(SEAL_L, 0, SEAL_R, 0);
        side.addColorStop(0, 'rgba(24,32,48,.45)'); side.addColorStop(0.16, 'rgba(24,32,48,0)'); side.addColorStop(0.84, 'rgba(24,32,48,0)'); side.addColorStop(1, 'rgba(24,32,48,.45)');
        ctx.fillStyle = side; ctx.fillRect(SEAL_L, TEAR - BACK - 6, SEAL_R - SEAL_L, SAG + BACK + 16);
        ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 2.5; ctx.beginPath();
        for (let x = Math.max(front, SEAL_L); x <= SEAL_R; x += 3) ctx.lineTo(x, back(x) + 1);
        ctx.stroke(); ctx.restore();

        // Badan depan: hanya area zipper (di atas logo) yang melentur mengikuti bibir pouch.
        ctx.save(); ctx.beginPath(); ctx.moveTo(0, WARP + LAP); ctx.lineTo(0, TEAR);
        for (let x = 0; x <= W; x += 2) ctx.lineTo(x, lip(x));
        ctx.lineTo(W, WARP + LAP); ctx.closePath(); ctx.clip();
        for (let x = 0; x < W; x += 3) {
          const sag = SAG * open(x + 1.5), from = TEAR - 4;
          ctx.drawImage(img, x, from, 3, WARP - from, x, from + sag, 3, WARP - from - sag);
        }
        ctx.drawImage(img, 0, WARP, W, LAP, 0, WARP, W, LAP);
        if (m > 0) {
          const roll = ctx.createLinearGradient(0, TEAR, 0, TEAR + 84);
          roll.addColorStop(0, `rgba(30,40,62,${0.18 * m})`); roll.addColorStop(1, 'rgba(30,40,62,0)');
          ctx.globalCompositeOperation = 'source-atop'; ctx.fillStyle = roll;
          for (let x = SEAL_L; x < SEAL_R; x += 3) {
            ctx.save(); ctx.globalAlpha = arch(x + 1.5); ctx.translate(0, SAG * open(x + 1.5)); ctx.fillRect(x, TEAR - 6, 3, 92); ctx.restore();
          }
          ctx.globalCompositeOperation = 'source-over';
        }
        ctx.restore();
        ctx.strokeStyle = 'rgba(255,255,255,.96)'; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.beginPath();
        for (let x = Math.max(front, EDGE_L); x <= EDGE_R; x += 3) ctx.lineTo(x, lip(x) + 1);
        ctx.stroke();
      };

      // Gerakan di dalam panel demo, ditulis di HTML sebagai data-k="jenis:mulai:selesai:nilai" (0 sampai 1 per langkah).
      const keys = views.map((view) => [...view.querySelectorAll('[data-k]')].map((el) => {
        const [fx, from, to, value = ''] = el.dataset.k.split(':');
        return { el, fx, from: Number(from), to: Number(to), n: value.split(',').map(Number), text: el.textContent };
      }));
      const play = (i, q) => keys[i].forEach(({ el, fx, from, to, n, text }) => {
        const x = ease(q, from, to), left = 1 - x;
        if (fx === 'bar') el.style.transform = `scaleX(${x})`;
        else if (fx === 'wipe') el.style.clipPath = left ? `inset(0 ${100 * left}% 0 0)` : '';
        else if (fx === 'sweep' || fx === 'slide') el.style.transform = left ? `translateX(${(fx === 'sweep' ? -100 : n[0]) * left}%)` : '';
        else if (fx === 'out') el.style.opacity = left;
        else if (fx === 'num') { const v = String(Math.round(mix(n[0], n[1], x))); if (el.textContent !== v) el.textContent = v; }
        else if (fx === 'type') { const v = text.slice(0, Math.round(text.length * clamp((q - from) / (to - from)))); if (el.textContent !== v) el.textContent = v; }
        else {
          el.style.opacity = fx === 'from' ? Math.min(1, clamp((q - from) / (to - from)) * 2 + (el.classList.contains('q') ? 1 : 0)) : x;
          if (fx === 'up') el.style.transform = left ? `translateY(${20 * left}px)` : '';
          if (fx === 'pop') el.style.transform = left ? `scale(${0.5 + 0.5 * x})` : '';
          if (fx === 'from') el.style.transform = left ? `translate(${n[0] * left}cqw,${n[1] * left}cqh) rotate(${n[2] * left}deg)` : '';
        }
      });
      // Tampilan statis (canvas, reduced motion, layar sangat pendek): semua gerakan di keadaan akhir, langkah dipilih dengan klik.
      const tabs = [...scene.querySelectorAll('[data-nav]')];
      const tab = (i) => tabs.forEach((el, k) => el.classList.toggle('on', k === (i < 2 ? 0 : i < 4 ? 1 : 2)));
      let picked = 0;
      const choose = (i) => { picked = i; tab(i); steps.forEach((el, k) => { el.classList.toggle('on', k === i); }); views.forEach((el, k) => { el.classList.toggle('on', k === i); }); };
      const onStep = (e) => {
        const i = steps.findIndex((el) => el.contains(e.target));
        if (live || i < 0) return;
        e.preventDefault(); choose(i);
      };
      list.addEventListener('click', onStep);

      // Ukur posisi diam sekali per perubahan ukuran layar, bukan di setiap frame.
      const measure = () => {
        const vh = root.ownerDocument.documentElement.clientHeight, vw = hero.clientWidth;
        const phoneVw = vw < 735;
        live = vh >= (phoneVw ? 480 : 520) && vh <= 1700 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        scene.classList.toggle('live', live);
        lastKey = '';
        [...copy, ...nextItems, pouch, ...sides, dots, sky, row, list, ...steps, ...views].forEach((el) => { el.style.cssText = ''; });
        keys.flat().forEach(({ el, fx, text }) => { if (fx === 'num' || fx === 'type') el.textContent = text; else { el.style.opacity = ''; el.style.transform = ''; el.style.clipPath = ''; } });
        img.style.clipPath = ''; canvas.style.visibility = 'hidden'; next.style.cssText = '';
        anchors.forEach((el) => { el.style.top = ''; });
        choose(live ? 0 : picked);
        if (!live) { layout = null; return false; }

        // Cara Kerja: ukuran Figma (134 + 120 + 90 + 546) di layar 1024px, lalu merapat di layar yang lebih pendek.
        const wide = vw >= 1069, phone = vw < 735, nav = 102, titleH = nextItems[0].offsetHeight;
        let top, gap, panel, lift = 0;
        // Daftar langkah hanya setinggi tiga langkah di desktop, di mobile & tablet satu langkah. Jarak antar langkah dibuat sama supaya geserannya rata.
        const one = !wide;
        const space = wide ? 28 : phone ? 8 : 16, slot = Math.max(...steps.map((el) => el.offsetHeight)) + space;
        list.style.setProperty('--sh3', `${slot * (one ? 1 : 3) - space}px`);
        // Area pudar ada di luar tiga langkah, jadi teks yang sedang diam tetap jelas.
        list.style.setProperty('--fd', `${wide ? 40 : phone ? 12 : 24}px`);
        if (wide) {
          top = vh >= 1024 ? 134 + (vh - 1024) / 2 : Math.max(118, 134 - (1024 - vh) / 2);
          gap = Math.min(90, Math.max(32, vh - top - titleH - 400 - 24)); // jarak judul ke isi 90px selama panel masih muat
          panel = Math.min(546, vh - top - titleH - gap - 24);
          if (panel < 400) { panel = Math.min(546, vh - nav - 44); lift = top + titleH + gap - (nav + (vh - nav - panel) / 2); }
        } else {
          const mNav = phone ? 84 : nav;
          const below = list.offsetHeight + 2 * parseFloat(getComputedStyle(list).marginTop) + (phone ? 20 : 32) + (phone ? 16 : 20), cap = phone ? 520 : 546;
          if (phone) {
            top = Math.max(92, Math.min(116, Math.round(vh * 0.14)));
            gap = Math.min(36, Math.max(20, Math.round((vh - 580) * 0.08 + 20)));
            panel = Math.min(cap, vh - top - titleH - gap - below);
            if (panel < 320) {
              gap = 18;
              panel = Math.min(cap, vh - top - titleH - gap - below);
            }
            if (panel < 290) {
              panel = Math.max(260, Math.min(cap, vh - mNav - 12 - below));
              lift = top + titleH + gap - mNav - 12;
            } else if (panel === cap) {
              top += Math.min(36, (vh - top - titleH - gap - below - panel) / 2);
            }
          } else {
            top = 118;
            gap = Math.min(90, Math.max(32, vh - top - titleH - below - cap));
            panel = Math.min(cap, vh - top - titleH - gap - below);
            if (panel < 310) { panel = Math.max(250, Math.min(cap, vh - nav - 12 - below)); lift = top + titleH + gap - nav - 12; }
            else if (panel === cap) top += Math.min(40, (vh - top - titleH - gap - below - panel) / 2);
          }
        }
        next.style.setProperty('--t', `${top}px`); next.style.setProperty('--g', `${gap}px`); next.style.setProperty('--ph', `${panel}px`);

        const h = hero.getBoundingClientRect(), b = pouch.getBoundingClientRect(), k = b.width / W;
        const zoom = wide ? 1.3 : phone ? 1.31 : 1.24, notch = b.top - h.top + TEAR * k;
        const heroLen = vh * (phone ? 2.2 : 2.6), stepLen = phone ? Math.max(vh * 1.3, 950) : Math.max(vh * 1.6, 1300), leave = heroLen * 0.8;
        // Judul lebih dulu, isinya menyusul 0,25 layar kemudian (kira-kira 0,6 detik pada kecepatan scroll biasa).
        // Di layar pendek judul diberi waktu tampil dulu sebelum digantikan isinya.
        const titleAt = leave + vh * 0.92, rowAt = titleAt + vh * (lift ? 0.7 : 0.25), start = rowAt + vh * 0.3;
        scene.style.setProperty('--scene-vh', `${vh}px`);
        scene.style.setProperty('--len', ((start + stepLen * steps.length) / vh + 1.15).toFixed(3));
        layout = { vh, vw, slot, one, zoom, lift, heroLen, stepLen, leave, titleAt, rowAt, start, dx: vw / 2 - (b.left - h.left + b.width / 2), up: vh * 0.46 - notch };
        anchors.forEach((el) => { const n = Number(el.dataset.anchor); el.style.top = `${Math.round(start + stepLen * (n ? n - 0.45 : 0.04))}px`; });
        return true;
      };

      // y = jarak scroll dari awal adegan, dalam piksel.
      const render = (y) => {
        if (!layout) return;
        const p = clamp(y / layout.heroLen), { vh } = layout;
        copy.forEach((el) => {
          const [a, b] = { cta: [0.05, 0.16], desc: [0.07, 0.22], title: [0.1, 0.3] }[el.dataset.copy], o = ease(p, a, b);
          el.style.opacity = 1 - o; el.style.transform = o ? `translate3d(0,${-28 * o}px,0)` : ''; el.style.visibility = o >= 1 ? 'hidden' : '';
        });
        // Masuk ke Cara Kerja: kemasan terbuka di-zoom ke arah mulutnya, lalu memudar. Setelah jeda kosong singkat, judul masuk.
        const into = clamp((y - layout.leave) / (vh * 0.8)), dive = into * into * (1.6 - 0.6 * into), leave = ease(y, layout.leave + vh * 0.38, layout.leave + vh * 0.8), enter = ease(y, layout.rowAt, layout.rowAt + vh * 0.35);
        const z = ease(p, 0.05, 0.42), s = (mix(1, layout.zoom, z) + 0.04 * ease(p, 0.42, 0.8)) * (1 + 1.3 * dive);
        const shift = layout.up * ease(p, 0.1, 0.42) - vh * 0.03 * dive;
        pouch.style.transform = p > 0 ? `translate3d(${layout.dx * z}px,${shift}px,0) scale(${s})` : '';
        pouch.style.opacity = leave ? 1 - leave : ''; pouch.style.visibility = leave >= 1 ? 'hidden' : '';
        // Dua kemasan samping turun dan memudar selama kemasan utama membesar sampai mulai terbuka.
        const fall = ease(p, 0.05, 0.62), gone = ease(p, 0.12, 0.46);
        sides.forEach((el) => {
          el.style.transform = fall ? `translate3d(0,${vh * 0.5 * fall}px,0)` : ''; el.style.opacity = gone ? 1 - gone : ''; el.style.visibility = gone >= 1 ? 'hidden' : '';
        });
        // Titik-titik dan gradient latar hilang bersama kemasan. display none juga menghentikan gambar ulangnya selama Cara Kerja.
        const calm = ease(y, layout.leave + vh * 0.12, layout.leave + vh * 0.42);
        dots.style.opacity = sky.style.opacity = 1 - calm; dots.style.display = calm >= 1 ? 'none' : '';
        // Selama masih tertutup dipakai gambar asli. Canvas mengambil alih tepat saat sobekan dimulai.
        const t = clamp((p - 0.35) / 0.22), opening = t > 0 && prepare();
        if (opening && leave < 1) draw(t, ease(p, 0.49, 0.75), ease(p, 0.57, 0.74), ease(p, 0.5, 0.68));
        canvas.style.visibility = opening && leave < 1 ? 'visible' : 'hidden';
        img.style.clipPath = opening ? `inset(${(WARP / H) * 100}% 0 0 0)` : '';
        nextItems.forEach((el) => {
          const seen = ease(y, layout.titleAt, layout.titleAt + vh * 0.3);
          const o = seen * (layout.lift ? 1 - ease(y, layout.rowAt - vh * 0.15, layout.rowAt + vh * 0.05) : 1);
          el.style.opacity = o; el.style.transform = seen < 1 ? `translate3d(0,${40 * (1 - seen)}px,0)` : ''; el.style.visibility = o <= 0 ? 'hidden' : '';
        });

        // Enam langkah: teks kiri dan panel kanan memakai nilai yang sama.
        row.style.opacity = enter; row.style.visibility = enter <= 0 ? 'hidden' : ''; row.style.pointerEvents = enter > 0.6 ? 'auto' : '';
        row.style.transform = `translate3d(0,${110 * (1 - enter) - layout.lift}px,0)`;
        if (enter <= 0) return;
        const end = steps.length - 1, tau = Math.min(end + 0.999, Math.max(0, (y - layout.start) / layout.stepLen + 0.02));
        tab(Math.floor(tau));
        // Jendela tiga langkah (di HP satu langkah): first = langkah teratas yang tampil, bergeser satu per satu sampai langkah terakhir.
        let first = 0;
        const { one } = layout, half = one ? 0.08 : 0.14;
        for (let k = one ? 1 : 2; k < (one ? end + 1 : end); k++) first += ease(tau, k - half, k + half);
        steps.forEach((el, i) => {
          const on = (i ? ease(tau, i - 0.06, i + 0.06) : 1) * (i < end ? 1 - ease(tau, i + 0.94, i + 1.06) : 1);
          el.style.setProperty('--a', on);
          const shown = clamp(1 - Math.max(first - i, i - first - (one ? 0 : 2), 0));
          el.style.setProperty('--w', shown); el.style.setProperty('--y', `${(i - first) * layout.slot}px`); el.style.visibility = shown <= 0.001 ? 'hidden' : '';
          // Panel: isi lama hilang dulu, baru isi berikutnya masuk, supaya tidak bertumpuk.
          const seen = (i ? ease(tau, i, i + 0.07) : 1) * (i < end ? 1 - ease(tau, i + 0.93, i + 1) : 1);
          views[i].style.opacity = seen; views[i].style.visibility = seen > 0 ? 'visible' : 'hidden';
          if (seen > 0) play(i, tau - i);
          const link = el.querySelector('a');
          if (on > 0.5) link.setAttribute('aria-current', 'step'); else link.removeAttribute('aria-current');
        });
      };

      const destroy = () => list.removeEventListener('click', onStep);
      return { scene, measure, render, destroy, isLive: () => live };
    }
    if (!root) return () => {};
    let hero = null, raf = 0, dirty = true, lastW = 0, lastH = 0;
    const frame = () => {
      raf = 0;
      if (!hero || !hero.scene.isConnected) { if (hero) hero.destroy(); hero = createHeroScene(root); dirty = true; }
      if (!hero) return;
      if (dirty) {
        hero.measure();
        lastW = root.ownerDocument.documentElement.clientWidth;
        lastH = root.ownerDocument.documentElement.clientHeight;
        dirty = false;
      }
      if (!hero.isLive()) return;
      const box = hero.scene.getBoundingClientRect(), range = box.height - document.documentElement.clientHeight;
      hero.render(Math.min(range, Math.max(0, -box.top)));
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(frame); };
    // Abaikan perubahan tinggi kecil akibat URL bar mobile yang muncul/hilang saat scroll agar posisi step tidak melompat.
    const resize = () => {
      const cw = root.ownerDocument.documentElement.clientWidth;
      const ch = root.ownerDocument.documentElement.clientHeight;
      if (lastW && cw === lastW && cw < 1069 && Math.abs(ch - lastH) < 160) {
        queue();
        return;
      }
      dirty = true;
      queue();
    };
    const forceMeasure = () => { dirty = true; queue(); };
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', resize);
    window.addEventListener('orientationchange', forceMeasure);
    root.addEventListener('load', forceMeasure, true);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(forceMeasure);
    stopScene = () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', resize);
      window.removeEventListener('orientationchange', forceMeasure);
      root.removeEventListener('load', forceMeasure, true);
      if (hero) hero.destroy();
    };
    frame();
  return stopScene;
}

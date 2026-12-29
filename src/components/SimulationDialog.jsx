import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import {
  SIM_SAMPLES,
  SIM_STEP_LABELS,
  SIM_THEMES,
  buildSimData,
  computeSimResult,
} from '../data/simulation';
import { prefersReducedMotion } from '../lib/format';

const badgeClass = (key) => (key === 'A' ? 'simk a' : 'simk');

const SimulationDialog = forwardRef(function SimulationDialog({ onJumpCta }, ref) {
  const dialogRef = useRef(null);
  const bodyRef = useRef(null);
  const timerRef = useRef(null);
  const flownRef = useRef({});
  const runMetaRef = useRef(null);
  const latestRef = useRef({});

  const [step, setStep] = useState(1);
  const [topStep, setTopStep] = useState(1);
  const [simA, setSimA] = useState(null);
  const [simB, setSimB] = useState(null);
  const [simErr, setSimErr] = useState('');
  const [simDrag, setSimDrag] = useState('');
  const [simPick, setSimPick] = useState('');
  const [simReason, setSimReason] = useState('');
  const [simData, setSimData] = useState([]);
  const [simIn, setSimIn] = useState(0);
  const [simSorted, setSimSorted] = useState(0);
  const [simFilter, setSimFilter] = useState('');
  const [simGroup, setSimGroup] = useState('');

  latestRef.current = { step, topStep, simA, simB, simData, simIn, simSorted };

  const freeUrl = (file) => {
    if (file && !file.sample && file.url) URL.revokeObjectURL(file.url);
  };

  useEffect(() => {
    return () => {
      clearTimeout(timerRef.current);
      freeUrl(latestRef.current.simA);
      freeUrl(latestRef.current.simB);
    };
  }, []);

  const focusHeading = () => {
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        const body = bodyRef.current;
        if (!body) return;
        body.scrollTop = 0;
        const title = body.querySelector('h3');
        if (title) title.focus({ preventScroll: true });
      })
    );
  };

  const closeDialog = (after) => {
    const el = dialogRef.current;
    const done = () => {
      el?.close();
      if (typeof after === 'function') after();
    };
    if (!el || !el.open) return;
    if (prefersReducedMotion() || !el.animate) {
      done();
      return;
    }
    const out = el.animate([{}, { opacity: 0, transform: 'translateY(24px) scale(.98)' }], {
      duration: 200,
      easing: 'ease-in',
      fill: 'forwards',
    });
    out.onfinish = () => {
      done();
      out.cancel();
    };
  };

  const skipAnimation = (dataOverride) => {
    clearTimeout(timerRef.current);
    const list = dataOverride || latestRef.current.simData;
    list.forEach((x) => {
      flownRef.current[x.id] = true;
    });
    setSimIn(list.length);
    setSimSorted(list.length);
  };

  useImperativeHandle(ref, () => ({
    open: () => {
      const el = dialogRef.current;
      if (!el || el.open) return;
      el.showModal();
      if (latestRef.current.step === 3) {
        skipAnimation();
      }
    },
    close: closeDialog,
  }));

  const takeFiles = (files, slot) => {
    const list = [...(files || [])];
    if (!list.length) return;
    const bad = list.find((f) => !/^image\/(png|jpeg|webp)$/.test(f.type));
    const big = list.find((f) => f.size > 10 * 1024 * 1024);
    if (bad || big) {
      setSimErr(
        bad ? 'File harus berupa gambar PNG, JPG, atau WebP.' : 'Ukuran gambar paling besar 10 MB.'
      );
      return;
    }
    const other = slot === 'A' ? 'B' : 'A';
    setSimErr('');
    [slot, other].slice(0, list.length).forEach((key, i) => {
      const fileObj = { url: URL.createObjectURL(list[i]), name: list[i].name };
      if (key === 'A') {
        freeUrl(latestRef.current.simA);
        setSimA(fileObj);
      } else {
        freeUrl(latestRef.current.simB);
        setSimB(fileObj);
      }
    });
  };

  const goStep = (nextStep) => {
    clearTimeout(timerRef.current);
    setTopStep((prev) => Math.max(prev, nextStep));
    setStep(nextStep);
    setSimErr('');
    focusHeading();
  };

  const runSimulation = () => {
    const data = buildSimData({ simA, simB, simPick, simReason });
    runMetaRef.current = {
      a: simA,
      b: simB,
      pick: simPick,
      reason: simReason.trim(),
    };
    flownRef.current = {};
    const quick = prefersReducedMotion();
    const n = data.length;

    clearTimeout(timerRef.current);
    setSimData(data);
    setTopStep((prev) => Math.max(prev, 3));
    setStep(3);
    setSimErr('');
    setSimFilter('');
    setSimGroup('');
    setSimIn(quick ? n : 0);
    setSimSorted(quick ? n : 0);
    focusHeading();

    if (quick) return;

    let incoming = 0;
    let sorted = 0;
    const tick = () => {
      if (incoming < n) {
        incoming += 1;
        setSimIn(incoming);
        timerRef.current = setTimeout(tick, incoming === n ? 800 : 100);
      } else if (sorted < n) {
        sorted += 1;
        setSimSorted(sorted);
        timerRef.current = setTimeout(tick, sorted === n ? 0 : 160);
      }
    };
    timerRef.current = setTimeout(tick, 500);
  };

  const handleChipFly = (id) => (el) => {
    if (!el || flownRef.current[id]) return;
    flownRef.current[id] = true;
    const from = dialogRef.current?.querySelector(`[data-pool="${id}"]`);
    if (!from || !el.animate || prefersReducedMotion()) return;
    const a = from.getBoundingClientRect();
    const b = el.getBoundingClientRect();
    el.animate(
      [{ transform: `translate(${a.left - b.left}px,${a.top - b.top}px)` }, { transform: 'none' }],
      { duration: 520, easing: 'cubic-bezier(.22,1,.36,1)' }
    );
  };

  const n = simData.length;
  const full = Boolean(simA && simB);
  const done = step >= 3 && n > 0 && simSorted >= n;
  const blocked = (step === 1 && !full) || (step === 2 && !simPick);
  const meta = runMetaRef.current;
  const fresh = Boolean(
    full &&
      n &&
      meta &&
      topStep >= 3 &&
      meta.a === simA &&
      meta.b === simB &&
      meta.pick === simPick &&
      meta.reason === simReason.trim()
  );
  const reach = Math.max(step, !full ? 1 : fresh ? topStep : Math.min(topStep, 2));

  const jumpTo = (to) => {
    if (to === step || to > reach) return;
    goStep(to);
    if (to === 3) skipAnimation();
  };

  const restart = () => {
    clearTimeout(timerRef.current);
    freeUrl(simA);
    freeUrl(simB);
    setSimA(null);
    setSimB(null);
    setSimPick('');
    setSimReason('');
    setSimData([]);
    setSimIn(0);
    setSimSorted(0);
    setSimFilter('');
    setSimGroup('');
    setTopStep(1);
    setStep(1);
    setSimErr('');
    focusHeading();
  };

  const handleNext = () => {
    if (step === 1) {
      if (full) goStep(2);
      else setSimErr('Lengkapi Desain A dan Desain B dulu, ya.');
    } else if (step === 2) {
      if (fresh) jumpTo(3);
      else if (simPick) runSimulation();
      else setSimErr('Pilih salah satu desain dulu, ya.');
    } else if (step === 3) {
      if (done) {
        const res = computeSimResult(simData);
        setSimFilter('');
        setSimGroup(res.groups[0]?.key || '');
        goStep(4);
      } else {
        skipAnimation();
      }
    } else {
      closeDialog(() => onJumpCta?.());
    }
  };

  const slots = [
    { key: 'A', file: simA },
    { key: 'B', file: simB },
  ].map(({ key, file }) => ({
    key,
    label: `Desain ${key}`,
    file,
    has: Boolean(file),
    empty: !file,
    optClass: key === 'A' ? 'simop a' : 'simop',
    picked: simPick === key,
  }));

  const simNote =
    simErr ||
    [
      'Gambarmu tetap di perangkat ini, tidak dikirim ke mana pun.',
      topStep >= 3 && !fresh
        ? 'Ada yang berubah. Kirim jawaban lagi untuk melihat hasil baru.'
        : 'Jawabanmu ikut dihitung di hasil akhir (29 contoh + 1 jawabanmu).',
      'Simulasi: 29 jawaban contoh. Seluruh jawaban yang terkumpul akan dirangkum oleh AI.',
      'Simulasi: 29 jawaban contoh + 1 jawabanmu. Bukan penilaian atas desain sungguhan.',
    ][step - 1];

  // Computed Step 3/4 data
  const result = step >= 3 && n > 0 ? computeSimResult(simData) : null;
  const sortedItems = simData.slice(0, simSorted);
  const topGroup = result?.groups[0];
  const waiting = simIn < n;
  const last = n > 0 ? simData[(waiting || !simSorted ? simIn : simSorted) - 1] : null;

  // Step 4 breakdown
  let step4Data = null;
  if (step === 4 && result) {
    const w = result.winner;
    const l = w === 'A' ? 'B' : 'A';
    const votes = { A: result.votesA, B: result.votesB };
    const pct = { A: result.pctA, B: result.pctB };
    const side = { A: 'a', B: 'b' };
    const real = result.groups.filter((g) => g.key !== 'lain');
    const best = (k) => [...real].sort((x, y) => y[side[k]] - x[side[k]])[0];
    const edge = real
      .filter((g) => g[side[l]] > g[side[w]])
      .sort((x, y) => y[side[l]] - y[side[w]] - (x[side[l]] - x[side[w]]))[0];
    const winTop = best(w);
    const people = (g, k) => `${g.label} (${g[side[k]]} orang)`;
    const loseTop =
      edge ||
      [...real]
        .filter((g) => winTop && g.key !== winTop.key && g[side[l]])
        .sort((x, y) => y[side[l]] - x[side[l]])[0];
    const shownOf = (g) => (simFilter ? g.items.filter((x) => x.choice === simFilter) : g.items);
    const groups = result.groups.filter((g) => shownOf(g).length);
    const most = Math.max(...groups.map((g) => shownOf(g).length), 1);

    step4Data = {
      title: result.tie ? 'Hasilnya seri' : `Desain ${w} lebih banyak dipilih`,
      sub: result.tie
        ? `Kedua desain sama-sama dipilih ${votes.A} dari ${n} panelis.`
        : simPick === w
        ? 'Pilihanmu sama dengan kebanyakan panelis.'
        : `Kamu memilih Desain ${l}, tetapi kebanyakan panelis memilih Desain ${w}.`,
      duel: ['A', 'B'].map((k) => ({
        key: k,
        cls: k === 'A' ? 'simwc a' : 'simwc',
        win: !result.tie && k === w,
        url: k === 'A' ? simA?.url : simB?.url,
        alt: `Desain ${k}`,
        label: `Desain ${k}`,
        pct: `${pct[k]}%`,
        votes: `${votes[k]} dari ${n} panelis`,
      })),
      wA: `${pct.A}%`,
      wB: `${pct.B}%`,
      points: [
        { k: `Alasan terkuat Desain ${w}`, v: winTop ? people(winTop, w) : '-' },
        { k: `Kekuatan Desain ${l}`, v: loseTop ? people(loseTop, l) : 'Belum ada yang menonjol' },
        {
          k: 'Selisih suara',
          v: result.tie
            ? 'Seri, belum ada pemenang'
            : `${result.gap} poin, pemenangnya ${result.gap >= 20 ? 'cukup' : 'belum'} jelas`,
        },
      ],
      advice:
        result.gap >= 20
          ? `Saran: cetak Desain ${w}${
              edge ? `, dan ambil satu kekuatan Desain ${l}, yaitu ${edge.trait}` : ''
            }.`
          : 'Saran: perbaiki dulu kedua desain, lalu uji ulang sebelum mencetak.',
      groups: groups.map((g) => {
        const items = shownOf(g);
        const a = items.filter((x) => x.choice === 'A').length;
        return {
          key: g.key,
          label: g.label,
          count: `${items.length} orang`,
          wA: `${(a / most) * 100}%`,
          wB: `${((items.length - a) / most) * 100}%`,
          open: simGroup === g.key,
          items,
        };
      }),
    };
  }

  return (
    <dialog
      className="sim"
      ref={dialogRef}
      aria-labelledby="sim-title"
      onClick={(e) => {
        if (e.target === dialogRef.current) closeDialog();
      }}
      onCancel={(e) => {
        if (e.target !== dialogRef.current) return;
        e.preventDefault();
        closeDialog();
      }}
      onClose={() => clearTimeout(timerRef.current)}
      onDragOver={(e) => {
        e.preventDefault();
        const el = e.target.closest?.('[data-slot]');
        const key = el ? el.dataset.slot : '';
        if (simDrag !== key) setSimDrag(key);
      }}
      onDragLeave={(e) => {
        if (!dialogRef.current?.contains(e.relatedTarget)) setSimDrag('');
      }}
      onDrop={(e) => {
        e.preventDefault();
        const el = e.target.closest?.('[data-slot]');
        setSimDrag('');
        if (step === 1) {
          takeFiles(e.dataTransfer.files, el ? el.dataset.slot : simA ? 'B' : 'A');
        }
      }}
    >
      <div className="simb">
        <div className="simh">
          <h2 id="sim-title">Simulasi Uji Kemasan</h2>
          <ol className="sims">
            {SIM_STEP_LABELS.map((label, i) => {
              const sNum = i + 1;
              const state =
                sNum === step
                  ? 'now'
                  : sNum < reach || (i === 3 && reach === 4)
                  ? 'done'
                  : sNum === reach
                  ? 'open'
                  : 'next';
              const locked = sNum === step || sNum > reach;
              return (
                <li key={label}>
                  <button
                    type="button"
                    className="simst"
                    data-state={state}
                    disabled={locked}
                    aria-current={sNum === step ? 'step' : undefined}
                    onClick={() => jumpTo(sNum)}
                  >
                    <span className="simnum" aria-hidden="true">
                      {sNum}
                    </span>
                    {label}
                  </button>
                </li>
              );
            })}
          </ol>
          <button
            type="button"
            className="simx"
            onClick={() => closeDialog()}
            aria-label="Tutup simulasi"
          >
            <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
              <path
                d="M5 5l10 10M15 5L5 15"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <div className="simc" ref={bodyRef} data-sim-body="" tabIndex={-1}>
          {step === 1 && (
            <div className="simp">
              <div className="simhd">
                <div>
                  <h3 tabIndex={-1}>Unggah dua desain kemasanmu</h3>
                  <p>
                    {full
                      ? 'Kedua desain siap diuji. Klik gambar kalau ingin menggantinya.'
                      : 'Klik kotaknya atau seret gambar ke sana.'}
                  </p>
                </div>
                <button
                  type="button"
                  className="btn btn-o"
                  onClick={() => {
                    freeUrl(simA);
                    freeUrl(simB);
                    setSimA(SIM_SAMPLES[0]);
                    setSimB(SIM_SAMPLES[1]);
                    setSimErr('');
                  }}
                >
                  Pakai desain contoh
                </button>
              </div>
              <div className="simz">
                {slots.map((d) => (
                  <div
                    key={d.key}
                    className="simd"
                    data-slot={d.key}
                    data-full={d.has ? 'true' : 'false'}
                    data-drag={simDrag === d.key ? 'true' : 'false'}
                  >
                    <label>
                      {d.empty ? (
                        <>
                          <span className="simup">
                            <svg
                              width="28"
                              height="28"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.6"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                            >
                              <path d="M12 15.5V4.5M7.5 9L12 4.5 16.5 9M4.5 15.5v2.5a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-2.5" />
                            </svg>
                          </span>
                          <b className="simul">{d.label}</b>
                          <span className="simuh">PNG, JPG, atau WebP, paling besar 10 MB</span>
                        </>
                      ) : (
                        <>
                          <img src={d.file.url} alt={`${d.label}: ${d.file.name}`} />
                          <span className="simch" aria-hidden="true">
                            Ganti gambar
                          </span>
                        </>
                      )}
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        multiple
                        aria-label={`${d.has ? 'Ganti' : 'Pilih'} gambar ${d.label}`}
                        onChange={(e) => {
                          takeFiles(e.target.files, d.key);
                          e.target.value = '';
                        }}
                      />
                    </label>
                    {d.has && (
                      <div className="simn">
                        <span className={badgeClass(d.key)} aria-hidden="true">
                          {d.key}
                        </span>
                        <span className="simfn" title={d.file.name}>
                          {d.file.name}
                        </span>
                        <button
                          type="button"
                          className="siml"
                          aria-label={`Hapus ${d.label}`}
                          onClick={() => {
                            freeUrl(d.file);
                            if (d.key === 'A') setSimA(null);
                            else setSimB(null);
                            setSimErr('');
                          }}
                        >
                          <svg width="16" height="16" viewBox="0 0 20 20" aria-hidden="true">
                            <path
                              d="M5 5l10 10M15 5L5 15"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.8"
                              strokeLinecap="round"
                            />
                          </svg>
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="simp">
              <div className="simhd">
                <div>
                  <h3 tabIndex={-1}>Mana yang lebih ingin kamu beli?</h3>
                  <p>Coba jadi panelis. Pilih satu desain, lalu beri alasannya.</p>
                </div>
              </div>
              <div className="simtwo simtwo2">
                <div className="simo" role="group" aria-label="Pilih satu desain">
                  {slots.map((d) => (
                    <button
                      key={d.key}
                      type="button"
                      className={d.optClass}
                      aria-pressed={d.picked}
                      onClick={() => {
                        setSimPick(d.key);
                        setSimErr('');
                      }}
                    >
                      <span className="simim">
                        <img src={d.file?.url} alt="" />
                      </span>
                      <b style={{ fontWeight: 'inherit' }}>{d.label}</b>
                      <i aria-hidden="true">
                        <svg width="14" height="14" viewBox="0 0 20 20" aria-hidden="true">
                          <path
                            d="M4 10.5l4 4 8-9"
                            fill="none"
                            stroke="#FFFFFF"
                            strokeWidth="2.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </i>
                    </button>
                  ))}
                </div>

                <div className="simr">
                  <div className="simrq">
                    <p className="simrl">
                      {simPick ? `Kenapa memilih Desain ${simPick}?` : 'Apa alasanmu?'}
                    </p>
                    <p className="simrh">Boleh dikosongkan.</p>
                  </div>
                  <div className="simg" role="group" aria-label="Contoh alasan">
                    {SIM_THEMES.filter((t) => t.chip).map((t) => (
                      <button
                        key={t.key}
                        type="button"
                        className="simgb"
                        aria-pressed={simReason === t.chip}
                        onClick={() =>
                          setSimReason((prev) => (prev === t.chip ? '' : t.chip))
                        }
                      >
                        {t.chip}
                      </button>
                    ))}
                  </div>
                  <input
                    type="text"
                    maxLength={60}
                    autoComplete="off"
                    aria-label="Tulis alasanmu sendiri"
                    placeholder="Atau tulis alasanmu sendiri"
                    value={
                      SIM_THEMES.some((t) => t.chip && t.chip === simReason) ? '' : simReason
                    }
                    onChange={(e) => setSimReason(e.target.value)}
                  />
                </div>
              </div>
            </div>
          )}

          {step === 3 && result && (
            <div className="simp">
              <div className="simhd simhd3">
                <h3 tabIndex={-1}>
                  {waiting
                    ? 'Panelis sedang menjawab'
                    : done
                    ? 'Alasan selesai dikelompokkan'
                    : 'Mengelompokkan alasan dengan kata kunci'}
                </h3>
                <b className="simcnt">
                  {waiting ? simIn : simSorted}/{n}
                </b>
              </div>
              <div className="simtwo simtwo3">
                <div className="simq">
                  {!done ? (
                    <>
                      <div className="simw" aria-hidden="true">
                        {simData.map((x, i) => (
                          <b
                            key={x.id}
                            className="simtl"
                            data-pool={x.id}
                            data-c={x.choice}
                            data-s={i >= simIn ? 'kosong' : i < simSorted ? 'pindah' : 'masuk'}
                            data-m={x.mine ? 'true' : 'false'}
                          >
                            {x.choice}
                          </b>
                        ))}
                      </div>
                      <div className="simsay" aria-hidden="true">
                        <b className={last ? badgeClass(last.choice) : 'simk'}>
                          {last ? last.choice : ''}
                        </b>
                        <b className="simsy">
                          {last ? `“${last.reason}”` : 'Menunggu jawaban pertama'}
                        </b>
                        <p className="simsn">
                          {!last
                            ? '30 panelis'
                            : waiting || !simSorted
                            ? last.mine
                              ? 'Jawabanmu'
                              : 'Jawaban panelis'
                            : `Masuk ke: ${SIM_THEMES.find((t) => t.key === last.theme)?.label}`}
                        </p>
                      </div>
                    </>
                  ) : (
                    <div className="simm">
                      <p className="simmk">Paling sering disebut</p>
                      <p className="simmt">{topGroup?.label}</p>
                      <p className="simmn">
                        {topGroup?.items.length} dari {n} panelis memberi alasan ini.
                      </p>
                    </div>
                  )}
                  <div className="simlg" aria-hidden="true">
                    <span>
                      <b className="simtl" data-c="A" />
                      Desain A
                    </span>
                    <span>
                      <b className="simtl" data-c="B" />
                      Desain B
                    </span>
                    <span>
                      <b className="simtl" data-c={simPick} data-m="true" />
                      Jawabanmu
                    </span>
                  </div>
                </div>

                <ul className="simv" data-wait={waiting ? 'true' : 'false'}>
                  {SIM_THEMES.filter(
                    (t) => t.key !== 'lain' || simData.some((x) => x.theme === 'lain')
                  ).map((t) => {
                    const items = sortedItems.filter((x) => x.theme === t.key);
                    const hit =
                      !waiting &&
                      (done
                        ? t.key === topGroup?.key
                        : Boolean(last && simSorted && last.theme === t.key));
                    return (
                      <li key={t.key} className="simrw" data-hit={hit ? 'true' : 'false'}>
                        <b className="simrn">{t.label}</b>
                        <div className="simrt" aria-hidden="true">
                          {items.map((x) => (
                            <b
                              key={x.id}
                              className="simtl"
                              ref={handleChipFly(x.id)}
                              data-c={x.choice}
                              data-m={x.mine ? 'true' : 'false'}
                            >
                              {x.choice}
                            </b>
                          ))}
                        </div>
                        <b className="simrc">{waiting ? '' : items.length}</b>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          )}

          {step === 4 && step4Data && (
            <div className="simp">
              <div className="simhd">
                <div>
                  <h3 tabIndex={-1}>{step4Data.title}</h3>
                  <p>{step4Data.sub}</p>
                </div>
              </div>
              <div className="simres">
                <div className="simdl">
                  {step4Data.duel.map((d) => (
                    <div key={d.key} className={d.cls} data-win={d.win ? 'true' : 'false'}>
                      <div className="simim">
                        <img src={d.url} alt={d.alt} />
                      </div>
                      <p className="simpc">{d.pct}</p>
                      <p className="simwl">{d.label}</p>
                      <p className="simwv">{d.votes}</p>
                    </div>
                  ))}
                  <div className="simsp" aria-hidden="true">
                    <i className="a" style={{ width: step4Data.wA }} />
                    <i style={{ width: step4Data.wB }} />
                  </div>
                </div>

                <div className="simai">
                  <h4>Ringkasan AI</h4>
                  <dl>
                    {step4Data.points.map((p) => (
                      <div key={p.k}>
                        <dt>{p.k}</dt>
                        <dd>{p.v}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="simsar">{step4Data.advice}</p>
                </div>

                <div className="simal">
                  <div className="simah">
                    <h4>Alasan panelis</h4>
                    <div className="simg" role="group" aria-label="Saring alasan">
                      {[
                        ['', 'Semua'],
                        ['A', 'Desain A'],
                        ['B', 'Desain B'],
                      ].map(([key, label]) => (
                        <button
                          key={label}
                          type="button"
                          className="simgb"
                          aria-pressed={simFilter === key}
                          onClick={() => {
                            setSimFilter(key);
                            setSimGroup('');
                          }}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <ul className="simac">
                    {step4Data.groups.map((g) => (
                      <li key={g.key}>
                        <button
                          type="button"
                          className="simab"
                          aria-expanded={g.open}
                          onClick={() => setSimGroup(g.open ? '' : g.key)}
                        >
                          <b className="siman" style={{ fontWeight: 500 }}>
                            {g.label}
                          </b>
                          <b className="simao" style={{ fontWeight: 400 }}>
                            {g.count}
                          </b>
                          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
                            <path
                              d="M5 7.5l5 5 5-5"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.6"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                          <span className="simdu" aria-hidden="true">
                            <i className="a" style={{ width: g.wA }} />
                            <i style={{ width: g.wB }} />
                          </span>
                        </button>
                        {g.open && (
                          <div className="simqs">
                            {g.items.map((q) => (
                              <div
                                key={q.id}
                                className="simqt"
                                data-m={q.mine ? 'true' : 'false'}
                              >
                                <b className={badgeClass(q.choice)}>{q.choice}</b>
                                {q.mine ? `${q.reason} (jawabanmu)` : q.reason}
                              </div>
                            ))}
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="simf">
          <p className="simft" role="status" data-err={simErr ? 'true' : 'false'}>
            {simNote}
          </p>
          {(step === 2 || step === 4) && (
            <button
              type="button"
              className="btn btn-o"
              onClick={step === 4 ? restart : () => goStep(1)}
            >
              {step === 4 ? 'Coba lagi' : 'Kembali'}
            </button>
          )}
          <button
            type="button"
            className={step === 3 && !done ? 'btn btn-o' : 'btn btn-p'}
            aria-disabled={blocked}
            onClick={handleNext}
          >
            {
              [
                'Lanjut memilih',
                fresh ? 'Lihat rangkuman' : 'Kirim jawaban',
                done ? 'Lihat hasil' : 'Lewati animasi',
                'Daftar Duel Desain',
              ][step - 1]
            }
          </button>
        </div>
      </div>
    </dialog>
  );
});

export default SimulationDialog;

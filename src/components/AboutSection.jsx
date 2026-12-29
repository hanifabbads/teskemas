import { useEffect, useRef, useState } from 'react';
import { ASSETS, CALC_CONFIG, ROLE_TABS } from '../data/content';
import { formatPercentId, formatRupiah, prefersReducedMotion } from '../lib/format';
import { mountRubberSegment } from '../lib/rubberSegment';

const DIGITS = '0123456789';

function RoleCheckIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      aria-hidden="true"
      style={{ flex: 'none', marginTop: '2px' }}
    >
      <circle cx="10" cy="10" r="10" fill="#0065F4" />
      <path
        d="M6 10.4l2.7 2.7L14 7.6"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function AboutSection({ onToCta }) {
  const [price, setPrice] = useState(CALC_CONFIG.defaultPrice);
  const [qty, setQty] = useState(CALC_CONFIG.defaultQty);
  const [tab, setTab] = useState(0);
  const [shown, setShown] = useState(0);
  const [roleOut, setRoleOut] = useState(false);

  const qtyTrackRef = useRef(null);
  const qtySegRef = useRef(null);
  const peranTrackRef = useRef(null);
  const rolePanelRef = useRef(null);
  const roleTimerRef = useRef(null);
  const roleObsRef = useRef(null);
  const roleAnimRef = useRef(null);
  const qtyIndexRef = useRef(CALC_CONFIG.quantities.indexOf(CALC_CONFIG.defaultQty));
  const tabIndexRef = useRef(0);

  qtyIndexRef.current = CALC_CONFIG.quantities.indexOf(qty);
  tabIndexRef.current = tab;

  const easeRoleHeight = () => {
    const el = rolePanelRef.current;
    if (!el || !el.animate || typeof ResizeObserver === 'undefined') return;
    const from = el.offsetHeight;
    if (roleAnimRef.current) roleAnimRef.current.cancel();
    if (roleObsRef.current) roleObsRef.current.disconnect();
    const observer = new ResizeObserver(() => {
      const to = el.offsetHeight;
      if (Math.abs(to - from) < 1) return;
      observer.disconnect();
      roleAnimRef.current = el.animate([{ height: `${from}px` }, { height: `${to}px` }], {
        duration: 400,
        easing: 'cubic-bezier(.22,1,.36,1)',
      });
    });
    roleObsRef.current = observer;
    observer.observe(el);
    setTimeout(() => observer.disconnect(), 300);
  };

  const pickTab = (i) => {
    clearTimeout(roleTimerRef.current);
    if (prefersReducedMotion()) {
      setTab(i);
      setShown(i);
      setRoleOut(false);
      return;
    }
    setTab(i);
    setRoleOut(true);
    roleTimerRef.current = setTimeout(() => {
      easeRoleHeight();
      setShown(i);
      setRoleOut(false);
    }, 170);
  };

  useEffect(() => {
    const segQty = mountRubberSegment(qtyTrackRef.current, {
      radius: 28,
      index: () => qtyIndexRef.current,
      pick: (i) => setQty(CALC_CONFIG.quantities[i]),
    });
    qtySegRef.current = segQty;

    const segPeran = mountRubberSegment(peranTrackRef.current, {
      radius: 26,
      index: () => tabIndexRef.current,
      pick: (i) => pickTab(i),
    });

    return () => {
      segQty.stop();
      segPeran.stop();
      clearTimeout(roleTimerRef.current);
      if (roleObsRef.current) roleObsRef.current.disconnect();
      if (roleAnimRef.current) roleAnimRef.current.cancel();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const cost = price * qty;
  const ratio = (CALC_CONFIG.testingFee / cost) * 100;
  const priceText = formatRupiah(price);
  const costText = formatRupiah(cost);
  const qtyText = qty.toLocaleString('id-ID');
  const ratioText = formatPercentId(ratio);
  const ratioWidth = `${Math.min(100, ratio)}%`;
  const priceFill = `calc(11px + (100% - 22px) * ${
    (price - CALC_CONFIG.minPrice) / (CALC_CONFIG.maxPrice - CALC_CONFIG.minPrice)
  })`;
  const priceMin = price <= CALC_CONFIG.minPrice;
  const priceMax = price >= CALC_CONFIG.maxPrice;
  const calcSame = price === CALC_CONFIG.defaultPrice && qty === CALC_CONFIG.defaultQty;

  const costChars = costText
    .slice(2)
    .split('')
    .map((ch) =>
      ch === '.'
        ? { text: '.', y: 'none' }
        : { text: '0\n1\n2\n3\n4\n5\n6\n7\n8\n9', y: `translateY(${-DIGITS.indexOf(ch) * 10}%)` }
    );

  const activeTab = ROLE_TABS[shown];

  const handleResetCalc = () => {
    setPrice(CALC_CONFIG.defaultPrice);
    setQty(CALC_CONFIG.defaultQty);
    qtySegRef.current?.sync(CALC_CONFIG.quantities.indexOf(CALC_CONFIG.defaultQty));
  };

  return (
    <section
      id="tentang"
      className="sec"
      aria-labelledby="masalah-title"
      style={{ background: '#FBFCFF', scrollMarginTop: '64px' }}
    >
      <div id="masalah" style={{ scrollMarginTop: '130px' }}>
        <div className="wrap" style={{ display: 'grid', gap: '24px' }}>
          <h2
            id="masalah-title"
            className="stitle"
            style={{
              maxWidth: '720px',
              margin: '0 auto calc(var(--sh) - 24px)',
              textAlign: 'center',
            }}
          >
            Perkirakan harga <br />
            cetak kemasan Anda.
          </h2>

          <div className="t-duo">
            <div className="t-prob">
              <div className="t-stage" aria-hidden="true">
                <div className="t-duel">
                  <figure>
                    <img
                      src={ASSETS.pouchOrangeSm}
                      alt=""
                      width="406"
                      height="640"
                      loading="lazy"
                    />
                    <span className="t-tag t-t1">Pemilik</span>
                    <span className="t-tag t-t2">Percetakan</span>
                  </figure>
                  <figure>
                    <img
                      src={ASSETS.pouchGreenSm}
                      alt=""
                      width="406"
                      height="640"
                      loading="lazy"
                    />
                    <span className="t-tag t-t3">Keluarga</span>
                  </figure>
                  <span className="t-tag t-tag-q">Calon pembeli?</span>
                </div>
              </div>
              <div className="t-probt">
                <h3>Desain dipilih pakai perasaan</h3>
                <p>
                  Yang memutuskan biasanya pemilik, keluarga, atau percetakan. Calon pembeli tidak
                  ditanya.
                </p>
              </div>
            </div>

            <div className="t-prob">
              <div className="t-stage" aria-hidden="true">
                <div className="t-poll">
                  <p>Polling medsos: bagus yang mana?</p>
                  <div className="t-opt2">
                    <img
                      src={ASSETS.pouchOrangeSm}
                      alt=""
                      width="406"
                      height="640"
                      loading="lazy"
                    />
                    <span>Desain A</span>
                  </div>
                  <div className="t-opt2 on">
                    <img
                      src={ASSETS.pouchGreenSm}
                      alt=""
                      width="406"
                      height="640"
                      loading="lazy"
                    />
                    <span>Desain B</span>
                  </div>
                  <div className="t-voters">
                    <span className="t-tag">Pengikutmu</span>
                    <span className="t-tag">Pengikutmu</span>
                    <span className="t-tag">Pengikutmu</span>
                  </div>
                </div>
              </div>
              <div className="t-probt">
                <h3>Susah bertanya ke calon pembeli</h3>
                <p>
                  Jasa riset lebih cocok untuk merek besar. Kalau bertanya di medsos, yang menjawab
                  hanya pengikut sendiri.
                </p>
              </div>
            </div>
          </div>

          <div className="cost">
            <div className="t-costh">
              <h3>Simulasi Biaya Sebelum Cetak</h3>
              <p>
                Contoh di marketplace: harganya Rp2.000 per kemasan dan minimal pesan 500. Jadi,
                satu desain butuh Rp1 juta yang dibayar di muka.
              </p>
            </div>

            <div className="t-cards">
              <div className="t-card t-ctl" role="group" aria-labelledby="calc-title">
                <div className="t-ch">
                  <span aria-hidden="true">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#FFFFFF"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M4 8h9M17 8h3M4 16h3M11 16h9" />
                      <circle cx="15" cy="8" r="2" />
                      <circle cx="9" cy="16" r="2" />
                    </svg>
                  </span>
                  <div>
                    <h4 id="calc-title">Hitung biaya cetakmu</h4>
                    <p>Ubah dua angka ini sesuai kemasanmu.</p>
                  </div>
                </div>

                <div className="t-in">
                  <div className="t-pr">
                    <div className="t-prh">
                      <span id="price-label">Harga cetak 1 kemasan</span>
                      <strong>{priceText}</strong>
                    </div>
                    <div className="t-prs">
                      <button
                        type="button"
                        className="t-step"
                        aria-label="Kurangi harga Rp500"
                        aria-disabled={priceMin}
                        onClick={() =>
                          setPrice((p) => Math.max(CALC_CONFIG.minPrice, p - CALC_CONFIG.step))
                        }
                      >
                        <svg width="18" height="18" viewBox="0 0 16 16" aria-hidden="true">
                          <path
                            d="M3 8h10"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                          />
                        </svg>
                      </button>
                      <span className="t-rng">
                        <i />
                        <i style={{ width: priceFill }} />
                        <input
                          type="range"
                          min={CALC_CONFIG.minPrice}
                          max={CALC_CONFIG.maxPrice}
                          step={CALC_CONFIG.step}
                          value={price}
                          onChange={(e) => setPrice(Number(e.target.value))}
                          aria-labelledby="price-label"
                          aria-valuetext={priceText}
                        />
                      </span>
                      <button
                        type="button"
                        className="t-step"
                        aria-label="Tambah harga Rp500"
                        aria-disabled={priceMax}
                        onClick={() =>
                          setPrice((p) => Math.min(CALC_CONFIG.maxPrice, p + CALC_CONFIG.step))
                        }
                      >
                        <svg width="18" height="18" viewBox="0 0 16 16" aria-hidden="true">
                          <path
                            d="M3 8h10M8 3v10"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                          />
                        </svg>
                      </button>
                    </div>
                    <div className="t-ends" aria-hidden="true">
                      <span>Rp500</span>
                      <span>Rp10.000</span>
                    </div>
                  </div>

                  <div style={{ display: 'grid', gap: '12px' }}>
                    <p id="qty-label" style={{ color: '#414651' }}>
                      Jumlah kemasan yang dicetak
                    </p>
                    <div
                      ref={qtyTrackRef}
                      role="radiogroup"
                      aria-labelledby="qty-label"
                      className="rubber-segment t-seg"
                      data-equal=""
                      data-draggable=""
                    >
                      {CALC_CONFIG.quantities.map((q) => (
                        <button
                          key={q}
                          type="button"
                          role="radio"
                          className="rubber-segment__item"
                          aria-checked={qty === q}
                          tabIndex={qty === q ? 0 : -1}
                        >
                          {q.toLocaleString('id-ID')}
                        </button>
                      ))}
                      <div className="rubber-segment__thumb" aria-hidden="true">
                        {CALC_CONFIG.quantities.map((q) => (
                          <span key={q} className="rubber-segment__item rubber-segment__copy">
                            {q.toLocaleString('id-ID')}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  className="btn btn-o"
                  aria-disabled={calcSame}
                  onClick={handleResetCalc}
                >
                  Kembali ke angka awal
                </button>
              </div>

              <div className="t-card t-out">
                <div className="t-ch">
                  <span aria-hidden="true">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#FFFFFF"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M6 3.5h12v17l-3-1.8-3 1.8-3-1.8-3 1.8zM9 8.5h6M9 12.5h6" />
                    </svg>
                  </span>
                  <h4>Perkiraan biaya cetak</h4>
                </div>

                <div className="t-res">
                  <div className="t-tot">
                    <p className="t-sr" aria-live="polite">
                      {costText}
                    </p>
                    <div className="t-sum" aria-hidden="true">
                      <span>Rp</span>
                      {costChars.map((c, idx) => (
                        <span key={`${costChars.length}-${idx}`} className="t-dg">
                          <span style={{ transform: c.y }}>{c.text}</span>
                        </span>
                      ))}
                    </div>
                    <p className="t-fx">
                      {priceText} × {qtyText} kemasan
                    </p>
                  </div>

                  <div className="t-share">
                    <div className="t-prh">
                      <span>Uji dulu dengan Duel Desain</span>
                      <strong>Rp49.000</strong>
                    </div>
                    <div className="t-cb" aria-hidden="true">
                      <span style={{ width: ratioWidth }} />
                    </div>
                    <p>
                      Setara <b>{ratioText}</b> dari estimasi biaya cetak di atas. Rp49.000 adalah
                      harga usulan.
                    </p>
                    <p className="t-note">
                      Angka ini hanya perbandingan biaya, bukan peluang gagal atau jaminan kemasan
                      pasti laku.
                    </p>
                  </div>
                </div>

                <button type="button" className="btn btn-p" onClick={onToCta}>
                  Daftar Duel Desain
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div id="untuk-siapa" style={{ scrollMarginTop: '130px', marginTop: '110px' }}>
        <div className="wrap" style={{ display: 'grid', gap: '32px' }}>
          <h2 id="siapa-title" className="stitle" style={{ marginBottom: '24px', textAlign: 'center' }}>
            Untuk Siapa <span style={{ color: '#0065F4' }}>TesKemas</span> Dibuat?
          </h2>

          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div
              ref={peranTrackRef}
              className="rubber-segment peran"
              role="radiogroup"
              aria-label="Peran"
              data-draggable=""
            >
              {ROLE_TABS.map((item, i) => (
                <button
                  key={item.key}
                  type="button"
                  role="radio"
                  className="rubber-segment__item"
                  aria-checked={tab === i}
                  tabIndex={tab === i ? 0 : -1}
                >
                  {item.label}
                </button>
              ))}
              <div className="rubber-segment__thumb" aria-hidden="true">
                {ROLE_TABS.map((item) => (
                  <span key={item.key} className="rubber-segment__item rubber-segment__copy">
                    {item.label}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div
            role="group"
            aria-label={activeTab.label}
            className="t-role"
            ref={rolePanelRef}
            data-out={roleOut ? 'true' : 'false'}
          >
            <div className="t-rolet">
              <div className="t-swap" style={{ display: 'grid', gap: '12px' }}>
                <h3>{activeTab.title}</h3>
                <p>{activeTab.desc}</p>
              </div>
              <ul className="t-swap" style={{ display: 'grid', gap: '12px', textAlign: 'left' }}>
                {activeTab.points.map((pt) => (
                  <li
                    key={pt}
                    style={{
                      display: 'flex',
                      gap: '12px',
                      alignItems: 'start',
                      fontSize: '16px',
                      lineHeight: '24px',
                    }}
                  >
                    <RoleCheckIcon />
                    {pt}
                  </li>
                ))}
              </ul>
              <button type="button" className="btn btn-p t-swap" onClick={onToCta}>
                {activeTab.cta}
              </button>
            </div>

            <div className="t-scene2" aria-hidden="true">
              <div className="t-swap">
                {shown === 0 && (
                  <div className="t-mini">
                    <div className="t-mh">
                      <b>Rapor Kemasan</b>
                      <span className="t-ok">Selesai</span>
                    </div>
                    <div className="t-pair">
                      <div>
                        <img src={ASSETS.pouchOrangeSm} alt="" width="406" height="640" loading="lazy" />
                        Desain A
                      </div>
                      <div className="on">
                        <img src={ASSETS.pouchGreenSm} alt="" width="406" height="640" loading="lazy" />
                        Desain B
                      </div>
                    </div>
                    <div className="t-vs">
                      <div>
                        <span>Desain A</span>
                        <span className="t-bar">
                          <span style={{ width: '33%', background: '#C85C12' }} />
                        </span>
                        <strong>33%</strong>
                      </div>
                      <div>
                        <span>Desain B</span>
                        <span className="t-bar">
                          <span style={{ width: '67%', background: '#181D27' }} />
                        </span>
                        <strong>67%</strong>
                      </div>
                    </div>
                    <p className="t-mnote">Contoh hasil: Desain B lebih dipilih</p>
                  </div>
                )}
                {shown === 1 && (
                  <div className="t-mini">
                    <div className="t-mh">
                      <b>Laporan hasil</b>
                      <span className="t-info">Program binaan</span>
                    </div>
                    <div className="t-pair">
                      <div>
                        <img src={ASSETS.pouchOrangeSm} alt="" width="406" height="640" loading="lazy" />
                        Kemasan lama
                      </div>
                      <div className="on">
                        <img src={ASSETS.pouchGreenSm} alt="" width="406" height="640" loading="lazy" />
                        Kemasan baru
                      </div>
                    </div>
                    <p className="t-mnote">Apakah kemasan baru lebih disukai pembeli?</p>
                  </div>
                )}
                {shown === 2 && (
                  <div className="t-mini">
                    <div className="t-mh">
                      <b>Mana yang ingin kamu beli?</b>
                    </div>
                    <div className="t-pair">
                      <div>
                        <img src={ASSETS.pouchOrangeSm} alt="" width="406" height="640" loading="lazy" />
                        Desain A
                      </div>
                      <div className="on">
                        <img src={ASSETS.pouchGreenSm} alt="" width="406" height="640" loading="lazy" />
                        Desain B
                      </div>
                    </div>
                    <p
                      style={{
                        padding: '10px 14px',
                        border: '1px solid #717680',
                        borderRadius: '12px',
                      }}
                    >
                      terlihat premium
                    </p>
                    <p className="t-mnote">Pilih satu, tulis alasannya, selesai</p>
                  </div>
                )}
                {shown === 3 && (
                  <div className="t-mini">
                    <div className="t-mh">
                      <b>Order redesign</b>
                      <span className="t-info">Uji ulang</span>
                    </div>
                    <div className="t-pair">
                      <div>
                        <img src={ASSETS.pouchOrangeSm} alt="" width="406" height="640" loading="lazy" />
                        Desain awal
                      </div>
                      <div className="on">
                        <img src={ASSETS.pouchGreenSm} alt="" width="406" height="640" loading="lazy" />
                        Karyamu
                      </div>
                    </div>
                    <p className="t-mnote">
                      Bagianmu <strong>80%</strong> dari nilai order
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

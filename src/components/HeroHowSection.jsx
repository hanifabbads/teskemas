import { useEffect, useRef } from 'react';
import { ASSETS, HOW_STEPS } from '../data/content';
import { mountDotGrid } from '../lib/dotGrid';

function CheckSvg({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20">
      <path
        d="M4 10.5l4 4 8-9"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CursorSvg() {
  return (
    <path
      d="M5 3l14 8-6 1.6L10 19z"
      fill="#0B0D12"
      stroke="#FFFFFF"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
  );
}

export default function HeroHowSection({ onOpenSim }) {
  const dotsRef = useRef(null);

  useEffect(() => {
    const stopDots = mountDotGrid(dotsRef.current);
    return () => {
      stopDots?.();
    };
  }, []);

  return (
    <div className="scene" data-scene="">
      <section className="sec hero" data-hero="" aria-labelledby="hero-title">
        <div className="hsky" data-hero-sky="" aria-hidden="true" />
        <div className="hdots" data-hero-dots="" aria-hidden="true">
          <div className="dot-grid" ref={dotsRef}>
            <canvas className="dot-grid__canvas" />
          </div>
        </div>
        <div className="wrap hcopy">
          <h1 id="hero-title" className="htitle" data-copy="title">
            Validasi Desain
            <br />
            Kemasan <span style={{ color: '#0065F4' }}>Sebelum</span> Dicetak.
          </h1>
          <p className="hdesc" data-copy="desc">
            TesKemas membantu UMKM menguji desain kemasan <br className="hbr" />
            melalui penilaian konsumen dan analisis terstruktur.
          </p>
          <div className="hcta" data-copy="cta">
            <button
              type="button"
              className="btn btn-b"
              onClick={onOpenSim}
              aria-haspopup="dialog"
            >
              Coba Simulasi
            </button>
            <a className="btn btn-o" href="#cara-kerja">
              Pelajari Cara Kerja
            </a>
          </div>
        </div>

        <div className="hpack">
          <div className="pouch" aria-hidden="true">
            <div className="hside kiri" data-side="">
              <div>
                <img
                  className="pshadow"
                  src={ASSETS.pouchShadow}
                  alt=""
                  width="614"
                  height="606"
                />
                <img
                  className="pimg"
                  src={ASSETS.pouchOrangeLg}
                  alt=""
                  width="1200"
                  height="1800"
                />
              </div>
            </div>
            <div className="hside kanan" data-side="">
              <div>
                <img
                  className="pshadow"
                  src={ASSETS.pouchShadow}
                  alt=""
                  width="614"
                  height="606"
                />
                <img
                  className="pimg"
                  src={ASSETS.pouchGreenLg}
                  alt=""
                  width="1200"
                  height="1800"
                />
              </div>
            </div>
          </div>
          <div className="pouch" data-pouch="">
            <img
              className="pshadow"
              src={ASSETS.pouchShadow}
              alt=""
              width="614"
              height="606"
            />
            <img
              className="pimg"
              data-pouch-img=""
              src={ASSETS.pouchBlueLg}
              alt="Kemasan pouch putih dengan logo TesKemas"
              width="1024"
              height="1536"
              fetchPriority="high"
            />
            <canvas
              className="pcv"
              data-pouch-canvas=""
              width="1144"
              height="824"
              aria-hidden="true"
            />
          </div>
        </div>
      </section>

      <span id="cara-kerja" className="anchor" data-anchor="0" />
      {HOW_STEPS.map((_, idx) => (
        <span
          key={idx}
          id={`langkah-${idx + 1}`}
          className="anchor stp"
          data-anchor={idx + 1}
        />
      ))}

      <section className="how" data-next="" aria-labelledby="cara-title">
        <div className="wrap">
          <h2 id="cara-title" className="howt" data-next-item="">
            Cara Kerja <span style={{ color: '#0065F4' }}>TesKemas</span>
            <br />
            Validasi Kemasan Anda.
          </h2>
          <div className="howrow" data-how-row="">
            <ol className="steps" data-steps="">
              {HOW_STEPS.map((step, i) => (
                <li
                  key={step.num}
                  className={i === 0 ? 'step on' : 'step'}
                  data-step=""
                >
                  <span className="stepn">{step.num}</span>
                  <div style={{ minWidth: 0 }}>
                    <h3 className="stept">
                      <a href={step.href}>{step.title}</a>
                    </h3>
                    <p className="stepd">{step.desc}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div
              className="demo"
              data-demo=""
              role="img"
              aria-label="Contoh alur uji: dua desain kemasan diunggah, 30 jawaban panelis dikumpulkan dan dikelompokkan, lalu Desain B menang dengan 67 persen suara. Karena belum cocok, desainer memperbaikinya, lalu desain barunya bisa diuji ulang atau diterima."
            >
              <div className="app" aria-hidden="true">
                <div className="side">
                  <img src={ASSETS.logo} alt="" width="104" height="24" />
                  <div className="nav">
                    <span className="nv on" data-nav="0">
                      <svg width="18" height="18" viewBox="0 0 20 20">
                        <path
                          d="M10 2.5l6.5 3.6v7.8L10 17.5l-6.5-3.6V6.1zM3.5 6.1L10 9.8l6.5-3.7M10 9.8v7.7"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      Uji Kemasan
                    </span>
                    <span className="nv" data-nav="1">
                      <svg width="18" height="18" viewBox="0 0 20 20">
                        <path
                          d="M3.5 16.5h13M6 13.5v-4M10 13.5v-9M14 13.5v-6"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      Rapor Kemasan
                    </span>
                    <span className="nv" data-nav="2">
                      <svg width="18" height="18" viewBox="0 0 20 20">
                        <path
                          d="M12.5 4.5l3 3L7 16l-3.6.6L4 13z"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      Redesign
                    </span>
                    <span className="nv" data-nav="3">
                      <svg width="18" height="18" viewBox="0 0 20 20">
                        <path
                          d="M10 3h6.5v6.5L10 16.5 3.5 10zM13.4 6.4h.01"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      Paket
                    </span>
                  </div>
                </div>

                <div className="main">
                  {/* View 1: Unggah */}
                  <div className="view v1 on" data-view="">
                    <div className="vh">
                      <p className="vt">Buat uji baru</p>
                      <span className="stack">
                        <span className="bd">Draf</span>
                        <span className="bd gr" data-k="fade:.76:.84">
                          Terbayar
                        </span>
                      </span>
                    </div>
                    <div className="fill1">
                      <div className="ups">
                        <div className="crd up" data-k="from:0.04:0.26:-14,46,-8">
                          <div className="thumb">
                            <img className="pk" src={ASSETS.pouchOrangeSm} alt="" width="406" height="640" />
                          </div>
                          <div className="fn">
                            <span>Desain A</span>
                            <span className="ck" data-k="pop:0.38:0.46">
                              <CheckSvg />
                            </span>
                          </div>
                          <span className="bar thin">
                            <i data-k="bar:0.20:0.40" />
                          </span>
                        </div>
                        <div className="crd up" data-k="from:0.12:0.34:14,46,8">
                          <div className="thumb">
                            <img className="pk" src={ASSETS.pouchGreenSm} alt="" width="406" height="640" />
                          </div>
                          <div className="fn">
                            <span>Desain B</span>
                            <span className="ck" data-k="pop:0.46:0.54">
                              <CheckSvg />
                            </span>
                          </div>
                          <span className="bar thin">
                            <i data-k="bar:0.28:0.48" />
                          </span>
                        </div>
                      </div>
                      <div className="form crd">
                        <div className="fld wideonly" data-k="up:.4:.5">
                          <span className="cap">Nama uji</span>
                          <span className="inp">
                            <span data-k="type:.42:.56">Kemasan baru</span>
                          </span>
                        </div>
                        <div className="fld" data-k="up:.46:.56">
                          <span className="cap">Paket</span>
                          <span className="inp">
                            Duel Desain
                            <svg width="14" height="14" viewBox="0 0 20 20">
                              <path
                                d="M5 8l5 5 5-5"
                                fill="none"
                                stroke="#535862"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </span>
                        </div>
                        <div className="fld" data-k="up:.52:.62">
                          <span className="cap">Target pembeli</span>
                          <span className="inp">
                            Pembeli muda
                            <svg width="14" height="14" viewBox="0 0 20 20">
                              <path
                                d="M5 8l5 5 5-5"
                                fill="none"
                                stroke="#535862"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </span>
                        </div>
                        <div
                          className="wideonly row md"
                          data-k="up:.56:.66"
                          style={{ justifyContent: 'space-between' }}
                        >
                          <span className="cap" style={{ lineHeight: '20px' }}>
                            Total
                          </span>
                          <span>Rp49.000</span>
                        </div>
                        <div className="bt sw" data-k="up:.58:.68">
                          <span>Bayar Rp49.000</span>
                          <span className="ok" data-k="fade:.76:.84">
                            <CheckSvg />
                            Berhasil
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* View 2: Pemilihan */}
                  <div className="view v2" data-view="">
                    <div className="vh">
                      <p className="vt">Kemasan baru</p>
                      <span className="bd br">Mengumpulkan jawaban</span>
                    </div>
                    <div className="fill1">
                      <div className="crd dev">
                        <p className="qst">Mana yang lebih ingin kamu beli?</p>
                        <div className="ups">
                          <div className="op">
                            <img className="pk" src={ASSETS.pouchOrangeSm} alt="" width="406" height="640" />
                            <span>Desain A</span>
                          </div>
                          <div className="op">
                            <span className="ring" data-k="fade:.3:.36" />
                            <img className="pk" src={ASSETS.pouchGreenSm} alt="" width="406" height="640" />
                            <span>Desain B</span>
                            <span className="ck" data-k="pop:.3:.4">
                              <CheckSvg />
                            </span>
                            <svg className="cur" viewBox="0 0 24 24" data-k="from:.06:.3:-34,24,0">
                              <CursorSvg />
                            </svg>
                          </div>
                        </div>
                        <span className="inp" data-k="up:.36:.44">
                          <span data-k="type:.44:.58">terlihat premium</span>
                        </span>
                        <div className="bt sw" data-k="up:.4:.48">
                          <span>Kirim jawaban</span>
                          <span className="ok" data-k="fade:.62:.68">
                            <CheckSvg />
                            Jawaban terkirim
                          </span>
                        </div>
                      </div>
                      <div className="crd feed">
                        <span className="cap">Jawaban masuk</span>
                        <span className="big" style={{ order: 1 }}>
                          <span data-k="num:.64:.9:1,30">30</span>/30
                        </span>
                        <span className="bar" style={{ order: 1 }}>
                          <i data-k="bar:.64:.9" />
                        </span>
                        <div className="fl" style={{ order: 1 }}>
                          <div className="fr" data-k="up:0.64:0.72">
                            <span className="pb">B</span>
                            <span>terlihat premium</span>
                          </div>
                          <div className="fr" data-k="up:0.7:0.78">
                            <span className="pa">A</span>
                            <span>warnanya menarik</span>
                          </div>
                          <div className="fr" data-k="up:0.76:0.84">
                            <span className="pb">B</span>
                            <span>kelihatan sehat</span>
                          </div>
                          <div className="fr" data-k="up:0.82:0.90">
                            <span className="pb">B</span>
                            <span>rapi dan bersih</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* View 3: Rangkuman */}
                  <div className="view v3" data-view="">
                    <div className="vh">
                      <p className="vt">Rangkuman alasan</p>
                      <span className="bd">30 jawaban</span>
                    </div>
                    <div className="themes">
                      <div className="th">
                        <span className="thbg" data-k="fade:0.3:0.46" />
                        <div className="thh md" data-k="fade:0.3:0.46">
                          <span>Terlihat premium</span>
                          <span className="bar">
                            <i style={{ width: '100%', background: '#0065F4' }} data-k="bar:0.36:0.60" />
                          </span>
                          <span>
                            <span data-k="num:0.36:0.60:0,10">10</span> orang
                          </span>
                        </div>
                        <div className="thq">
                          <span className="q" data-k="from:0.16:0.46:2,8,-6">
                            lebih elegan, cocok buat oleh-oleh
                          </span>
                          <span className="q" data-k="from:0.2:0.50:2,2,5">
                            kelihatan lebih premium
                          </span>
                        </div>
                      </div>
                      <div className="th">
                        <span className="thbg" data-k="fade:0.4:0.56" />
                        <div className="thh md" data-k="fade:0.4:0.56">
                          <span>Terkesan sehat dan alami</span>
                          <span className="bar">
                            <i style={{ width: '60%', background: '#0065F4' }} data-k="bar:0.46:0.70" />
                          </span>
                          <span>
                            <span data-k="num:0.46:0.70:0,6">6</span> orang
                          </span>
                        </div>
                        <div className="thq">
                          <span className="q" data-k="from:0.24:0.54:24,1,7">
                            kesannya produk sehat
                          </span>
                          <span className="q" data-k="from:0.28:0.58:-12,27,-5">
                            natural dan kalem
                          </span>
                        </div>
                      </div>
                      <div className="th">
                        <span className="thbg" data-k="fade:0.5:0.66" />
                        <div className="thh md" data-k="fade:0.5:0.66">
                          <span>Warna mencolok di rak</span>
                          <span className="bar">
                            <i style={{ width: '60%', background: '#0065F4' }} data-k="bar:0.56:0.80" />
                          </span>
                          <span>
                            <span data-k="num:0.56:0.80:0,6">6</span> orang
                          </span>
                        </div>
                        <div className="thq">
                          <span className="q" data-k="from:0.32:0.62:5,-5,4">
                            warnanya mencolok, langsung kelihatan
                          </span>
                          <span className="q" data-k="from:0.36:0.66:6,2,-7">
                            eye catching di rak
                          </span>
                        </div>
                      </div>
                      <div className="th">
                        <span className="thbg" data-k="fade:0.6:0.76" />
                        <div className="thh md" data-k="fade:0.6:0.76">
                          <span>Tulisan jelas dan rapi</span>
                          <span className="bar">
                            <i style={{ width: '60%', background: '#0065F4' }} data-k="bar:0.66:0.90" />
                          </span>
                          <span>
                            <span data-k="num:0.66:0.90:0,6">6</span> orang
                          </span>
                        </div>
                        <div className="thq">
                          <span className="q" data-k="from:0.4:0.70:16,-2,-5">
                            nama produknya gampang dibaca
                          </span>
                          <span className="q" data-k="from:0.44:0.74:8,-46,6">
                            rapi dan bersih
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* View 4: Rapor Kemasan */}
                  <div className="view v4" data-view="">
                    <div className="vh">
                      <p className="vt">Rapor Kemasan</p>
                      <span className="bd gr">Selesai</span>
                    </div>
                    <div className="fill1">
                      <div className="crd win" data-k="up:.02:.12">
                        <div className="up">
                          <img className="pk" src={ASSETS.pouchGreenSm} alt="" width="406" height="640" />
                        </div>
                        <div className="res">
                          <div>
                            <p className="cap">Pemenang: Desain B</p>
                            <p className="pct">
                              <span data-k="num:.06:.32:0,67">67</span>%
                            </p>
                          </div>
                          <div className="vr">
                            <span>Desain A</span>
                            <span className="bar">
                              <i style={{ width: '33%', background: '#C85C12' }} data-k="bar:.1:.32" />
                            </span>
                            <span>33%</span>
                          </div>
                          <div className="vr">
                            <span>Desain B</span>
                            <span className="bar">
                              <i style={{ width: '67%', background: '#181D27' }} data-k="bar:.1:.32" />
                            </span>
                            <span>67%</span>
                          </div>
                          <p className="vdc" data-k="fade:.32:.4">
                            Selisih 34 poin: pemenang cukup kuat untuk dicetak.
                          </p>
                          <p className="adv" data-k="up:.36:.46">
                            Saran: cetak Desain B, dan ambil satu kekuatan Desain A, yaitu warna yang
                            mencolok di rak.
                          </p>
                        </div>
                      </div>
                      <div className="ask">
                        <p className="md" data-k="up:.48:.56">
                          Sudah cocok dengan hasilnya?
                        </p>
                        <div className="act">
                          <span className="bt sc" data-k="up:.52:.6">
                            Sudah, cetak
                          </span>
                          <span className="pick" data-k="up:.56:.64">
                            <span className="hit" data-k="fade:.8:.86" />
                            <span className="bt">Belum, redesign</span>
                            <svg className="cur" viewBox="0 0 24 24" data-k="from:.64:.8:-24,-16,0">
                              <CursorSvg />
                            </svg>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* View 5: Redesign */}
                  <div className="view v5" data-view="">
                    <div className="vh">
                      <p className="vt">Redesign</p>
                      <span className="stack">
                        <span className="bd" data-k="out:.24:.28">
                          Mencari desainer
                        </span>
                        <span data-k="fade:.28:.32">
                          <span className="bd br" data-k="out:.82:.86">
                            Sedang didesain
                          </span>
                        </span>
                        <span className="bd gr" data-k="fade:.86:.9">
                          Selesai
                        </span>
                      </span>
                    </div>
                    <div className="fill1">
                      <div className="crd kan" data-k="up:.02:.12">
                        <div className="knv">
                          <img className="pk" src={ASSETS.pouchGreenSm} alt="" width="406" height="640" />
                          <div className="knb" data-k="wipe:.36:.8">
                            <img className="pk" src={ASSETS.pouchRedesignSm} alt="" width="406" height="640" />
                          </div>
                          <div className="knl" data-k="fade:.32:.36">
                            <div className="knl" data-k="out:.8:.84">
                              <div className="knl" data-k="sweep:.36:.8">
                                <i />
                                <span className="knt">
                                  <svg width="20" height="20" viewBox="0 0 24 24">
                                    <CursorSvg />
                                  </svg>
                                  <span className="knd">Desainer</span>
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <p className="fn knf">
                          <span className="stackl">
                            <span data-k="out:.8:.84">Desain B</span>
                            <span data-k="fade:.84:.88">Desain baru</span>
                          </span>
                          <span className="ck" data-k="pop:.84:.9">
                            <CheckSvg size={12} />
                          </span>
                        </p>
                      </div>
                      <div className="crd cat" data-k="up:.06:.16">
                        <span className="cap">Catatan dari panelis</span>
                        <p className="ctn" data-k="up:.1:.18">
                          <span className="ck">
                            <CheckSvg size={12} />
                          </span>
                          Pertahankan kesan premium
                        </p>
                        <p className="ctn" data-k="up:.14:.22">
                          <span className="ck">
                            <CheckSvg size={12} />
                          </span>
                          Buat warnanya lebih mencolok
                        </p>
                        <div className="dsg" data-k="up:.24:.32">
                          <span className="ava">
                            <svg width="18" height="18" viewBox="0 0 20 20">
                              <path
                                d="M12.5 4.5l3 3L7 16l-3.6.6L4 13z"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.6"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </span>
                          <div>
                            <p className="md">Desainer</p>
                            <p className="cap">Mengambil order redesign</p>
                          </div>
                        </div>
                        <div className="prg" data-k="up:.28:.34">
                          <p className="fn">
                            <span>Pengerjaan</span>
                            <span>
                              <span data-k="num:.36:.8:0,100">100</span>%
                            </span>
                          </p>
                          <span className="bar">
                            <i data-k="bar:.36:.8" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* View 6: Uji Ulang */}
                  <div className="view v6" data-view="">
                    <div className="vh">
                      <p className="vt">Desain baru siap</p>
                      <span className="stack">
                        <span className="bd br" data-k="out:.78:.82">
                          Siap dicek
                        </span>
                        <span className="bd gr" data-k="fade:.82:.86">
                          Diterima
                        </span>
                      </span>
                    </div>
                    <div className="fill1">
                      <div className="ups">
                        <div className="crd up" data-k="from:.02:.2:-10,20,-4">
                          <div className="thumb">
                            <img className="pk" src={ASSETS.pouchGreenSm} alt="" width="406" height="640" />
                          </div>
                          <p className="fn">Sebelum</p>
                        </div>
                        <div className="crd up new" data-k="from:.06:.24:10,20,4">
                          <div className="thumb">
                            <img className="pk" src={ASSETS.pouchRedesignSm} alt="" width="406" height="640" />
                          </div>
                          <p className="fn">Sesudah</p>
                        </div>
                      </div>
                      <div className="opts">
                        <div className="crd opt" data-k="up:.26:.36">
                          <span data-k="fade:.52:.56">
                            <span className="hit" data-k="out:.66:.7" />
                          </span>
                          <span className="opi">
                            <svg width="18" height="18" viewBox="0 0 20 20">
                              <path
                                d="M15.5 8A6 6 0 1 0 16 11.5M15.8 4v4h-4"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.6"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </span>
                          <div>
                            <p className="md">Uji ulang</p>
                            <p className="cap">Tanya 30 panelis lagi</p>
                          </div>
                        </div>
                        <div className="crd opt" data-k="up:.32:.42">
                          <span className="hit ok" data-k="fade:.78:.84" />
                          <span className="opi">
                            <svg width="18" height="18" viewBox="0 0 20 20">
                              <path
                                d="M4 10.5l4 4 8-9"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </span>
                          <div>
                            <p className="md">Terima desain</p>
                            <p className="cap">File siap dicetak</p>
                          </div>
                          <div className="crw" data-k="slide:.66:.78:-104">
                            <svg className="cur" viewBox="0 0 24 24" data-k="from:.4:.54:16,22,0">
                              <CursorSvg />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

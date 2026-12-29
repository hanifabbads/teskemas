import { useEffect, useRef } from 'react';
import { ASSETS, NAV_LINKS } from '../data/content';
import { mountSideRays } from '../lib/sideRays';
import { mountSpecularButton } from '../lib/specularButton';

export default function CtaFooterSection({ ctaRef, onOpenSim }) {
  const raysRef = useRef(null);
  const masukRef = useRef(null);
  const daftarRef = useRef(null);

  useEffect(() => {
    const stopRays = mountSideRays(raysRef.current);
    const stopMasuk = mountSpecularButton(masukRef.current, '#C85C12', '#ffffff');
    const stopDaftar = mountSpecularButton(daftarRef.current, '#000000', '#ffffff');
    return () => {
      stopRays?.();
      stopMasuk?.();
      stopDaftar?.();
    };
  }, []);

  return (
    <>
      <section
        id="daftar"
        className="sec"
        aria-labelledby="daftar-title"
        ref={ctaRef}
        style={{ background: '#FBFCFF' }}
      >
        <div className="wrap">
          <div className="cta ctab">
            <div className="ctar side-rays" ref={raysRef}>
              <canvas className="side-rays__canvas" aria-hidden="true" />
            </div>
            <h2 id="daftar-title" className="ctah" tabIndex={-1}>
              <span>Sebelum Diluncurkan,</span>
              <span>Pastikan Desainmu Teruji.</span>
            </h2>
            <p className="ctad">
              Jangan hanya menebak desain mana yang terbaik. Dapatkan feedback nyata dan temukan
              potensi terbaik dari setiap desain kemasanmu bersama TesKemas.
            </p>
            <div className="ctaa">
              <button
                type="button"
                className="specular-button specular-button--lg ctas ctap"
                ref={masukRef}
                onClick={onOpenSim}
              >
                <canvas className="specular-button__light" aria-hidden="true" />
                <span className="specular-button__label">Coba Simulasi</span>
              </button>
              <a
                className="specular-button specular-button--lg ctas"
                ref={daftarRef}
                href="#cara-kerja"
                style={{ textDecoration: 'none' }}
              >
                <canvas className="specular-button__light" aria-hidden="true" />
                <span className="specular-button__label">Lihat Cara Kerja</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer style={{ borderTop: '1px solid #E9EAEB' }}>
        <div className="wrap">
          <div className="foot">
            <div className="footr">
              <a className="footl" href="#top">
                <img
                  src={ASSETS.logo}
                  alt="TesKemas, kembali ke atas"
                  width="138"
                  height="32"
                />
              </a>
              <nav className="footn" aria-label="Navigasi footer">
                {NAV_LINKS.map((item) => (
                  <a key={item.href} className="navlink" href={item.href}>
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>
            <p style={{ fontSize: '13px', lineHeight: '20px', color: '#5D6068' }}>
              TesKemas · Uji dulu, cetak kemudian. · Konsep bisnis &amp; prototipe interaktif
              VibeIT 2026.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}

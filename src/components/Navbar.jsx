import { useState } from 'react';
import { ASSETS, NAV_LINKS } from '../data/content';

export default function Navbar({ onJumpCta }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const handleNavClick = (e) => {
    const link = e.target.closest?.('a[href^="#"]');
    if (!link) return;
    const root = document.documentElement;
    root.style.scrollBehavior = 'auto';
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        root.style.scrollBehavior = '';
      })
    );
  };

  return (
    <header
      onClick={handleNavClick}
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 10,
        paddingTop: '32px',
        marginBottom: '-104px',
        pointerEvents: 'none',
      }}
    >
      <div className="wrap">
        <div
          style={{
            pointerEvents: 'auto',
            background: 'rgba(255,255,255,.94)',
            backdropFilter: 'saturate(180%) blur(16px)',
            WebkitBackdropFilter: 'saturate(180%) blur(16px)',
            border: '1px solid #E9EAEB',
            borderRadius: menuOpen ? '24px' : '1000px',
            boxShadow: '0 8px 24px rgba(16,24,40,.06)',
          }}
        >
          <nav
            aria-label="Navigasi utama"
            className="navrow"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '16px',
              minHeight: '70px',
              padding: '12px',
            }}
          >
            <a
              href="#top"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                minHeight: '44px',
                padding: '0 20px',
                justifySelf: 'start',
                textDecoration: 'none',
                font: '600 24px/32px var(--ff-display)',
                color: '#0B0D12',
              }}
            >
              <img
                src={ASSETS.logo}
                alt="TesKemas"
                width="138"
                height="32"
                style={{ display: 'block', width: '138px', height: '32px' }}
              />
            </a>

            <div className="navlinks" style={{ gap: '4px 24px' }}>
              {NAV_LINKS.map((item) => (
                <a key={item.href} className="navlink" href={item.href}>
                  {item.label}
                </a>
              ))}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifySelf: 'end', gap: '8px' }}>
              <a
                className="btn btn-o navcta"
                href="#daftar"
                onClick={() => onJumpCta?.()}
              >
                Daftar
              </a>
              <a
                className="btn btn-p navcta"
                href="#daftar"
                onClick={() => onJumpCta?.()}
              >
                Masuk
              </a>
              <button
                type="button"
                className="menubtn"
                aria-expanded={menuOpen}
                aria-controls="menu-hp"
                aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
                onClick={() => setMenuOpen((prev) => !prev)}
                style={{
                  width: '44px',
                  height: '44px',
                  placeItems: 'center',
                  border: '1px solid #D5D7DA',
                  borderRadius: '1000px',
                  background: '#FFFFFF',
                  color: '#181D27',
                  cursor: 'pointer',
                }}
              >
                <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
                  <path
                    d="M3 6h14M3 10h14M3 14h14"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>
          </nav>

          {menuOpen && (
            <div
              id="menu-hp"
              className="mobilemenu"
              onKeyDown={(e) => {
                if (e.key === 'Escape') closeMenu();
              }}
              style={{ gap: 0, padding: '0 24px 12px' }}
            >
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  className="navlink"
                  href={item.href}
                  onClick={closeMenu}
                  style={{ fontSize: '16px', borderTop: '1px solid #F5F5F5' }}
                >
                  {item.label}
                </a>
              ))}
              <div className="navduo">
                <a className="btn btn-o" href="#daftar" onClick={closeMenu}>
                  Daftar
                </a>
                <a className="btn btn-p" href="#daftar" onClick={closeMenu}>
                  Masuk
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

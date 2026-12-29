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
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 10,
        paddingTop: '32px',
        pointerEvents: 'none',
      }}
    >
      <div className="wrap">
        <div className="navcard" data-open={menuOpen ? 'true' : 'false'}>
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
              >
                <span className="menubars" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
              </button>
            </div>
          </nav>

          <div
            id="menu-hp"
            className="mobilemenu-wrap"
            data-open={menuOpen ? 'true' : 'false'}
            aria-hidden={!menuOpen}
            onKeyDown={(e) => {
              if (e.key === 'Escape') closeMenu();
            }}
          >
            <div className="mobilemenu-inner">
              <div className="mobilemenu">
                {NAV_LINKS.map((item, idx) => (
                  <a
                    key={item.href}
                    className="navlink"
                    href={item.href}
                    onClick={closeMenu}
                    tabIndex={menuOpen ? undefined : -1}
                    style={{
                      fontSize: '16px',
                      borderTop: '1px solid #F5F5F5',
                      '--md': `${0.06 + idx * 0.035}s`,
                    }}
                  >
                    {item.label}
                  </a>
                ))}
                <div className="navduo" style={{ '--md': `${0.06 + NAV_LINKS.length * 0.035}s` }}>
                  <a
                    className="btn btn-o"
                    href="#daftar"
                    onClick={closeMenu}
                    tabIndex={menuOpen ? undefined : -1}
                  >
                    Daftar
                  </a>
                  <a
                    className="btn btn-p"
                    href="#daftar"
                    onClick={closeMenu}
                    tabIndex={menuOpen ? undefined : -1}
                  >
                    Masuk
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

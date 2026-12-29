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
    <header className="site-header" onClick={handleNavClick}>
      <div className="wrap">
        <div className="navcard" data-open={menuOpen ? 'true' : 'false'}>
          <nav
            aria-label="Navigasi utama"
            className="navrow"
          >
            <a href="#top" className="navlogo">
              <img
                src={ASSETS.logo}
                alt="TesKemas"
                width="138"
                height="32"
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

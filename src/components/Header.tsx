import { useState } from 'react';

const navLinks = [
  { label: 'Категории', href: '#categories' },
  { label: 'Формат работы', href: '#format' },
  { label: 'Кому подойдёт', href: '#who' },
  { label: 'Процесс', href: '#process' },
  { label: 'Контакт', href: '#contact' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = () => setMobileOpen(false);

  return (
    <>
      <header className="header">
        <div className="container">
          <div className="header__inner">
            <a href="#" className="header__logo">
              Gem<span>supply</span>
            </a>

            <nav className="header__nav" aria-label="Основная навигация">
              {navLinks.map((link) => (
                <a key={link.href} href={link.href} className="header__nav-link">
                  {link.label}
                </a>
              ))}
            </nav>

            <a href="#contact" className="header__cta">
              Запросить preview
            </a>

            <button
              className="header__burger"
              aria-label="Открыть меню"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
            >
              <span
                className="header__burger-line"
                style={mobileOpen ? { transform: 'translateY(6.5px) rotate(45deg)' } : {}}
              />
              <span
                className="header__burger-line"
                style={mobileOpen ? { opacity: 0 } : {}}
              />
              <span
                className="header__burger-line"
                style={mobileOpen ? { transform: 'translateY(-6.5px) rotate(-45deg)' } : {}}
              />
            </button>
          </div>
        </div>
      </header>

      <nav className={`mobile-nav${mobileOpen ? ' is-open' : ''}`} aria-label="Мобильная навигация">
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="mobile-nav__link"
            onClick={handleNavClick}
          >
            {link.label}
          </a>
        ))}
        <a href="#contact" className="mobile-nav__cta" onClick={handleNavClick}>
          Запросить preview
        </a>
      </nav>
    </>
  );
}

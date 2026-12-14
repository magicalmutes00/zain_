import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = React.useState(false);

  const navLinks = [
    { label: 'Products', to: '/products' },
    { label: 'Projects', to: '/projects' },
    { label: 'Certificates', to: '/certificates' },
    { label: 'About', to: '/about' },
  ];

  return (
    <header className="navbar-wrap">
      <nav className="navbar glass-panel" aria-label="Main navigation">
        <Link to="/" className="brand" onClick={() => setMenuOpen(false)}>
          <img
            src="/assets/zain-z-logo.png"
            alt="Zain Technical & Integrated Services LLC"
            className="brand__logo"
          />
          <div className="brand__text">
            <span className="brand__name">ZAIN</span>
            <span className="brand__sub">TECHNICAL &amp; INTEGRATED SERVICES LLC</span>
          </div>
        </Link>

        <div className="navbar__links">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `navbar__link ${isActive ? 'is-current' : ''}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="navbar__actions">
          <Link to="/quote" className="btn-primary btn-sm">
            <span>Request Quote</span>
            <ArrowUpRight size={15} />
          </Link>

          <button
            type="button"
            className="navbar__toggle"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="navbar__mobile glass-panel">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `navbar__mobile-link ${isActive ? 'is-current' : ''}`
              }
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
          <Link
            to="/quote"
            className="btn-primary"
            style={{ width: '100%', justifyContent: 'center', marginTop: '0.5rem' }}
            onClick={() => setMenuOpen(false)}
          >
            Request Quote
          </Link>
        </div>
      )}
    </header>
  );
}

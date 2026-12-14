import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';
import { SYSTEMS, COMPANY_INFO } from '../data/zainData';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <img
            src="/assets/logo-clean.webp"
            alt="Zain Technical & Integrated Services LLC"
            className="footer-brand__logo"
          />
          <p>
            {COMPANY_INFO.name}. Engineering, contracting, and service provider
            for fire detection &amp; protection, CCTV, electrical, plumbing, and
            LPG systems in the Sultanate of Oman. Established{' '}
            {COMPANY_INFO.established}.
          </p>
        </div>

        <div className="footer-col">
          <h4>Core 3D Systems</h4>
          {SYSTEMS.map((s) => (
            <Link key={s.id} to={`/systems/${s.id}`} className="footer-link-btn">
              {s.name}
            </Link>
          ))}
        </div>

        <div className="footer-col">
          <h4>Company &amp; Contact</h4>
          <Link to="/products" className="footer-link-btn">Products &amp; Brands</Link>
          <Link to="/projects" className="footer-link-btn">Project References</Link>
          <Link to="/certificates" className="footer-link-btn">Certificates &amp; Licenses</Link>
          <Link to="/about" className="footer-link-btn">About, Ethos &amp; Policies</Link>
          <Link to="/quote" className="footer-link-btn">Request a Quote</Link>
          {COMPANY_INFO.phones.map((p) => (
            <a key={p.display} href={p.href} className="footer-contact-item">
              <Phone size={14} />
              <span>{p.display}</span>
            </a>
          ))}
          {COMPANY_INFO.emails.map((em) => (
            <a key={em} href={`mailto:${em}`} className="footer-contact-item">
              <Mail size={14} />
              <span>{em}</span>
            </a>
          ))}
          <div className="footer-contact-item footer-contact-item--addr">
            <MapPin size={14} />
            <span>{COMPANY_INFO.location}</span>
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>
          © {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.
        </span>
        <span>Barka, Sultanate of Oman</span>
      </div>
    </footer>
  );
}

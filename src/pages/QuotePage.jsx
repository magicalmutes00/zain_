import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Send, CheckCircle2, Phone, Mail, MapPin, ShieldCheck } from 'lucide-react';
import SEO from '../components/SEO';
import { SYSTEMS, COMPANY_INFO } from '../data/zainData';

export default function QuotePage() {
  const [searchParams] = useSearchParams();
  const initialParam = searchParams.get('system');

  const [selectedSystems, setSelectedSystems] = useState(['fire']);
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('Muscat / Barka');
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialParam && SYSTEMS.some((s) => s.id === initialParam)) {
      setSelectedSystems([initialParam]);
    }
  }, [initialParam]);

  const toggleSystem = (id) => {
    setSelectedSystems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="page-main">
      <SEO
        title="Request a Technical Scope & Quote"
        path="/quote"
        description="Request a quote for Fire Detection & Protection, CCTV, Electrical, Plumbing, or LPG systems anywhere in Oman. Call +968 9214 4367 or email info@zaintechoman.com."
      />
      <div className="container">
        <div className="page-hero">
          <span className="eyebrow">Quote-First Response · Oman</span>
          <h1>Request a Technical Scope &amp; Quote</h1>
          <p>
            Share your facility location, building type, and required systems.
            Our engineering team will respond with a clear, structured scope.
          </p>
        </div>

        <div className="quote-page-grid">
          <div className="glass-panel quote-page-card">
            {submitted ? (
              <div className="modal-success">
                <div className="modal-success__icon">
                  <CheckCircle2 size={42} color="#2DD4BF" />
                </div>
                <h3>Technical Scope Request Prepared</h3>
                <p>
                  Thank you, <strong>{name || 'Client'}</strong>. Your enquiry for{' '}
                  <strong>
                    {selectedSystems.length
                      ? selectedSystems
                          .map((id) => SYSTEMS.find((s) => s.id === id)?.shortName)
                          .filter(Boolean)
                          .join(', ')
                      : 'Building Systems'}
                  </strong>{' '}
                  in <strong>{location}</strong> is ready.
                </p>
                <p className="modal-success__sub">
                  You can also reach us directly at{' '}
                  <a href={`mailto:${COMPANY_INFO.email}`}>{COMPANY_INFO.email}</a> or{' '}
                  <a href={COMPANY_INFO.phones[0].href}>{COMPANY_INFO.phones[0].display}</a>.
                </p>
                <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', marginTop: '1.25rem' }}>
                  <button
                    type="button"
                    className="btn-glass"
                    onClick={() => setSubmitted(false)}
                  >
                    Submit Another Enquiry
                  </button>
                  <Link to="/" className="btn-primary">
                    Return to 3D Command
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="quote-form">
                <div className="quote-form__head">
                  <h3>Select Required Systems</h3>
                  <p>Choose one or more disciplines for your project.</p>
                </div>

                <div className="quote-form__systems">
                  {SYSTEMS.map((sys) => {
                    const active = selectedSystems.includes(sys.id);
                    return (
                      <button
                        key={sys.id}
                        type="button"
                        onClick={() => toggleSystem(sys.id)}
                        className={`system-chip ${active ? 'is-selected' : ''}`}
                        style={{ '--chip-color': sys.color }}
                      >
                        <span className="system-chip__dot" />
                        {sys.shortName}
                      </button>
                    );
                  })}
                </div>

                <div className="quote-form__grid">
                  <label className="field">
                    <span>Your Name *</span>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ahmed Al Balushi"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </label>

                  <label className="field">
                    <span>Company / Organization</span>
                    <input
                      type="text"
                      placeholder="e.g. Al Batinah Logistics"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                    />
                  </label>

                  <label className="field">
                    <span>Phone / WhatsApp *</span>
                    <input
                      type="tel"
                      required
                      placeholder="+968 9XXX XXXX"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </label>

                  <label className="field">
                    <span>Governorate / Location</span>
                    <select value={location} onChange={(e) => setLocation(e.target.value)}>
                      <option>Muscat / Barka</option>
                      <option>South Al Batinah</option>
                      <option>North Al Batinah (Sohar)</option>
                      <option>Ad Dakhiliyah (Nizwa)</option>
                      <option>Dhofar (Salalah)</option>
                      <option>Other Region in Oman</option>
                    </select>
                  </label>
                </div>

                <label className="field">
                  <span>Project Scope &amp; Building Type</span>
                  <textarea
                    rows={4}
                    placeholder="New installation, upgrade, or AMC maintenance (commercial, industrial, hotel, warehouse)..."
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                  />
                </label>

                <div className="quote-form__footer">
                  <span className="quote-form__direct">
                    Direct line:{' '}
                    <a href={COMPANY_INFO.phones[0].href}>{COMPANY_INFO.phones[0].display}</a>
                  </span>
                  <button type="submit" className="btn-primary">
                    <Send size={15} />
                    <span>Submit Enquiry</span>
                  </button>
                </div>
              </form>
            )}
          </div>

          <aside className="glass-panel quote-sidebar">
            <span className="eyebrow">Direct Engineering Desk</span>
            <h3>ZAIN Technical Oman</h3>
            <p>
              Speak directly with our contracting &amp; maintenance team for urgent
              site surveys, Civil Defense compliance, or AMC renewals.
            </p>

            <div className="quote-sidebar__items">
              {COMPANY_INFO.phones.map((p) => (
                <a key={p.display} href={p.href} className="footer-contact-item">
                  <Phone size={15} color="#F88A32" />
                  <span>{p.display}</span>
                </a>
              ))}
              {COMPANY_INFO.emails.map((em) => (
                <a key={em} href={`mailto:${em}`} className="footer-contact-item">
                  <Mail size={15} color="#F88A32" />
                  <span>{em}</span>
                </a>
              ))}
              <div className="footer-contact-item footer-contact-item--addr">
                <MapPin size={15} color="#F88A32" />
                <span>{COMPANY_INFO.location}</span>
              </div>
              <div className="footer-contact-item">
                <span style={{ color: '#94a3b8', fontSize: '0.82rem' }}>{COMPANY_INFO.workingHours}</span>
              </div>
            </div>

            <div className="quote-sidebar__badge">
              <ShieldCheck size={16} color="#2DD4BF" />
              <span>Design · Supply · Install · Test · Commission · Maintain</span>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

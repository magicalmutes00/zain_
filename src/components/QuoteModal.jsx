import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, Send } from 'lucide-react';
import { SYSTEMS, COMPANY_INFO } from '../data/zainData';

export default function QuoteModal({ isOpen, initialSystemId, onClose }) {
  const [selectedSystems, setSelectedSystems] = useState([]);
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('Muscat / Barka');
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
      setSelectedSystems(initialSystemId ? [initialSystemId] : ['fire']);
    }
  }, [isOpen, initialSystemId]);

  if (!isOpen) return null;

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
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="quote-modal-title">
      <div className="modal-card glass-panel">
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close quote modal"
        >
          <X size={20} />
        </button>

        {submitted ? (
          <div className="modal-success">
            <div className="modal-success__icon">
              <CheckCircle2 size={38} color="#2DD4BF" />
            </div>
            <h3 id="quote-modal-title">Technical Scope Request Prepared</h3>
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
              Reach our engineering desk directly at{' '}
              <a href={`mailto:${COMPANY_INFO.email}`}>{COMPANY_INFO.email}</a> or{' '}
              <a href={COMPANY_INFO.phones[0].href}>{COMPANY_INFO.phones[0].display}</a>.
            </p>
            <button type="button" className="btn-primary" onClick={onClose}>
              Return to 3D Showcase
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="quote-form">
            <div className="quote-form__head">
              <span className="eyebrow">Request Technical Scope</span>
              <h3 id="quote-modal-title">Project Quote &amp; Consultation</h3>
              <p>
                Select the required building &amp; life-safety systems for your site in Oman.
              </p>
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
                rows={3}
                placeholder="New installation, upgrade, or AMC maintenance (commercial, industrial, hotel, warehouse)..."
                value={details}
                onChange={(e) => setDetails(e.target.value)}
              />
            </label>

            <div className="quote-form__footer">
              <span className="quote-form__direct">
                Urgent? Call{' '}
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
    </div>
  );
}

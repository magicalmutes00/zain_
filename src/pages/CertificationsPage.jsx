import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Award, ShieldCheck, CheckCircle2, ZoomIn, X, ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';
import {
  CERTIFICATIONS,
  CERTIFICATE_GALLERY,
  COMPLIANCE_STANDARDS,
} from '../data/zainData';

export default function CertificationsPage() {
  const [activeCert, setActiveCert] = useState(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveCert(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <main className="page-main">
      <SEO
        title="Certificates, Licenses & Standards"
        path="/certificates"
        description="ISO 9001:2015, ISO 14001:2015, ISO 45001:2018, Oman Civil Defense FFFA & Fire Extinguisher licenses, and LPG System Certification aligned with NFPA and BS 5839."
      />
      <div className="container">
        <div className="page-hero">
          <span className="eyebrow">Quality You Can Trust · Oman</span>
          <h1>Certificates, Licenses &amp; Standards</h1>
          <p>
            ZAIN TECHNICAL &amp; INTEGRATED SERVICES LLC maintains ISO
            certifications, Oman Civil Defense approvals, and manufacturer
            accreditations across NFPA, BS 5839, and IEC standards.
          </p>
        </div>

        {/* 6 Certification & Approval Cards */}
        <div className="systems-grid">
          {CERTIFICATIONS.map((cert) => (
            <article key={cert.title} className="lifecycle-card glass-panel">
              <div className="system-card__head">
                <div className="system-card__icon" style={{ '--sys-color': '#F88A32' }}>
                  <Award size={22} color="#F88A32" />
                </div>
                <span className="system-card__code">{cert.subtitle}</span>
              </div>
              <h3>{cert.title}</h3>
              <p>{cert.description}</p>
            </article>
          ))}
        </div>

        {/* Official Certificate Gallery with Lightbox */}
        <section className="content-section">
          <div className="section-header">
            <div>
              <span className="eyebrow">Official Documents</span>
              <h2>Licenses &amp; Authority Approvals</h2>
            </div>
            <p className="section-header__sub">
              Click any certificate or license below to inspect it at full size.
            </p>
          </div>

          {/* First two certificates: Portrait (2-column row) */}
          <div className="cert-portrait-grid">
            {CERTIFICATE_GALLERY.filter((c) => c.orientation === 'portrait').map((item) => (
              <button
                key={item.title}
                type="button"
                className="cert-card glass-panel"
                onClick={() => setActiveCert(item)}
              >
                <div className="cert-card__media cert-card__media--portrait">
                  <img src={item.src} alt={item.title} loading="lazy" />
                  <span className="cert-card__zoom">
                    <ZoomIn size={16} />
                    <span>View Full Size</span>
                  </span>
                </div>
                <div className="cert-card__body">
                  <span className="project-card__loc">{item.category}</span>
                  <h3>{item.title}</h3>
                </div>
              </button>
            ))}
          </div>

          {/* Third certificate (placed below the first two) */}
          <div className="cert-landscape-grid">
            {CERTIFICATE_GALLERY.filter((c) => c.orientation === 'landscape').map((item) => (
              <button
                key={item.title}
                type="button"
                className="cert-card cert-card--single glass-panel"
                onClick={() => setActiveCert(item)}
              >
                <div className="cert-card__media cert-card__media--portrait">
                  <img src={item.src} alt={item.title} loading="lazy" />
                  <span className="cert-card__zoom">
                    <ZoomIn size={16} />
                    <span>View Full Size</span>
                  </span>
                </div>
                <div className="cert-card__body">
                  <span className="project-card__loc">{item.category}</span>
                  <h3>{item.title}</h3>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Compliance Standards */}
        <section className="content-section">
          <div className="lifecycle-card glass-panel">
            <div className="inspector-card__title-row">
              <ShieldCheck size={22} color="#2DD4BF" />
              <h2 style={{ margin: 0, fontSize: '1.35rem' }}>
                Engineering &amp; Code Compliance
              </h2>
            </div>
            <p style={{ marginBottom: '1.15rem' }}>
              All installations, testing, and commissioning deliverables align
              with international and Omani statutory frameworks:
            </p>
            <div className="why-grid">
              {COMPLIANCE_STANDARDS.map((std) => (
                <div key={std} className="why-card" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
                  <CheckCircle2 size={16} color="#F88A32" style={{ flexShrink: 0 }} />
                  <span>{std}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="content-section">
          <div className="cta-banner glass-panel">
            <div>
              <span className="eyebrow">Compliance &amp; Submittals</span>
              <h2>Need official certificates for a tender or Civil Defense submittal?</h2>
              <p>
                Request our latest company profile, Civil Defense licenses, and
                brand authorization letters for your project scope.
              </p>
            </div>
            <Link to="/quote" className="btn-primary">
              <span>Request Documentation</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </section>
      </div>

      {/* Lightbox Modal */}
      {activeCert && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeCert.title}
          onClick={() => setActiveCert(null)}
        >
          <div
            className="cert-lightbox glass-panel"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              onClick={() => setActiveCert(null)}
              aria-label="Close certificate preview"
            >
              <X size={20} />
            </button>
            <img src={activeCert.src} alt={activeCert.title} />
            <div className="cert-lightbox__caption">
              <span className="eyebrow" style={{ marginBottom: '0.2rem' }}>
                {activeCert.category}
              </span>
              <h3>{activeCert.title}</h3>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

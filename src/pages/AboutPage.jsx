import React from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Award,
  Wrench,
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowRight,
  Check,
  Users,
} from 'lucide-react';
import {
  LIFECYCLE_STEPS,
  COMPANY_INFO,
  CORE_VALUES,
  ETHOS_HEADLINE,
  ETHOS,
  QUALITY_POLICY,
  SAFETY_POLICY,
  PROCESS_STEPS,
  WORKFORCE,
} from '../data/zainData';
import SEO from '../components/SEO';

export default function AboutPage() {
  return (
    <main className="page-main">
      <SEO
        title="About Us, Ethos, Quality & Safety Policies"
        path="/about"
        description="Established in 2021 in Barka, Oman — Learn about ZAIN TECHNICAL & INTEGRATED SERVICES LLC, our ethos, quality and safety policies, 10-step process, and workforce."
      />
      <div className="container">
        <div className="page-hero">
          <span className="eyebrow">Established {COMPANY_INFO.established} · Sultanate of Oman</span>
          <h1>About ZAIN Technical &amp; Integrated Services LLC</h1>
          <p>
            An engineering, contracting, and service provider delivering fire
            detection &amp; protection, CCTV, electrical, plumbing, and LPG
            systems for developers, retailers, commercial, industrial, and
            public sites across Oman.
          </p>
        </div>

        {/* Core Pillars + Values */}
        <div className="about-pillars-grid">
          <div className="lifecycle-card glass-panel">
            <ShieldCheck size={24} color="#F88A32" style={{ marginBottom: '0.75rem' }} />
            <h3>Safety-First Engineering</h3>
            <p>
              Every life-safety and building system is designed and installed to
              meet Oman Civil Defense, ROP, NFPA, and IEC statutory compliance.
            </p>
          </div>
          <div className="lifecycle-card glass-panel">
            <Award size={24} color="#38BDF8" style={{ marginBottom: '0.75rem' }} />
            <h3>Quality &amp; Certified Supply</h3>
            <p>
              We source UL/FM, LPCB, and authority-approved pumps, panels,
              valves, and surveillance hardware with full inspection traceability.
            </p>
          </div>
          <div className="lifecycle-card glass-panel">
            <Wrench size={24} color="#2DD4BF" style={{ marginBottom: '0.75rem' }} />
            <h3>24/7 Service &amp; Maintenance</h3>
            <p>
              Our Service &amp; Maintenance Department supports ongoing inspections,
              preventive AMC contracts, and rapid emergency callouts.
            </p>
          </div>
        </div>

        <div className="sector-pills" style={{ marginTop: '1.5rem' }}>
          {CORE_VALUES.map((val) => (
            <span key={val} className="sector-pill" style={{ borderColor: 'rgba(248, 138, 50, 0.35)' }}>
              <Check size={13} color="#F88A32" />
              {val}
            </span>
          ))}
        </div>

        {/* Our Ethos */}
        <section className="content-section">
          <div className="section-header">
            <div>
              <span className="eyebrow">Our Ethos</span>
              <h2>“{ETHOS_HEADLINE}”</h2>
            </div>
            <p className="section-header__sub">
              Reworks cost money and impact reputation. Every team member commits
              to tidy execution, accountability, and continuous CPD learning.
            </p>
          </div>

          <div className="lifecycle-grid">
            {ETHOS.map((item) => (
              <div key={item.title} className="lifecycle-card glass-panel">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Quality & Safety Policies */}
        <section className="content-section">
          <div className="brand-mapping-grid">
            <div className="lifecycle-card glass-panel">
              <span className="eyebrow">ISO-Aligned Commitment</span>
              <h3>Quality Policy</h3>
              <ul className="inspector-card__list" style={{ marginTop: '0.85rem' }}>
                {QUALITY_POLICY.map((pt) => (
                  <li key={pt}>
                    <Check size={14} color="#F88A32" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lifecycle-card glass-panel">
              <span className="eyebrow">Zero-Harm Operations</span>
              <h3>Safety Policy</h3>
              <ul className="inspector-card__list" style={{ marginTop: '0.85rem' }}>
                {SAFETY_POLICY.map((pt) => (
                  <li key={pt}>
                    <ShieldCheck size={14} color="#2DD4BF" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 10-Step Process + 6-Stage Lifecycle */}
        <section className="content-section">
          <div className="section-header">
            <div>
              <span className="eyebrow">10-Step Execution Sequence</span>
              <h2>End-to-End Engineering Lifecycle</h2>
            </div>
          </div>

          <div className="process-strip">
            {PROCESS_STEPS.map((step, idx) => (
              <div key={step} className="process-pill glass-panel">
                <span>{String(idx + 1).padStart(2, '0')}</span>
                <strong>{step}</strong>
              </div>
            ))}
          </div>

          <div className="lifecycle-grid" style={{ marginTop: '1.5rem' }}>
            {LIFECYCLE_STEPS.map((item) => (
              <div key={item.step} className="lifecycle-card glass-panel">
                <span className="lifecycle-card__num">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Workforce */}
        <section className="content-section">
          <div className="lifecycle-card glass-panel">
            <div className="inspector-card__title-row">
              <Users size={20} color="#F88A32" />
              <h3 style={{ margin: 0 }}>The Workforce</h3>
            </div>
            <p style={{ marginBottom: '1rem' }}>
              Integrated technical leadership and field specialists supporting
              budgeting, design, construction, and lifecycle operations:
            </p>
            <div className="sector-pills">
              {WORKFORCE.map((role) => (
                <span key={role} className="sector-pill">
                  {role}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Oman HQ Contact */}
        <section className="content-section">
          <div className="cta-banner glass-panel">
            <div>
              <span className="eyebrow">Oman Headquarters</span>
              <h2>Barka, South Al Batinah</h2>
              <p>{COMPANY_INFO.location}</p>
              <div className="about-contact-row">
                {COMPANY_INFO.phones.map((p) => (
                  <a key={p.display} href={p.href} className="footer-contact-item">
                    <Phone size={15} />
                    <span>{p.display}</span>
                  </a>
                ))}
                {COMPANY_INFO.emails.map((em) => (
                  <a key={em} href={`mailto:${em}`} className="footer-contact-item">
                    <Mail size={15} />
                    <span>{em}</span>
                  </a>
                ))}
                <span className="footer-contact-item">
                  <Clock size={15} />
                  <span>{COMPANY_INFO.workingHours}</span>
                </span>
                <span className="footer-contact-item">
                  <MapPin size={15} />
                  <span>Near ROP Barka</span>
                </span>
              </div>
            </div>
            <Link to="/quote" className="btn-primary">
              <span>Request Technical Scope</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}

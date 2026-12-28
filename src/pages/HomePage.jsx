import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Flame,
  Camera,
  Zap,
  Droplets,
  Gauge,
  Compass,
  ArrowRight,
  Phone,
  ShieldCheck,
  Layers,
  X,
  Check,
  Award,
} from 'lucide-react';
import ZainScene from '../components/ZainScene';
import SEO from '../components/SEO';
import { SYSTEMS, PROJECTS, COMPANY_INFO, STATS, BRANDS } from '../data/zainData';

const SYSTEM_ICONS = {
  fire: Flame,
  cctv: Camera,
  electrical: Zap,
  plumbing: Droplets,
  lpg: Gauge,
};

const HIGHLIGHTS = [
  {
    num: '01',
    title: 'Fire systems expertise',
    desc: 'Detection, suppression and fire pump delivery coordinated as one working system.',
    image: '/assets/home/fire-alarm-control-panel.jpg',
    bullets: [
      'Detection & alarm systems',
      'Suppression, hydrants & sprinklers',
      'Fire pump sets & maintenance',
    ],
  },
  {
    num: '02',
    title: 'Defined scope of supply',
    desc: 'Clear design, product and installation responsibilities through project delivery.',
    image: '/assets/home/cctv-camera.jpg',
    bullets: [
      'Design & supply coordination',
      'Installation to agreed scope',
      'Structured handover documentation',
    ],
  },
  {
    num: '03',
    title: 'Commissioning & maintenance',
    desc: 'Testing, commissioning and service support that keeps systems ready for operation.',
    image: '/assets/home/plumbing-installation.jpg',
    bullets: [
      'Testing & commissioning',
      'Planned maintenance support',
      'Electrical, plumbing & LPG systems',
    ],
  },
];

const SECTORS = [
  {
    title: 'Commercial buildings',
    sub: 'Offices, retail and business facilities',
    image: '/assets/home/pexels-matreding-15113048.jpg',
  },
  {
    title: 'Industrial sites',
    sub: 'Operational and project environments',
    image: '/assets/home/pexels-miltonxavi-9376279.jpg',
  },
  {
    title: 'Government & public',
    sub: 'Offices and public-use facilities',
    image: '/assets/home/pexels-alshreef-40346166.jpg',
  },
  {
    title: 'Residential',
    sub: 'Homes and mixed-use properties',
    image: '/assets/home/pexels-loc-ho-37352142.jpg',
  },
];

export default function HomePage() {
  const [activeSystemId, setActiveSystemId] = useState(null);

  const activeSystem = useMemo(
    () => SYSTEMS.find((s) => s.id === activeSystemId) || null,
    [activeSystemId]
  );

  const featuredProjects = PROJECTS.filter((p) =>
    ['al-madina-complex', 'hala-hotel-suites', 'barka-fire-pump-room'].includes(p.id)
  );

  return (
    <>
      <SEO
        path="/"
        description="ZAIN TECHNICAL & INTEGRATED SERVICES LLC (Est. 2021, Oman) — Interactive 3D showcase of Fire Detection & Protection, CCTV, Electrical, Plumbing, and LPG building systems."
      />
      {/* HERO + INTERACTIVE 3D COMMAND VIEWPORT (UNTOUCHED) */}
      <section id="hero" className="hero-section">
        <ZainScene
          activeSystemId={activeSystemId}
          onSelectSystem={setActiveSystemId}
        />

        <div className="hero-scrim hero-scrim--left" aria-hidden="true" />
        <div className="hero-scrim hero-scrim--bottom" aria-hidden="true" />

        <div className="hero-overlay">
          <div className="hero-grid">
            <div className="hero-copy">
              <div className="hero-badge glass-pill">
                <span className="hero-badge__dot" />
                <span>EST. 2021 · SULTANATE OF OMAN</span>
              </div>

              <h1 className="hero-title">
                Engineering systems that{' '}
                <span className="text-gradient">protect lives</span> and
                property.
              </h1>

              <p className="hero-lead">
                Interactive 3D command view of{' '}
                <strong>ZAIN TECHNICAL &amp; INTEGRATED SERVICES LLC</strong> —
                fire detection &amp; protection, CCTV, electrical, plumbing, and
                LPG systems engineered across Oman.
              </p>

              <div className="hero-cta-row">
                <Link
                  to={activeSystemId ? `/quote?system=${activeSystemId}` : '/quote'}
                  className="btn-primary"
                >
                  <span>Request a Quote</span>
                  <ArrowRight size={16} />
                </Link>
                <Link to="/systems" className="btn-glass">
                  <span>Explore 3D Systems</span>
                </Link>
              </div>

              <div className="orbit-hint">
                <Compass size={14} />
                <span>
                  Drag to orbit 3D facility · Scroll to zoom · Click any glowing
                  3D equipment node
                </span>
              </div>
            </div>

            <div className="hero-inspector-wrap">
              {activeSystem ? (
                <aside
                  className="inspector-card glass-panel"
                  style={{ '--sys-color': activeSystem.color }}
                >
                  <div className="inspector-card__top">
                    <span className="inspector-card__code">
                      {activeSystem.code} · LIVE 3D FOCUS
                    </span>
                    <button
                      type="button"
                      className="inspector-card__close"
                      onClick={() => setActiveSystemId(null)}
                      aria-label="Reset 3D camera to overview"
                    >
                      <X size={16} />
                    </button>
                  </div>

                  <div className="inspector-card__title-row">
                    {React.createElement(SYSTEM_ICONS[activeSystem.id], {
                      size: 22,
                      color: activeSystem.color,
                    })}
                    <h2>{activeSystem.name}</h2>
                  </div>

                  <p className="inspector-card__desc">{activeSystem.summary}</p>

                  <ul className="inspector-card__list">
                    {activeSystem.deliverables.map((item) => (
                      <li key={item}>
                        <Check size={14} color={activeSystem.color} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="inspector-card__footer">
                    <span className="inspector-card__std">
                      <ShieldCheck size={14} />
                      {activeSystem.standard}
                    </span>
                    <Link
                      to={`/systems/${activeSystem.id}`}
                      className="btn-primary btn-sm"
                    >
                      Open 3D Spec
                    </Link>
                  </div>
                </aside>
              ) : (
                <aside className="inspector-card inspector-card--overview glass-panel">
                  <div className="inspector-card__top">
                    <span className="inspector-card__code">
                      FACILITY TELEMETRY · OVERVIEW
                    </span>
                  </div>
                  <div className="inspector-card__title-row">
                    <Layers size={20} color="#F88A32" />
                    <h2>Integrated Life-Safety Core</h2>
                  </div>
                  <p className="inspector-card__desc">
                    Select any of the 5 realistic 3D engineering assemblies in
                    the scene or use the command dock below to inspect.
                  </p>
                  <div className="overview-metrics">
                    <div>
                      <strong>2021</strong>
                      <span>Established in Oman</span>
                    </div>
                    <div>
                      <strong>5</strong>
                      <span>Core Disciplines</span>
                    </div>
                    <div>
                      <strong>6-Stage</strong>
                      <span>End-to-End Delivery</span>
                    </div>
                  </div>
                </aside>
              )}
            </div>
          </div>

          <div className="system-dock-wrap">
            <div
              className="system-dock glass-panel"
              role="tablist"
              aria-label="3D System Camera Selector"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeSystemId === null}
                className={`dock-btn ${activeSystemId === null ? 'is-active' : ''}`}
                style={{ '--dock-color': '#F88A32' }}
                onClick={() => setActiveSystemId(null)}
              >
                <Compass size={15} />
                <span>Overview</span>
              </button>

              {SYSTEMS.map((sys) => {
                const Icon = SYSTEM_ICONS[sys.id];
                const active = activeSystemId === sys.id;
                return (
                  <button
                    key={sys.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`dock-btn ${active ? 'is-active' : ''}`}
                    style={{ '--dock-color': sys.color }}
                    onClick={() => setActiveSystemId(active ? null : sys.id)}
                  >
                    <Icon size={15} />
                    <span>{sys.shortName}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 1. STAT BAND (from D:\dev\zain) */}
      <section className="stats-band" aria-label="Key company facts">
        <div className="container stats-grid">
          {STATS.map((stat) => (
            <div key={stat.label} className="stat-glass glass-panel">
              <span className="stat-glass__val">{stat.value}</span>
              <span className="stat-glass__label">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 2. ABOUT SPLIT (from D:\dev\zain) */}
      <section className="content-section">
        <div className="container about-split-grid">
          <figure className="about-split-figure glass-panel">
            <div className="about-split-photo">
              <img
                src="/assets/projects/project-fire-pump-room-installation.webp"
                alt="Fire pump room installation showing piping, valves and pump equipment"
                loading="lazy"
              />
            </div>
            <figcaption className="about-split-caption">
              <strong>Project reference</strong> — Fire pump room installation. Scope details available on request.
            </figcaption>
          </figure>

          <div className="about-split-content">
            <span className="eyebrow">About Zain Technical</span>
            <h2>
              A technical partner for{' '}
              <span className="text-gradient">life safety and building systems.</span>
            </h2>
            <p className="about-split-lead">
              Established in 2021 in Oman, ZAIN TECHNICAL &amp; INTEGRATED SERVICES LLC
              delivers fire detection and protection, CCTV, electrical, plumbing and LPG
              systems for commercial, industrial, residential and public sites.
            </p>
            <p className="about-split-body">
              From design and supply to installation, testing, commissioning and maintenance,
              we coordinate the technical scope so building systems are delivered with clarity
              and readiness.
            </p>

            <div className="about-split-stats">
              <div className="about-split-stat glass-panel">
                <strong>2021</strong>
                <span>Established in Oman</span>
              </div>
              <div className="about-split-stat glass-panel">
                <strong>5</strong>
                <span>Core system disciplines</span>
              </div>
              <div className="about-split-stat glass-panel">
                <strong>End-to-end</strong>
                <span>Design through maintenance</span>
              </div>
            </div>

            <div className="hero-cta-row" style={{ marginBottom: 0 }}>
              <Link to="/about" className="btn-glass">
                <span>About ZAIN</span>
                <ArrowRight size={15} />
              </Link>
              <Link to="/quote" className="btn-primary">
                <span>Request a Quote</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. STATEMENT BAND (from D:\dev\zain) */}
      <section className="content-section" style={{ paddingTop: '1.5rem' }}>
        <div className="container">
          <div className="statement-band glass-panel">
            <span className="eyebrow">Engineering • Supply • Install • Maintain</span>
            <h2>Fire safety and building systems, delivered with discipline.</h2>
            <p>
              ZAIN TECHNICAL provides design, supply, installation, testing, commissioning
              and maintenance for fire, CCTV, electrical, plumbing and LPG systems across Oman.
            </p>
          </div>
        </div>
      </section>

      {/* 4. WHY ZAIN TECHNICAL — HIGHLIGHTS (from D:\dev\zain) */}
      <section className="content-section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">Why Zain Technical</span>
              <h2>One technical partner for critical building systems.</h2>
            </div>
            <p className="section-header__sub">
              A single-point scope across design, supply, installation, testing,
              commissioning and maintenance.
            </p>
          </div>

          <div className="projects-grid">
            {HIGHLIGHTS.map((item) => (
              <article key={item.num} className="highlight-card glass-panel">
                <div className="highlight-card__photo">
                  <img src={item.image} alt={item.title} loading="lazy" />
                </div>
                <div className="highlight-card__body">
                  <span className="lifecycle-card__num">{item.num}</span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                  <ul className="system-card__list" style={{ marginBottom: 0 }}>
                    {item.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. HOW WE WORK — DELIVERY PROCESS (from D:\dev\zain) */}
      <section className="content-section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">How We Work</span>
              <h2>From requirement to ongoing support</h2>
            </div>
            <p className="section-header__sub">
              A clear delivery process helps clients understand scope, responsibilities
              and next steps before work begins.
            </p>
          </div>

          <div className="lifecycle-grid">
            <article className="lifecycle-card glass-panel">
              <span className="lifecycle-card__num">01</span>
              <h3>Review requirement</h3>
              <p>We understand the site, building type, system need and project objective.</p>
            </article>
            <article className="lifecycle-card glass-panel">
              <span className="lifecycle-card__num">02</span>
              <h3>Design &amp; supply</h3>
              <p>We propose suitable systems and products based on the requirement and scope.</p>
            </article>
            <article className="lifecycle-card glass-panel">
              <span className="lifecycle-card__num">03</span>
              <h3>Install, test &amp; maintain</h3>
              <p>Installation, testing, commissioning and maintenance support are coordinated by our technical teams.</p>
            </article>
          </div>
        </div>
      </section>

      {/* 6. SECTORS WE SERVE (from D:\dev\zain) */}
      <section className="content-section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">Sectors We Serve</span>
              <h2>Built for the environments that depend on readiness.</h2>
            </div>
            <p className="section-header__sub">
              Commercial, industrial, public and residential sites across Oman.
            </p>
          </div>

          <div className="sector-tiles-grid">
            {SECTORS.map((sec) => (
              <figure key={sec.title} className="sector-tile">
                <img src={sec.image} alt={sec.title} loading="lazy" />
                <div className="sector-tile__veil" aria-hidden="true" />
                <figcaption className="sector-tile__caption">
                  <strong>{sec.title}</strong>
                  <span>{sec.sub}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 7. PROJECT REFERENCES + SUPPORT BOXES (from D:\dev\zain) */}
      <section className="content-section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">Project References</span>
              <h2>Work delivered across Oman.</h2>
            </div>
            <Link to="/projects" className="btn-glass btn-sm">
              <span>View All 10 Projects</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="projects-grid">
            {featuredProjects.map((project) => (
              <article key={project.id} className="project-card glass-panel">
                <div className="project-card__media">
                  <img src={project.image} alt={project.title} loading="lazy" />
                  <span className="project-card__tag">{project.category}</span>
                </div>
                <div className="project-card__body">
                  <span className="project-card__loc">{project.location}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="lifecycle-grid" style={{ marginTop: '1.5rem' }}>
            <div className="lifecycle-card glass-panel">
              <h3>Standards &amp; approvals</h3>
              <p style={{ marginBottom: '1rem' }}>
                Applicable standards, authority approvals and certifications are shared
                for the confirmed project scope.
              </p>
              <Link to="/certificates" className="btn-glass btn-sm">
                View certificates
              </Link>
            </div>
            <div className="lifecycle-card glass-panel">
              <h3>Products &amp; brands</h3>
              <p style={{ marginBottom: '1rem' }}>
                UL/FM-approved fire pumps, panels, suppression and surveillance equipment
                from global manufacturers.
              </p>
              <Link to="/products" className="btn-glass btn-sm">
                View products
              </Link>
            </div>
            <div className="lifecycle-card glass-panel">
              <h3>Project details on request</h3>
              <p style={{ marginBottom: '1rem' }}>
                Share your site and required systems to receive scope, product and
                delivery guidance.
              </p>
              <Link to="/quote" className="btn-glass btn-sm">
                Request a quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 8. APPROVED BRANDS */}
      <section className="content-section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">Approved Global Manufacturers</span>
              <h2>Trusted Brands We Supply &amp; Service</h2>
            </div>
            <Link to="/products" className="btn-glass btn-sm">
              <span>Explore Products</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="brands-grid">
            {BRANDS.map((b) => (
              <div key={b} className="brand-chip glass-panel">
                <Award size={15} color="#F88A32" />
                <span>{b}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FINAL CTA BANNER */}
      <section className="content-section">
        <div className="container">
          <div className="cta-banner glass-panel">
            <div>
              <span className="eyebrow">Ready When You Are</span>
              <h2>Get a clear, technical scope for your next project.</h2>
              <p>
                Whether it’s a new installation, upgrade or maintenance requirement,
                share the details and we’ll respond with the right next step.
              </p>
            </div>
            <div className="cta-banner__actions">
              <Link to="/quote" className="btn-primary">
                <span>Request a Quote</span>
                <ArrowRight size={16} />
              </Link>
              <a href={COMPANY_INFO.phones[0].href} className="btn-glass">
                <Phone size={15} />
                <span>Call us</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Calendar, Building2 } from 'lucide-react';
import SEO from '../components/SEO';
import { PROJECTS, PROJECT_GALLERY } from '../data/zainData';

export default function ProjectsPage() {
  const [activeStatus, setActiveStatus] = useState('All');
  const [activeCategory, setActiveCategory] = useState('All');

  const statusTabs = ['All', 'Completed', 'Ongoing'];
  const categories = ['All', 'Fire Protection', 'Fire Detection', 'Electrical', 'CCTV'];

  const filtered = PROJECTS.filter((p) => {
    const statusOk =
      activeStatus === 'All' || p.status === activeStatus.toLowerCase();
    const catOk =
      activeCategory === 'All' || p.category === activeCategory;
    return statusOk && catOk;
  });

  return (
    <main className="page-main">
      <SEO
        title="Projects Delivered Across Oman"
        path="/projects"
        description="Completed and ongoing fire protection, fire detection, electrical, and CCTV projects across Muscat, Barka, Sohar, Salalah, Duqm, Nizwa, Ibri, and Sur in Oman."
      />
      <div className="container">
        <div className="page-hero">
          <span className="eyebrow">Field Execution · 200+ Projects Delivered</span>
          <h1>Projects We’ve Delivered Across Oman</h1>
          <p>
            From iconic commercial buildings and hospitality suites to critical
            industrial fire pump rooms and municipal surveillance across Muscat,
            Barka, Sohar, Salalah, Duqm, Nizwa, Ibri, and Sur.
          </p>
        </div>

        {/* Status Tabs + Category Filters */}
        <div className="projects-filters-wrap">
          <div className="filter-bar">
            {statusTabs.map((tab) => {
              const count =
                tab === 'All'
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.status === tab.toLowerCase()).length;
              return (
                <button
                  key={tab}
                  type="button"
                  className={`dock-btn ${activeStatus === tab ? 'is-active' : ''}`}
                  style={{ '--dock-color': '#38BDF8' }}
                  onClick={() => setActiveStatus(tab)}
                >
                  <span>{tab}</span>
                  <span className="filter-count">{count}</span>
                </button>
              );
            })}
          </div>

          <div className="filter-bar">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`dock-btn ${activeCategory === cat ? 'is-active' : ''}`}
                style={{ '--dock-color': '#F88A32' }}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Full Projects Grid */}
        <div className="projects-grid">
          {filtered.map((project) => (
            <article key={project.id} className="project-card glass-panel">
              <div className="project-card__media">
                <img src={project.image} alt={project.title} loading="lazy" />
                <span className="project-card__tag">{project.category}</span>
                <span
                  className={`project-card__status ${
                    project.status === 'ongoing' ? 'is-ongoing' : ''
                  }`}
                >
                  {project.status === 'ongoing' ? 'Ongoing' : 'Completed'}
                </span>
              </div>
              <div className="project-card__body">
                <div className="project-card__meta-row">
                  <span className="project-card__loc">
                    <MapPin size={12} /> {project.location}
                  </span>
                  <span className="project-card__loc">
                    <Calendar size={12} /> {project.year}
                  </span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-card__client">
                  <Building2 size={13} color="#F88A32" />
                  <span>Client: {project.client}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Field Installation Gallery */}
        <section className="content-section">
          <div className="section-header">
            <div>
              <span className="eyebrow">Site &amp; Pump Room Photography</span>
              <h2>Field Installation Gallery</h2>
            </div>
          </div>

          <div className="gallery-grid">
            {PROJECT_GALLERY.map((item) => (
              <figure key={item.title} className="gallery-card glass-panel">
                <div className="gallery-card__media">
                  <img src={item.image} alt={item.title} loading="lazy" />
                  <span className="project-card__tag">{item.tag}</span>
                </div>
                <figcaption className="gallery-card__cap">{item.title}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <div className="cta-banner glass-panel" style={{ marginTop: '3.5rem' }}>
          <div>
            <span className="eyebrow">Need References or Approvals?</span>
            <h2>Request project-specific technical documentation</h2>
            <p>
              Share your building type and required systems to receive relevant
              case references and compliance guidance.
            </p>
          </div>
          <Link to="/quote" className="btn-primary">
            <span>Request a Quote</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </main>
  );
}

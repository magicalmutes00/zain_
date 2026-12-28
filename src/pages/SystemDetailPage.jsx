import React from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, ShieldCheck, Building2 } from 'lucide-react';
import EquipmentViewer3D from '../components/EquipmentViewer3D';
import SEO from '../components/SEO';
import { SYSTEMS } from '../data/zainData';

export default function SystemDetailPage() {
  const { systemId } = useParams();
  const system = SYSTEMS.find((s) => s.id === systemId);

  if (!system) {
    return <Navigate to="/systems" replace />;
  }

  return (
    <main className="page-main">
      <SEO
        title={`${system.name} (3D Specification)`}
        path={`/systems/${system.id}`}
        description={system.summary}
      />
      <div className="container">
        <Link to="/systems" className="back-link">
          <ArrowLeft size={15} />
          <span>Back to All 3D Systems</span>
        </Link>

        <div className="detail-layout">
          <div className="detail-viewer-card glass-panel">
            <EquipmentViewer3D
              systemId={system.id}
              accentColor={system.color}
              height="460px"
            />
          </div>

          <div className="detail-info-card glass-panel" style={{ '--sys-color': system.color }}>
            <span className="eyebrow">{system.code} · INTERACTIVE 3D SPECIFICATION</span>
            <h1>{system.name}</h1>
            <p className="detail-info-card__summary">{system.summary}</p>

            <div className="detail-block">
              <h3>Technical Deliverables</h3>
              <ul className="inspector-card__list">
                {system.deliverables.map((item) => (
                  <li key={item}>
                    <Check size={15} color={system.color} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="detail-block">
              <h3>Applicable Sectors in Oman</h3>
              <div className="sector-pills">
                {system.sectors.map((sec) => (
                  <span key={sec} className="sector-pill">
                    <Building2 size={13} />
                    {sec}
                  </span>
                ))}
              </div>
            </div>

            <div className="detail-block">
              <span className="inspector-card__std">
                <ShieldCheck size={15} />
                Compliance: {system.standard}
              </span>
            </div>

            <div className="detail-actions">
              <Link to={`/quote?system=${system.id}`} className="btn-primary">
                <span>Request Quote for {system.shortName}</span>
                <ArrowRight size={16} />
              </Link>
              <Link to="/" className="btn-glass">
                <span>View in Facility 3D</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

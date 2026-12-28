import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Flame, Camera, Zap, Droplets, Gauge, ShieldCheck, Check } from 'lucide-react';
import EquipmentViewer3D from '../components/EquipmentViewer3D';
import SEO from '../components/SEO';
import { SYSTEMS } from '../data/zainData';

const SYSTEM_ICONS = {
  fire: Flame,
  cctv: Camera,
  electrical: Zap,
  plumbing: Droplets,
  lpg: Gauge,
};

export default function SystemsPage() {
  const [selectedId, setSelectedId] = useState('fire');
  const active = SYSTEMS.find((s) => s.id === selectedId) || SYSTEMS[0];
  const ActiveIcon = SYSTEM_ICONS[active.id];

  return (
    <main className="page-main">
      <SEO
        title="3D Building & Life-Safety Systems"
        path="/systems"
        description="Explore Zain Technical's 5 core engineering disciplines in 3D: Fire Detection & Protection, CCTV & ELV Security, Electrical, Plumbing, and LPG systems in Oman."
      />
      <div className="container">
        <div className="page-hero">
          <span className="eyebrow">3D Engineering Catalog</span>
          <h1>Integrated Building &amp; Life-Safety Systems</h1>
          <p>
            Select any of Zain’s five core engineering disciplines to inspect its
            3D equipment assembly, rotate 360°, or open its full technical specification.
          </p>
        </div>

        <div className="systems-hub-grid">
          {/* Left: System Selector List */}
          <div className="systems-hub-list">
            {SYSTEMS.map((sys) => {
              const Icon = SYSTEM_ICONS[sys.id];
              const isSelected = sys.id === active.id;
              return (
                <button
                  key={sys.id}
                  type="button"
                  onClick={() => setSelectedId(sys.id)}
                  className={`hub-tab glass-panel ${isSelected ? 'is-selected' : ''}`}
                  style={{ '--sys-color': sys.color }}
                >
                  <div className="system-card__icon">
                    <Icon size={20} color={sys.color} />
                  </div>
                  <div className="hub-tab__text">
                    <span className="system-card__code">{sys.code}</span>
                    <strong>{sys.name}</strong>
                  </div>
                  <ArrowRight size={16} className="hub-tab__arrow" />
                </button>
              );
            })}
          </div>

          {/* Right: Single Shared 3D Stage + Active System Details */}
          <div className="systems-hub-stage glass-panel" style={{ '--sys-color': active.color }}>
            <EquipmentViewer3D
              systemId={active.id}
              accentColor={active.color}
              height="380px"
            />

            <div className="systems-hub-stage__body">
              <div className="system-card__head">
                <div className="inspector-card__title-row" style={{ marginBottom: 0 }}>
                  <ActiveIcon size={22} color={active.color} />
                  <h2 style={{ margin: 0 }}>{active.name}</h2>
                </div>
                <span className="inspector-card__std">
                  <ShieldCheck size={14} />
                  {active.standard}
                </span>
              </div>

              <p className="system-card__summary" style={{ marginTop: '0.75rem' }}>
                {active.summary}
              </p>

              <ul className="inspector-card__list">
                {active.deliverables.map((d) => (
                  <li key={d}>
                    <Check size={14} color={active.color} />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>

              <div className="system-showcase-row__actions">
                <Link to={`/systems/${active.id}`} className="btn-primary btn-sm">
                  <span>Full 3D Specification</span>
                  <ArrowRight size={14} />
                </Link>
                <Link to={`/quote?system=${active.id}`} className="btn-glass btn-sm">
                  <span>Request Quote</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

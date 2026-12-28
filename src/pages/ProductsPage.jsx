import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, PackageCheck, ShieldCheck, Award } from 'lucide-react';
import SEO from '../components/SEO';
import { PRODUCTS, BRANDS, PRODUCT_BRANDS, WHY_CHOOSE_US } from '../data/zainData';

export default function ProductsPage() {
  return (
    <main className="page-main">
      <SEO
        title="Fire Safety Products & Approved Brands"
        path="/products"
        description="UL/FM fire pumps, FM-200 systems, fire alarm panels, extinguishers, hydrants, and emergency lighting from Tyco, Honeywell, Gent, NAFFCO, Dahua, AL Aman, Elite, and SHIELD in Oman."
      />
      <div className="container">
        <div className="page-hero">
          <span className="eyebrow">Certified Equipment Supply · Oman</span>
          <h1>Fire Safety &amp; Building Products</h1>
          <p>
            ZAIN TECHNICAL &amp; INTEGRATED SERVICES LLC trades, supplies,
            installs, and maintains UL/FM-approved fire protection, detection,
            and building safety equipment from globally trusted manufacturers.
          </p>
        </div>

        {/* Approved Brand Partners */}
        <section className="content-section" style={{ paddingTop: '0.5rem' }}>
          <div className="section-header">
            <div>
              <span className="eyebrow">Authorized &amp; Trusted Manufacturers</span>
              <h2>Approved Global Brands</h2>
            </div>
          </div>

          <div className="brands-grid">
            {BRANDS.map((brand) => (
              <div key={brand} className="brand-chip glass-panel">
                <Award size={16} color="#F88A32" />
                <span>{brand}</span>
              </div>
            ))}
          </div>

          <div className="brand-mapping-grid" style={{ marginTop: '1.5rem' }}>
            {Object.entries(PRODUCT_BRANDS).map(([category, list]) => (
              <div key={category} className="lifecycle-card glass-panel">
                <span className="eyebrow">Category Specialization</span>
                <h3>{category}</h3>
                <div className="sector-pills" style={{ marginTop: '0.75rem' }}>
                  {list.map((b) => (
                    <span key={b} className="sector-pill">
                      {b}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 12 Product Categories */}
        <section className="content-section">
          <div className="section-header">
            <div>
              <span className="eyebrow">Equipment Range</span>
              <h2>12 Core Product Lines</h2>
            </div>
            <Link to="/systems/fire" className="btn-glass btn-sm">
              <span>Inspect Fire Pump in 3D</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="products-catalog-grid">
            {PRODUCTS.map((product, idx) => (
              <div key={product} className="product-item-card glass-panel">
                <div className="product-item-card__top">
                  <PackageCheck size={18} color="#F88A32" />
                  <span className="system-card__code">
                    PRD-{String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3>{product}</h3>
                <Link to="/quote?system=fire" className="btn-link">
                  <span>Request Supply Quote</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="content-section">
          <div className="section-header">
            <div>
              <span className="eyebrow">Why Zain Technical</span>
              <h2>Engineering &amp; Supply Standards</h2>
            </div>
          </div>
          <div className="why-grid">
            {WHY_CHOOSE_US.map((item) => (
              <div key={item} className="why-card glass-panel">
                <ShieldCheck size={17} color="#2DD4BF" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

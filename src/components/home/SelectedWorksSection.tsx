import { Link } from 'react-router-dom';
import { PROJECTS } from '../../data/projects';
import { ProductCard } from '../shop/ProductCard';

export function SelectedWorksSection() {
  return (
    <section aria-label="代表性创作系列">
      <div className="section-head-bar">
        <div>
          <p className="section-eyebrow">SELECTED WORKS / CURRENT COLLECTION</p>
          <h2 className="section-title">当期创作陈列 · 06 ITEMS</h2>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <span className="mono" style={{ fontSize: 11.5, color: '#585852' }}>
            框架是理性的，内容是感性的
          </span>
          <Link to="/shop" className="btn-editorial-primary" style={{ padding: '8px 14px' }}>
            VIEW SHOP ALL →
          </Link>
        </div>
      </div>

      <div className="catalog-grid-wrapper">
        <div className="catalog-grid">
          {PROJECTS.map((project) => (
            <ProductCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

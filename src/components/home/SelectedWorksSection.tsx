import { Link } from 'react-router-dom';
import { PROJECTS } from '../../data/projects';
import { ProductCard } from '../shop/ProductCard';

export function SelectedWorksSection() {
  return (
    <section aria-label="代表性创作系列">
      <div className="section-head-bar">
        <div>
          <p className="section-eyebrow">CURRENT COLLECTION · ISSUE 001</p>
          <h2 className="section-title">SELECTED WORKS</h2>
        </div>

        <Link to="/shop" className="btn-editorial-primary" style={{ padding: '9px 16px' }}>
          SHOP ALL (06) →
        </Link>
      </div>

      <div className="catalog-grid-wrapper">
        <div className="catalog-grid cols-3">
          {PROJECTS.map((project) => (
            <ProductCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

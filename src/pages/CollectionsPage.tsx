import { Link } from 'react-router-dom';
import { COLLECTION_SERIES } from '../data/futureArchives';
import { PROJECTS } from '../data/projects';
import { ProductCard } from '../components/shop/ProductCard';

export function CollectionsPage() {
  return (
    <div>
      <section
        className="dot-paper"
        style={{ borderBottom: '1.5px solid #222', padding: '38px var(--gutter)' }}
      >
        <div className="container" style={{ paddingInline: 0 }}>
          <p className="section-eyebrow">COLLECTIONS · 主题系列策展</p>
          <h1 className="section-title" style={{ fontSize: 'clamp(28px, 3.8vw, 44px)', marginBottom: 10 }}>
            按创作母题浏览不同系列
          </h1>
          <p style={{ margin: 0, fontSize: 14.5, color: '#585852', maxWidth: '62ch' }}>
            借鉴独立服装品牌的季度胶囊系列逻辑，把六个作品按照“空间尺度”“日常灵光工具”“记忆与社群”三条脉络重新编组。
          </p>
        </div>
      </section>

      {COLLECTION_SERIES.map((series) => {
        const items = PROJECTS.filter((p) => series.projectSlugs.includes(p.slug));
        return (
          <section key={series.id} style={{ borderBottom: '1.5px solid #222' }}>
            <div
              style={{
                background: series.accent,
                color: series.accent === '#DE9ABF' ? '#222222' : '#F5F1E7',
                padding: '26px var(--gutter)',
                borderBottom: '1.5px solid #222',
              }}
            >
              <div
                className="container"
                style={{
                  paddingInline: 0,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-end',
                  flexWrap: 'wrap',
                  gap: 14,
                }}
              >
                <div>
                  <div className="mono" style={{ fontSize: 11, fontWeight: 700, opacity: 0.9 }}>
                    {series.issueTag}
                  </div>
                  <h2 style={{ margin: '4px 0', fontSize: 28, fontWeight: 900 }}>
                    {series.title} · {series.cnTitle}
                  </h2>
                  <p style={{ margin: 0, fontSize: 14, maxWidth: '58ch', opacity: 0.94 }}>
                    {series.description}
                  </p>
                </div>
                <Link to="/shop" className="btn-editorial-primary">
                  IN SHOP ALL ({items.length}) →
                </Link>
              </div>
            </div>

            <div className="catalog-grid">
              {items.map((item) => (
                <ProductCard key={`${series.id}-${item.slug}`} project={item} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}

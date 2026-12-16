import { Link } from 'react-router-dom';
import { CURRENT_ISSUE } from '../data/brand';
import { PROJECTS } from '../data/projects';
import { ProductCard } from '../components/shop/ProductCard';

export function NewInPage() {
  const featured = PROJECTS.filter((p) =>
    ['sky-balance', 'travel-my-way', 'luojia-walk'].includes(p.slug)
  );

  return (
    <div>
      <section
        style={{
          background: '#DB5147',
          color: '#FFFFFF',
          borderBottom: '1.5px solid #222222',
          padding: '44px var(--gutter)',
        }}
      >
        <div className="container" style={{ paddingInline: 0 }}>
          <span className="issue-badge" style={{ marginBottom: 14 }}>
            {CURRENT_ISSUE.issueNumber} — {CURRENT_ISSUE.seasonLabel}
          </span>
          <h1 className="hero-headline" style={{ fontSize: 'clamp(36px, 5vw, 64px)', marginBottom: 10 }}>
            NEW IN: {CURRENT_ISSUE.headlineEn}
          </h1>
          <p style={{ fontSize: 18, fontWeight: 700, margin: '0 0 12px' }}>
            {CURRENT_ISSUE.headlineCn}
          </p>
          <p style={{ margin: 0, fontSize: 14.5, maxWidth: '60ch', lineHeight: 1.7, opacity: 0.95 }}>
            冬季第一期企划聚焦「跨学科与多形态落地」：收录近期核心推进的三维低空决策系统《空域智衡》、完成 Redmi 真机闭环的《Travel My Way》，以及 4 天迭代 6 轮的《珞珈漫游指南》。
          </p>
        </div>
      </section>

      <div className="section-head-bar">
        <div>
          <p className="section-eyebrow">NEW ARRIVALS / ISSUE 001 SELECTION</p>
          <h2 className="section-title">本期重点收录（3 件主力代表作）</h2>
        </div>
        <Link to="/shop" className="btn-editorial-primary">
          查看全部 6 件作品 →
        </Link>
      </div>

      <div className="catalog-grid-wrapper">
        <div className="catalog-grid">
          {featured.map((project) => (
            <ProductCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </div>
  );
}

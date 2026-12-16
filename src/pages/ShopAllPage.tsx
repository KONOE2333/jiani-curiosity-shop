import { useMemo, useState } from 'react';
import { FILTER_CATEGORIES, FilterCategory, PROJECTS } from '../data/projects';
import { ProductCard } from '../components/shop/ProductCard';
import { BarcodeDecoration } from '../components/brand/BrandMarks';

export function ShopAllPage() {
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('ALL');
  const [desktopCols, setDesktopCols] = useState<4 | 3 | 2>(4);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'ALL') return PROJECTS;
    return PROJECTS.filter((p) => p.categories.includes(selectedCategory));
  }, [selectedCategory]);

  return (
    <div>
      <section
        style={{
          background: '#FFFFFF',
          borderBottom: '1px solid #DED9CC',
          padding: '32px var(--gutter) 22px',
        }}
      >
        <div
          className="container"
          style={{
            paddingInline: 0,
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: 16,
          }}
        >
          <div>
            <p className="section-eyebrow">CATALOG DIRECTORY / ISSUE 001</p>
            <h1 className="section-title" style={{ fontSize: 'clamp(28px, 3.6vw, 44px)' }}>
              SHOP ALL — 全部创作目录
            </h1>
            <p style={{ margin: '8px 0 0', fontSize: 14, color: '#585852', maxWidth: '58ch' }}>
              不真正出售任何商品。每件作品拥有独立的视觉企划与真实研发状态标注，点击进入完整产品案例拆解。
            </p>
          </div>
          <BarcodeDecoration code="SHOP-ALL-06-WORKS" />
        </div>
      </section>

      <div className="shop-toolbar">
        <div className="shop-toolbar-inner">
          <div className="filter-pills" role="group" aria-label="作品分类筛选">
            {FILTER_CATEGORIES.map((cat) => {
              const count =
                cat === 'ALL'
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.categories.includes(cat)).length;
              return (
                <button
                  key={cat}
                  type="button"
                  className={`filter-pill ${selectedCategory === cat ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span className="mono" style={{ fontSize: 11, color: '#585852' }}>
              SHOWING {filteredProjects.length} OF {PROJECTS.length}
            </span>
            <div className="grid-switcher" aria-label="桌面列数切换">
              {([4, 3, 2] as const).map((cols) => (
                <button
                  key={cols}
                  type="button"
                  className={`grid-switch-btn ${desktopCols === cols ? 'active' : ''}`}
                  onClick={() => setDesktopCols(cols)}
                  title={`桌面端 ${cols} 列视图`}
                >
                  {cols}C
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="catalog-grid-wrapper">
        <div className={`catalog-grid cols-${desktopCols}`}>
          {filteredProjects.map((project) => (
            <ProductCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </div>
  );
}

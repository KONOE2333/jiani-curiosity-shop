import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { FILTER_CATEGORIES, FilterCategory, PROJECTS } from '../data/projects';
import { ProductCard } from '../components/shop/ProductCard';

export function ShopAllPage() {
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('ALL');
  const [desktopCols, setDesktopCols] = useState<4 | 3 | 2>(3);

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
          padding: '28px var(--gutter) 20px',
        }}
      >
        <div className="container" style={{ paddingInline: 0 }}>
          <p className="section-eyebrow">ISSUE 001 CATALOG</p>
          <h1 className="section-title" style={{ fontSize: 'clamp(28px, 3.4vw, 42px)' }}>
            SHOP ALL
          </h1>
          <p style={{ margin: '6px 0 0', fontSize: 14, color: '#585852', maxWidth: '54ch' }}>
            不售卖真实商品。像逛一家买手店那样浏览我做出的数字产品、空间体验与生活实验。
          </p>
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
                  {count > 0 ? `${cat} (${count})` : cat}
                </button>
              );
            })}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span className="mono" style={{ fontSize: 11, color: '#585852' }}>
              {filteredProjects.length} ITEMS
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

      {filteredProjects.length === 0 ? (
        <div className="container" style={{ paddingBlock: 56 }}>
          <div
            style={{
              border: '1.5px solid #222',
              background: '#F5F1E7',
              padding: '32px 28px',
              maxWidth: 680,
            }}
          >
            <p className="mono" style={{ fontSize: 11, color: '#344B32', fontWeight: 700, margin: '0 0 8px' }}>
              BRAND &amp; CAMPAIGN ARCHIVE · 分类边界说明
            </p>
            <h2 style={{ margin: '0 0 10px', fontSize: 22 }}>
              本栏目下暂不将数字产品强行归入品牌营销类别
            </h2>
            <p style={{ margin: '0 0 18px', fontSize: 14, lineHeight: 1.7, color: '#444' }}>
              当前陈列的 6 件核心数字作品分别归属于数字产品、AI 体验与交互创意设计；我在《小红书 REDSCHOOL 校园快闪提案（“给我点颜色瞧瞧！”）》及《Hollister 门店体验与运营》中的品牌策划案例已收录于创作者档案中。
            </p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <Link to="/about#experiences" className="btn-editorial-primary" style={{ background: '#BDDB68' }}>
                查看品牌策划与商业实践 →
              </Link>
              <button
                type="button"
                className="btn-editorial-primary"
                onClick={() => setSelectedCategory('ALL')}
              >
                恢复全部 6 件作品
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="catalog-grid-wrapper">
          <div className={`catalog-grid cols-${desktopCols}`}>
            {filteredProjects.map((project) => (
              <ProductCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

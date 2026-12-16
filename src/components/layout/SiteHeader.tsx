import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { LEFT_NAV_ITEMS } from '../../data/brand';
import { useSaved } from '../../context/SavedContext';
import { BrandWordmark, HeartIcon } from '../brand/BrandMarks';

export function SiteHeader() {
  const { savedSlugs, setDrawerOpen } = useSaved();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <div className="ticker-bar" aria-hidden="true">
        <div className="ticker-track">
          {[0, 1].map((dup) => (
            <div key={dup} style={{ display: 'inline-flex', gap: 28 }}>
              <span>
                <i className="ticker-dot" /> ISSUE 001 — WINTER / 2026
              </span>
              <span>NOT JUST ONE THING. · 我不止一种可能</span>
              <span>
                <i className="ticker-dot" /> LOVE → NOTICE → MAKE
              </span>
              <span>MADE OUT OF CURIOSITY · 收集我喜欢的，创造我想要的</span>
              <span>
                <i className="ticker-dot" /> NOT FOR SALE, JUST FOR FUN · LIFE IN BETA
              </span>
            </div>
          ))}
        </div>
      </div>

      <header className="site-header">
        <div className="container site-header-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="打开导航菜单"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <line x1="3" y1="7" x2="21" y2="7" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="17" x2="21" y2="17" />
              </svg>
            </button>

            <nav className="header-nav-left" aria-label="主导航">
              {LEFT_NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    [
                      'nav-link',
                      item.badge ? 'nav-link-issue' : '',
                      item.isArchive ? 'nav-link-muted' : '',
                      isActive ? 'active' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')
                  }
                >
                  {item.label}
                  {item.badge && (
                    <span
                      style={{
                        background: '#344B32',
                        color: '#BDDB68',
                        padding: '1px 4px',
                        fontSize: 9,
                      }}
                    >
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              ))}
            </nav>
          </div>

          <Link to="/" className="header-center-logo" aria-label="JIANI'S CURIOSITY SHOP 首页">
            <BrandWordmark />
          </Link>

          <div className="header-utilities">
            <NavLink
              to="/about"
              className={({ isActive }) => `nav-link header-about-link ${isActive ? 'active' : ''}`}
            >
              ABOUT
            </NavLink>

            <Link to="/about#cv" className="cv-pill-link">
              <span>CV</span>
              <span className="cv-extra">/ PORTFOLIO</span>
            </Link>

            <button
              type="button"
              className="icon-action-btn"
              onClick={() => setDrawerOpen(true)}
              aria-label={`查看已收藏作品（当前 ${savedSlugs.length} 件）`}
              title="我的灵感收藏夹"
            >
              <HeartIcon filled={savedSlugs.length > 0} size={17} />
              {savedSlugs.length > 0 && (
                <span className="saved-count-badge">{savedSlugs.length}</span>
              )}
            </button>
          </div>
        </div>
      </header>

      {mobileMenuOpen && (
        <div
          className="drawer-backdrop"
          style={{ justifyContent: 'flex-start' }}
          onClick={() => setMobileMenuOpen(false)}
        >
          <nav
            className="drawer-panel"
            style={{ borderLeft: 'none', borderRight: '2px solid #222222', width: 'min(340px, 88vw)' }}
            onClick={(e) => e.stopPropagation()}
            aria-label="移动端菜单"
          >
            <div
              style={{
                padding: '16px 20px',
                borderBottom: '1.5px solid #222',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                background: '#FFFFFF',
              }}
            >
              <span className="mono" style={{ fontSize: 12, fontWeight: 700 }}>
                MENU / ISSUE 001
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  border: '1px solid #222',
                  background: '#F5F1E7',
                  padding: '4px 10px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 12,
                }}
              >
                CLOSE ×
              </button>
            </div>

            <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 12, overflowY: 'auto' }}>
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                style={{ padding: '10px 0', borderBottom: '1px dashed #CCC', fontWeight: 700 }}
              >
                HOME — 品牌首页
              </Link>
              {LEFT_NAV_ITEMS.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  style={{
                    padding: '10px 0',
                    borderBottom: '1px dashed #CCC',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    fontWeight: item.isArchive ? 500 : 700,
                    color: item.isArchive ? '#5B5B53' : '#222',
                  }}
                >
                  <span>{item.label}</span>
                  {item.isArchive && (
                    <span className="mono" style={{ fontSize: 10, color: '#777' }}>
                      WIP 栏目预留
                    </span>
                  )}
                </Link>
              ))}
              <Link
                to="/about"
                onClick={() => setMobileMenuOpen(false)}
                style={{ padding: '10px 0', borderBottom: '1px dashed #CCC', fontWeight: 700 }}
              >
                ABOUT — 关于创作者
              </Link>
              <Link
                to="/about#cv"
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  marginTop: 8,
                  padding: '12px 14px',
                  background: '#BDDB68',
                  border: '1.5px solid #222',
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 700,
                  fontSize: 12,
                  textAlign: 'center',
                }}
              >
                CV / 简历与求职作品入口 →
              </Link>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}

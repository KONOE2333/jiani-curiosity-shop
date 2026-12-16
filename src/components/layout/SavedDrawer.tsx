import { Link } from 'react-router-dom';
import { useSaved } from '../../context/SavedContext';
import { PROJECTS } from '../../data/projects';

export function SavedDrawer() {
  const { savedSlugs, drawerOpen, setDrawerOpen, toggleSaved, clearSaved } = useSaved();

  if (!drawerOpen) return null;

  const savedProjects = PROJECTS.filter((p) => savedSlugs.includes(p.slug));

  return (
    <div className="drawer-backdrop" onClick={() => setDrawerOpen(false)}>
      <aside
        className="drawer-panel"
        onClick={(e) => e.stopPropagation()}
        aria-label="已收藏作品清单"
      >
        <div
          style={{
            padding: '16px 20px',
            borderBottom: '1.5px solid #222222',
            background: '#FFFFFF',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div>
            <div className="mono" style={{ fontSize: 12, fontWeight: 700 }}>
              SAVED PICKS ({savedProjects.length})
            </div>
            <div style={{ fontSize: 11.5, color: '#585852' }}>
              本地收藏清单 · 仅供浏览与招聘备忘（无交易功能）
            </div>
          </div>
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            style={{
              border: '1px solid #222',
              background: '#F5F1E7',
              padding: '5px 10px',
              fontFamily: 'var(--font-mono)',
              fontSize: 11,
            }}
          >
            CLOSE ×
          </button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: 20 }}>
          {savedProjects.length === 0 ? (
            <div
              style={{
                border: '1.5px dashed #222',
                background: '#FFFFFF',
                padding: 24,
                textAlign: 'center',
              }}
            >
              <p className="mono" style={{ fontSize: 12, fontWeight: 700, margin: '0 0 8px' }}>
                YOUR CURIOSITY BAG IS EMPTY
              </p>
              <p style={{ fontSize: 13, color: '#585852', margin: '0 0 16px' }}>
                在首页或 SHOP ALL 目录点击卡片右上角爱心，即可把感兴趣的作品收进这里。
              </p>
              <Link
                to="/shop"
                onClick={() => setDrawerOpen(false)}
                className="btn-editorial-primary"
              >
                去逛 SHOP ALL →
              </Link>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {savedProjects.map((project) => (
                <div
                  key={project.slug}
                  style={{
                    border: '1.5px solid #222',
                    background: '#FFFFFF',
                    padding: 14,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 6,
                  }}
                >
                  <div
                    className="mono"
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: 10.5,
                      color: '#585852',
                    }}
                  >
                    <span>
                      {project.code} · {project.year}
                    </span>
                    <span>{project.status}</span>
                  </div>
                  <Link
                    to={`/projects/${project.slug}`}
                    onClick={() => setDrawerOpen(false)}
                    style={{ fontWeight: 700, fontSize: 15, color: '#222' }}
                  >
                    {project.title} →
                  </Link>
                  <p style={{ margin: 0, fontSize: 12.5, color: '#585852' }}>
                    {project.oneLiner}
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 4 }}>
                    <button
                      type="button"
                      onClick={() => toggleSaved(project.slug)}
                      className="mono"
                      style={{
                        fontSize: 10.5,
                        border: '1px solid #CCC',
                        background: '#FAF8F2',
                        padding: '3px 8px',
                      }}
                    >
                      REMOVE ×
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div
          style={{
            padding: '14px 20px',
            borderTop: '1.5px solid #222',
            background: '#FFFFFF',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 10,
          }}
        >
          {savedProjects.length > 0 ? (
            <button
              type="button"
              onClick={clearSaved}
              className="mono"
              style={{
                border: '1px solid #222',
                background: '#FAF8F2',
                padding: '8px 12px',
                fontSize: 11,
              }}
            >
              CLEAR ALL
            </button>
          ) : (
            <span className="mono" style={{ fontSize: 10.5, color: '#666' }}>
              NOT FOR SALE · JUST FOR FUN
            </span>
          )}
          <Link
            to="/about#cv"
            onClick={() => setDrawerOpen(false)}
            className="cv-pill-link"
          >
            前往 CV / 简历入口 →
          </Link>
        </div>
      </aside>
    </div>
  );
}

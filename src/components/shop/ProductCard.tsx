import { Link } from 'react-router-dom';
import { ProjectItem } from '../../data/projects';
import { useSaved } from '../../context/SavedContext';
import { HeartIcon } from '../brand/BrandMarks';
import { ProjectCoverPoster } from '../project/ProjectCoverPoster';

function getStatusClass(status: ProjectItem['status']) {
  if (status === 'LIVE') return 'status-live';
  if (status === 'COMPETITION PROJECT') return 'status-competition';
  return 'status-prototype';
}

export function ProductCard({ project }: { project: ProjectItem }) {
  const { isSaved, toggleSaved } = useSaved();
  const saved = isSaved(project.slug);

  return (
    <article className="product-card">
      <div className="product-media-box">
        <span className={`product-provenance-chip ${project.provenanceSummary.isReal ? 'real' : ''}`}>
          {project.provenanceSummary.badge}
        </span>

        <button
          type="button"
          className={`bookmark-corner-btn ${saved ? 'saved' : ''}`}
          onClick={() => toggleSaved(project.slug)}
          aria-label={saved ? `取消收藏 ${project.title}` : `收藏 ${project.title}`}
          title={saved ? '移出收藏夹' : '收藏到灵感夹'}
        >
          <HeartIcon filled={saved} size={15} />
        </button>

        <Link
          to={`/projects/${project.slug}`}
          style={{ display: 'block', width: '100%', height: '100%' }}
          aria-label={`查看 ${project.title} 详情`}
        >
          <ProjectCoverPoster project={project} />

          <div className="product-hover-layer">
            {project.hoverImage ? (
              <img src={project.hoverImage} alt={`${project.title} 二级预览`} loading="lazy" />
            ) : (
              <div
                style={{
                  flex: 1,
                  background: project.posterTheme.bg,
                  color: project.posterTheme.ink,
                  padding: 20,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  gap: 10,
                }}
              >
                <span className="mono" style={{ fontSize: 10, opacity: 0.78 }}>
                  QUICK PREVIEW // {project.code}
                </span>
                <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.6 }}>{project.oneLiner}</p>
                <ul style={{ margin: 0, paddingLeft: 16, fontSize: 12, lineHeight: 1.55 }}>
                  {project.coreFeatures.slice(0, 3).map((feat) => (
                    <li key={feat}>{feat}</li>
                  ))}
                </ul>
              </div>
            )}
            <div className="product-hover-bar">
              <span className="product-hover-summary">{project.oneLiner}</span>
              <span
                className="mono"
                style={{
                  flexShrink: 0,
                  fontSize: 10,
                  fontWeight: 700,
                  padding: '4px 8px',
                  background: '#222222',
                  color: '#BDDB68',
                }}
              >
                OPEN →
              </span>
            </div>
          </div>
        </Link>
      </div>

      <div className="product-info-body">
        <div className="product-meta-top">
          <span>
            {project.code} · {project.year}
          </span>
          <span className={`product-status-badge ${getStatusClass(project.status)}`}>
            {project.status}
          </span>
        </div>

        <Link to={`/projects/${project.slug}`} className="product-title-link">
          <span>{project.title}</span>
          <span className="mono" style={{ fontSize: 11, color: '#666' }}>
            ↗
          </span>
        </Link>

        <p className="product-tagline">{project.primaryCategoryLabel}</p>

        <div className="product-tags-row">
          {project.categories.map((cat) => (
            <span key={cat} className="mini-tag">
              {cat}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

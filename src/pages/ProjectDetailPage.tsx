import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getProjectBySlug, PROJECTS } from '../data/projects';
import { useSaved } from '../context/SavedContext';
import { HeartIcon } from '../components/brand/BrandMarks';
import { ProjectCoverPoster } from '../components/project/ProjectCoverPoster';
import { withBase } from '../utils/paths';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;
  const { isSaved, toggleSaved } = useSaved();
  const [activeMediaIdx, setActiveMediaIdx] = useState(0);

  useEffect(() => {
    setActiveMediaIdx(0);
    window.scrollTo({ top: 0 });
  }, [slug]);

  if (!project) {
    return (
      <div className="container" style={{ paddingBlock: 72 }}>
        <h1 className="section-title">未找到该作品条目</h1>
        <p style={{ margin: '12px 0 24px', color: '#585852' }}>
          你可以返回 SHOP ALL 目录查看当前已发布的全部作品。
        </p>
        <Link to="/shop" className="btn-editorial-primary">
          返回 SHOP ALL →
        </Link>
      </div>
    );
  }

  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];
  const saved = isSaved(project.slug);
  const activeMedia = project.gallery[activeMediaIdx];

  return (
    <div>
      {/* Breadcrumb bar */}
      <div
        style={{
          borderBottom: '1px solid #DED9CC',
          background: '#FAF8F2',
          padding: '10px var(--gutter)',
        }}
      >
        <div
          className="container mono"
          style={{
            paddingInline: 0,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 8,
            fontSize: 11,
          }}
        >
          <div>
            <Link to="/">HOME</Link> / <Link to="/shop">SHOP ALL</Link> /{' '}
            <strong>{project.title}</strong>
          </div>
          <span style={{ color: '#585852' }}>
            {project.code} · {project.year}
          </span>
        </div>
      </div>

      {/* Top Two-Column PDP-Style Hero */}
      <section className="pdp-hero">
        <div className="pdp-gallery-col">
          <div className="pdp-main-frame">
            {activeMedia?.src ? (
              <img src={activeMedia.src} alt={activeMedia.alt} />
            ) : (
              <div style={{ width: '100%', height: '100%' }}>
                <ProjectCoverPoster project={project} />
              </div>
            )}

            <span
              className="mono"
              style={{
                position: 'absolute',
                left: 12,
                top: 12,
                padding: '4px 9px',
                background: activeMedia?.provenance === 'real' ? '#344B32' : '#222222',
                color: activeMedia?.provenance === 'real' ? '#BDDB68' : '#F5F1E7',
                fontSize: 10,
                fontWeight: 700,
              }}
            >
              {activeMedia ? activeMedia.provenanceLabel : project.provenanceSummary.shortCaption}
            </span>
          </div>

          <div
            style={{
              background: '#FFFFFF',
              border: '1px solid #222',
              padding: '10px 12px',
              fontSize: 12.5,
              lineHeight: 1.5,
              color: '#333',
            }}
          >
            {activeMedia ? activeMedia.caption : project.provenanceSummary.note}
          </div>

          {project.gallery.length > 1 && (
            <div className="pdp-thumbs" role="group" aria-label="切换作品画面">
              {project.gallery.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  className={`pdp-thumb-btn ${idx === activeMediaIdx ? 'active' : ''}`}
                  onClick={() => setActiveMediaIdx(idx)}
                  aria-label={`查看 ${item.caption}`}
                >
                  {item.src && <img src={item.src} alt={item.alt} />}
                  <span
                    className="mono"
                    style={{
                      position: 'absolute',
                      left: 4,
                      bottom: 4,
                      fontSize: 9,
                      padding: '1px 5px',
                      background: 'rgba(20,20,18,0.84)',
                      color: '#F5F1E7',
                    }}
                  >
                    0{idx + 1}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Specs & Core Value Column */}
        <div className="pdp-spec-col">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
            <span className="mono" style={{ fontSize: 12, fontWeight: 700, color: '#344B32' }}>
              {project.code} / {project.year}
            </span>
            <span
              className="mono"
              style={{
                fontSize: 10.5,
                fontWeight: 700,
                padding: '4px 8px',
                border: '1px solid #222',
                background: project.posterTheme.tagBg,
                color: project.posterTheme.tagInk,
              }}
            >
              {project.status}
            </span>
          </div>

          <div>
            <h1 className="section-title" style={{ fontSize: 'clamp(28px, 3.2vw, 40px)', marginBottom: 6 }}>
              {project.title}
            </h1>
            <p className="mono" style={{ margin: 0, fontSize: 11.5, color: '#585852' }}>
              {project.subtitleEn}
            </p>
          </div>

          <p
            style={{
              margin: 0,
              fontSize: 15.5,
              lineHeight: 1.7,
              background: '#F5F1E7',
              borderLeft: '4px solid #344B32',
              padding: '12px 14px',
            }}
          >
            {project.oneLiner}
          </p>

          <div className="pdp-spec-table">
            <div className="pdp-spec-row">
              <span className="pdp-spec-key">CATEGORY</span>
              <span>{project.primaryCategoryLabel}</span>
            </div>
            <div className="pdp-spec-row">
              <span className="pdp-spec-key">STATUS</span>
              <span>{project.statusDetail}</span>
            </div>
            <div className="pdp-spec-row">
              <span className="pdp-spec-key">MY ROLE</span>
              <span>{project.role}</span>
            </div>
            <div className="pdp-spec-row">
              <span className="pdp-spec-key">KEY FEATURES</span>
              <ul style={{ margin: 0, paddingLeft: 18, lineHeight: 1.65 }}>
                {project.coreFeatures.map((feat) => (
                  <li key={feat}>{feat}</li>
                ))}
              </ul>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {project.actions?.map((act) => {
              const resolvedHref = act.href.startsWith('http') ? act.href : withBase(act.href);
              return (
                <a
                  key={act.label}
                  href={resolvedHref}
                  target={act.external ? '_blank' : undefined}
                  rel={act.external ? 'noopener noreferrer' : undefined}
                  download={act.downloadName}
                  className="btn-editorial-primary"
                  style={
                    act.variant === 'dark'
                      ? { background: '#222222', color: '#BDDB68' }
                      : { background: '#F5F1E7', color: '#222222' }
                  }
                >
                  {act.label}
                </a>
              );
            })}

            <button
              type="button"
              onClick={() => toggleSaved(project.slug)}
              className="btn-editorial-primary"
              style={{
                background: saved ? '#DB5147' : '#BDDB68',
                color: saved ? '#FFFFFF' : '#222222',
              }}
            >
              <HeartIcon filled={saved} size={15} />
              <span>{saved ? '已收藏到灵感夹（点击移除）' : '收藏这个项目'}</span>
            </button>

            <a href="#case-breakdown" className="btn-editorial-primary" style={{ background: '#FFFFFF' }}>
              阅读完整案例拆解 ↓
            </a>
          </div>

          {project.actions?.some((a) => a.hint) && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              {project.actions
                .filter((a) => a.hint)
                .map((a) => (
                  <p key={a.label} style={{ margin: 0, fontSize: 12, color: '#585852', lineHeight: 1.5 }}>
                    ✦ {a.hint}
                  </p>
                ))}
            </div>
          )}
        </div>
      </section>

      {/* Metrics Strip */}
      <section
        style={{
          borderBottom: '1.5px solid #222',
          background: project.posterTheme.bg,
          color: project.posterTheme.ink,
          padding: '26px var(--gutter)',
        }}
      >
        <div
          className="container"
          style={{
            paddingInline: 0,
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: 16,
          }}
        >
          {project.metrics.map((m) => (
            <div
              key={m.label}
              style={{
                border: '1px solid currentColor',
                padding: '14px 16px',
                background: 'rgba(255,255,255,0.06)',
              }}
            >
              <div className="mono" style={{ fontSize: 10.5, opacity: 0.85 }}>
                {m.label}
              </div>
              <div style={{ fontSize: 26, fontWeight: 900, margin: '4px 0', lineHeight: 1.15 }}>
                {m.value}
              </div>
              <div style={{ fontSize: 12, opacity: 0.9 }}>{m.note}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Deep Case Breakdown */}
      <section id="case-breakdown" className="pdp-body-grid">
        <article className="pdp-story-block">
          <h2>01 / THE IDEA — 创意起点</h2>
          <h3>{project.sections.theIdea.title}</h3>
          {project.sections.theIdea.paragraphs.map((p) => (
            <p key={p} style={{ fontSize: 14.5, lineHeight: 1.75, color: '#333' }}>
              {p}
            </p>
          ))}
        </article>

        <article className="pdp-story-block">
          <h2>02 / THE PRODUCT — 产品设计</h2>
          <h3>{project.sections.theProduct.title}</h3>
          {project.sections.theProduct.paragraphs.map((p) => (
            <p key={p} style={{ fontSize: 14.5, lineHeight: 1.75, color: '#333' }}>
              {p}
            </p>
          ))}
          {project.sections.theProduct.modules && (
            <ul style={{ margin: '12px 0 0', paddingLeft: 18, fontSize: 13.5, lineHeight: 1.7, color: '#222' }}>
              {project.sections.theProduct.modules.map((mod) => (
                <li key={mod} style={{ marginBottom: 6 }}>
                  {mod}
                </li>
              ))}
            </ul>
          )}
        </article>

        <article className="pdp-story-block">
          <h2>03 / MY ROLE — 我的职责</h2>
          <h3>{project.sections.myRole.title}</h3>
          <ul style={{ margin: 0, paddingLeft: 18, fontSize: 14, lineHeight: 1.75, color: '#333' }}>
            {project.sections.myRole.bullets.map((b) => (
              <li key={b} style={{ marginBottom: 8 }}>
                {b}
              </li>
            ))}
          </ul>
        </article>

        <article className="pdp-story-block">
          <h2>04 / BEHIND THE SCENES — 创作过程与取舍</h2>
          <h3>{project.sections.behindTheScenes.title}</h3>
          {project.sections.behindTheScenes.paragraphs.map((p) => (
            <p key={p} style={{ fontSize: 14.5, lineHeight: 1.75, color: '#333' }}>
              {p}
            </p>
          ))}
        </article>

        {project.benchmarks && (
          <article className="pdp-story-block full-span" style={{ background: '#FAF8F2' }}>
            <h2>04B / EVIDENCE BENCHMARK — 真实模型评测对比</h2>
            <h3>{project.benchmarks.title}</h3>
            <p style={{ margin: '0 0 18px', fontSize: 13, color: '#585852' }}>
              {project.benchmarks.subtitle}
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {project.benchmarks.rows.map((row) => (
                <div
                  key={row.method}
                  style={{
                    background: '#FFFFFF',
                    border: '1px solid #222',
                    padding: '12px 14px',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'baseline',
                      flexWrap: 'wrap',
                      gap: 8,
                    }}
                  >
                    <strong className="mono" style={{ fontSize: 13 }}>
                      {row.method}
                    </strong>
                    <span className="mono" style={{ fontSize: 12, fontWeight: 700, color: '#344B32' }}>
                      {row.score}
                    </span>
                  </div>
                  <div
                    style={{
                      height: 8,
                      background: '#EAE5D7',
                      margin: '8px 0 6px',
                      border: '1px solid #222',
                    }}
                  >
                    <div
                      style={{
                        width: `${row.percent}%`,
                        height: '100%',
                        background: row.percent >= 60 ? '#344B32' : '#A8B58D',
                      }}
                    />
                  </div>
                  <div style={{ fontSize: 12.5, color: '#585852' }}>{row.note}</div>
                </div>
              ))}
            </div>
          </article>
        )}

        <article className="pdp-story-block full-span" style={{ background: '#F5F1E7' }}>
          <h2>05 / THE RESULT — 实际成果与事实边界</h2>
          <h3>{project.sections.theResult.title}</h3>
          <ul style={{ margin: '0 0 14px', paddingLeft: 18, fontSize: 14.5, lineHeight: 1.75 }}>
            {project.sections.theResult.bullets.map((b) => (
              <li key={b} style={{ marginBottom: 6 }}>
                {b}
              </li>
            ))}
          </ul>
          <div
            style={{
              border: '1px dashed #222',
              background: '#FFFFFF',
              padding: '12px 14px',
              fontSize: 13,
              lineHeight: 1.6,
              color: '#3A3A35',
            }}
          >
            {project.sections.theResult.honestyDisclaimer}
          </div>
        </article>

        {/* Gallery & Pending Real Slots */}
        <article className="pdp-story-block full-span" style={{ background: '#FFFFFF' }}>
          <h2>06 / GALLERY — 作品画册与素材说明</h2>
          {project.gallery.length > 0 ? (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                gap: 16,
                marginTop: 14,
              }}
            >
              {project.gallery.map((g) => (
                <figure
                  key={g.id}
                  style={{
                    margin: 0,
                    border: '1.5px solid #222',
                    background: '#FAF8F2',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  {g.src && (
                    <img
                      src={g.src}
                      alt={g.alt}
                      loading="lazy"
                      style={{ width: '100%', aspectRatio: '16/10', objectFit: 'cover' }}
                    />
                  )}
                  <figcaption style={{ padding: 12, fontSize: 12.5, lineHeight: 1.55 }}>
                    <span
                      className="mono"
                      style={{
                        display: 'inline-block',
                        fontSize: 9.5,
                        fontWeight: 700,
                        padding: '2px 6px',
                        marginBottom: 6,
                        background: g.provenance === 'real' ? '#344B32' : '#222',
                        color: g.provenance === 'real' ? '#BDDB68' : '#FFFFFF',
                      }}
                    >
                      {g.provenanceLabel}
                    </span>
                    <div>{g.caption}</div>
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <p style={{ fontSize: 13.5, color: '#585852' }}>
              本项目当前为纯代码实现，暂未补充运行界面截屏（已在下方列出待补图说明）。
            </p>
          )}

          {project.pendingMediaSlots && project.pendingMediaSlots.length > 0 && (
            <div
              style={{
                marginTop: 20,
                border: '1px dashed #344B32',
                background: '#FAF8F2',
                padding: 16,
              }}
            >
              <div className="mono" style={{ fontSize: 11, fontWeight: 700, color: '#344B32', marginBottom: 8 }}>
                待补充真实画面说明
              </div>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, lineHeight: 1.7, color: '#444' }}>
                {project.pendingMediaSlots.map((slot) => (
                  <li key={slot}>{slot}</li>
                ))}
              </ul>
            </div>
          )}
        </article>
      </section>

      {/* Next Project Strip */}
      <section
        style={{
          background: '#BDDB68',
          borderBottom: '1.5px solid #222',
          padding: '28px var(--gutter)',
        }}
      >
        <div
          className="container"
          style={{
            paddingInline: 0,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 16,
          }}
        >
          <div>
            <div className="mono" style={{ fontSize: 11, fontWeight: 700 }}>
              NEXT PROJECT
            </div>
            <div style={{ fontSize: 24, fontWeight: 900, marginTop: 4 }}>
              {nextProject.code} · {nextProject.title}
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <Link to={`/projects/${nextProject.slug}`} className="btn-editorial-primary">
              继续浏览 {nextProject.title} →
            </Link>
            <Link to="/shop" className="btn-editorial-primary" style={{ background: '#F5F1E7' }}>
              ALL WORKS
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

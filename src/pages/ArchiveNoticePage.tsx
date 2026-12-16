import { Link } from 'react-router-dom';
import { FUTURE_ARCHIVES } from '../data/futureArchives';
import thingsILoveImg from '../assets/generated/things-i-love.jpg';
import { BarcodeDecoration, CuriositySeal } from '../components/brand/BrandMarks';

export function ArchiveNoticePage({
  column,
}: {
  column: 'lookbook' | 'my-picks' | 'journal';
}) {
  const meta = FUTURE_ARCHIVES[column];

  return (
    <div>
      <section
        style={{
          background: meta.accentColor,
          borderBottom: '1.5px solid #222222',
          padding: '44px var(--gutter)',
        }}
      >
        <div
          className="container"
          style={{
            paddingInline: 0,
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 28,
            alignItems: 'center',
          }}
        >
          <div>
            <span
              className="mono"
              style={{
                display: 'inline-block',
                background: '#222222',
                color: '#BDDB68',
                fontSize: 10.5,
                fontWeight: 700,
                padding: '4px 9px',
                marginBottom: 14,
              }}
            >
              {meta.statusTag}
            </span>
            <h1 className="hero-headline" style={{ color: '#222222', fontSize: 'clamp(36px, 5vw, 60px)' }}>
              {meta.navTitle}
            </h1>
            <p style={{ fontSize: 20, fontWeight: 700, margin: '6px 0 10px' }}>{meta.cnTitle}</p>
            <p className="mono" style={{ fontSize: 12, margin: '0 0 14px', color: '#222' }}>
              {meta.subtitle}
            </p>
            <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.75, maxWidth: '52ch' }}>
              {meta.description}
            </p>
          </div>

          <div className="gingham-violet" style={{ maxWidth: 420, justifySelf: 'center', width: '100%' }}>
            <div style={{ border: '1.5px solid #222', background: '#FFFFFF', position: 'relative' }}>
              <img
                src={thingsILoveImg}
                alt="生活档案概念预览图"
                style={{ width: '100%', aspectRatio: '4/3', objectFit: 'cover' }}
              />
              <div style={{ padding: 12, borderTop: '1px solid #222', fontSize: 12 }}>
                <strong className="mono" style={{ fontSize: 10, color: '#344B32' }}>
                  HONEST ARCHIVE POLICY · 真实性约定
                </strong>
                <div style={{ marginTop: 4 }}>
                  本栏目为 P1 信息架构预留页（非空白页或 404）。待后续直接追加个人摄影、选品与文章条目后即可展示真实生活档案。
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="dot-paper" style={{ padding: '44px 0', borderBottom: '1.5px solid #222' }}>
        <div
          className="container"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
            gap: 24,
          }}
        >
          <div style={{ border: '1.5px solid #222', background: '#FFFFFF', padding: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <span className="mono" style={{ fontSize: 11, fontWeight: 700, color: '#344B32' }}>
                PLANNED CONTENT SLOTS
              </span>
              <CuriositySeal size={52} />
            </div>
            <h2 style={{ margin: '0 0 12px', fontSize: 20 }}>未来将持续收录的内容</h2>
            <ul style={{ margin: 0, paddingLeft: 18, fontSize: 14, lineHeight: 1.8 }}>
              {meta.plannedTypes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div style={{ marginTop: 20, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <Link to="/shop" className="btn-editorial-primary" style={{ background: '#BDDB68' }}>
                先看已发布数字作品 (06) →
              </Link>
              <Link to="/about#cv" className="btn-editorial-primary">
                查看 ABOUT / CV
              </Link>
            </div>
          </div>

          <div style={{ border: '1.5px solid #222', background: '#222222', color: '#F5F1E7', padding: 24 }}>
            <div className="mono" style={{ fontSize: 11, color: '#BDDB68', marginBottom: 10 }}>
              EXTENSIBLE DATA MODEL (NO CMS REQUIRED)
            </div>
            <p style={{ margin: '0 0 12px', fontSize: 13.5, color: 'rgba(245,241,231,0.84)' }}>
              按长期可维护静态数据方案设计，后续只需向独立内容数据文件追加数组条目与图片即可上线新内容，无需修改页面布局：
            </p>
            <pre
              className="mono"
              style={{
                margin: '0 0 14px',
                padding: 14,
                background: '#141412',
                border: '1px solid #444',
                fontSize: 11.5,
                overflowX: 'auto',
                color: '#BDDB68',
              }}
            >
              {meta.schemaExample}
            </pre>
            <div style={{ background: '#F5F1E7', color: '#222', padding: '6px 10px', display: 'inline-block' }}>
              <BarcodeDecoration code={`PREP-${meta.slug.toUpperCase()}`} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

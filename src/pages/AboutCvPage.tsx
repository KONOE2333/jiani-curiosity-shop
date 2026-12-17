import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CREATOR_PROFILE, PRIVACY_PREVIEW_NOTE, RESUME_TRACKS } from '../data/about';
import { PROJECTS } from '../data/projects';
import { CuriositySeal } from '../components/brand/BrandMarks';
import { withBase } from '../utils/paths';

export function AboutCvPage() {
  const [activeTrackId, setActiveTrackId] = useState(RESUME_TRACKS[0].id);
  const [showInlinePdf, setShowInlinePdf] = useState(false);
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    }
  }, [hash]);

  const activeTrack = RESUME_TRACKS.find((t) => t.id === activeTrackId) ?? RESUME_TRACKS[0];

  return (
    <div>
      {/* Editorial Brand Bio Top Spread */}
      <section
        className="dot-paper"
        style={{
          borderBottom: '1.5px solid #222222',
          padding: 'clamp(32px, 5vw, 60px) 0',
        }}
      >
        <div
          className="container"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
            gap: 28,
            alignItems: 'center',
          }}
        >
          <div>
            <p className="section-eyebrow">ABOUT THE CREATOR · 关于店主与创作者</p>
            <h1 className="section-title" style={{ fontSize: 'clamp(30px, 4vw, 48px)', marginBottom: 12 }}>
              {CREATOR_PROFILE.nameCn} / {CREATOR_PROFILE.nameEn}
            </h1>
            <p className="mono" style={{ fontSize: 12, color: '#344B32', fontWeight: 700, margin: '0 0 14px' }}>
              {CREATOR_PROFILE.graduation}
            </p>
            <p style={{ fontSize: 15.5, lineHeight: 1.75, margin: '0 0 18px', color: '#2B2B28' }}>
              {CREATOR_PROFILE.bioShort}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {CREATOR_PROFILE.skills.map((skill) => (
                <span
                  key={skill}
                  className="mini-tag"
                  style={{ background: '#FFFFFF', borderColor: '#222', fontSize: 11 }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div
            style={{
              border: '2px solid #222222',
              background: '#FFFFFF',
              padding: 24,
              boxShadow: '6px 6px 0 #344B32',
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div className="mono" style={{ fontSize: 10.5, color: '#585852' }}>
                  JIANI&apos;S CURIOSITY SHOP · ISSUE 001
                </div>
                <div style={{ fontSize: 20, fontWeight: 900 }}>NOT JUST ONE THING.</div>
              </div>
              <CuriositySeal size={66} />
            </div>

            <div style={{ borderTop: '1px dashed #CCC6B8', paddingTop: 12, fontSize: 13.5, lineHeight: 1.65 }}>
              <strong>创作路径：</strong>LOVE（喜欢） → NOTICE（观察） → MAKE（创造）
              <br />
              <strong>求职与探索：</strong>互联网产品 / AI 产品 / 品牌市场 / 商业运营 / 空间交互
            </div>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <a href="#cv" className="btn-editorial-primary" style={{ background: '#BDDB68' }}>
                查看三方向简历摘要 ↓
              </a>
              <Link to="/shop" className="btn-editorial-primary">
                浏览全部 6 件作品 →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Education + Brand & Org Experiences */}
      <section style={{ borderBottom: '1.5px solid #222', background: '#FFFFFF' }}>
        <div className="container" style={{ paddingBlock: 44 }}>
          <div style={{ marginBottom: 28 }}>
            <p className="section-eyebrow">01 / EDUCATION — 教育背景</p>
            <h2 className="section-title" style={{ fontSize: 26 }}>
              自然地理学训练带来的空间尺度感与实证习惯
            </h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
              gap: 16,
              marginBottom: 42,
            }}
          >
            {CREATOR_PROFILE.education.map((edu) => (
              <div
                key={edu.school}
                style={{
                  border: '1.5px solid #222',
                  background: '#FAF8F2',
                  padding: 20,
                }}
              >
                <div className="mono" style={{ fontSize: 11, color: '#344B32', fontWeight: 700 }}>
                  {edu.period}
                </div>
                <h3 style={{ margin: '6px 0 4px', fontSize: 19 }}>{edu.school}</h3>
                <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 8 }}>{edu.degree}</div>
                <p style={{ margin: 0, fontSize: 13.5, color: '#444' }}>{edu.details}</p>
              </div>
            ))}
          </div>

          <div id="experiences" style={{ marginBottom: 20 }}>
            <p className="section-eyebrow">02 / BRAND, RESEARCH &amp; LEADERSHIP — 商业、科研与校园实践</p>
            <h2 className="section-title" style={{ fontSize: 26 }}>
              从服饰零售一线、小红书校园快闪到低空科研实践
            </h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: 16,
            }}
          >
            {CREATOR_PROFILE.experiences.map((exp) => (
              <article
                key={`${exp.org}-${exp.role}`}
                style={{
                  border: '1.5px solid #222',
                  background: '#FFFFFF',
                  padding: 20,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                }}
              >
                <div
                  className="mono"
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: 8,
                    fontSize: 10.5,
                    color: '#585852',
                  }}
                >
                  <span style={{ color: '#344B32', fontWeight: 700 }}>{exp.category}</span>
                  <span>{exp.period}</span>
                </div>
                <h3 style={{ margin: 0, fontSize: 17 }}>
                  {exp.org} · <span style={{ fontWeight: 500 }}>{exp.role}</span>
                </h3>
                <ul style={{ margin: '4px 0 0', paddingLeft: 18, fontSize: 13.5, lineHeight: 1.65, color: '#333' }}>
                  {exp.bullets.map((b) => (
                    <li key={b} style={{ marginBottom: 6 }}>
                      {b}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CV / Recruiter Hub */}
      <section
        id="cv"
        style={{
          borderBottom: '1.5px solid #222',
          background: '#F5F1E7',
          padding: '48px 0',
        }}
      >
        <div className="container">
          <div style={{ marginBottom: 24 }}>
            <p className="section-eyebrow">03 / CV &amp; TRACKS — 求职方向与履历摘要</p>
            <h2 className="section-title">三方向求职履历切换</h2>
          </div>

          <div className="filter-pills" style={{ marginBottom: 18 }} role="tablist" aria-label="简历方向切换">
            {RESUME_TRACKS.map((track) => (
              <button
                key={track.id}
                type="button"
                role="tab"
                aria-selected={activeTrack.id === track.id}
                className={`filter-pill ${activeTrack.id === track.id ? 'active' : ''}`}
                onClick={() => setActiveTrackId(track.id)}
              >
                {track.track}
              </button>
            ))}
          </div>

          <div
            style={{
              border: '2px solid #222',
              background: '#FFFFFF',
              padding: 'clamp(20px, 3vw, 32px)',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: 24,
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div className="mono" style={{ fontSize: 11, color: '#344B32', fontWeight: 700 }}>
                {activeTrack.track} · {activeTrack.version}
              </div>
              <h3 style={{ margin: 0, fontSize: 22 }}>{activeTrack.targetRoles.join(' / ')}</h3>
              <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.7, color: '#333' }}>
                {activeTrack.summary}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 6 }}>
                <a
                  href={withBase(activeTrack.pdfUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-editorial-primary"
                  style={{ background: '#BDDB68' }}
                >
                  新窗口预览 {activeTrack.version} PDF ↗
                </a>
                <a
                  href={withBase(activeTrack.pdfUrl)}
                  download={activeTrack.pdfFileName}
                  className="btn-editorial-primary"
                >
                  下载简历 PDF ⬇
                </a>
                <button
                  type="button"
                  className="btn-editorial-primary"
                  style={{ background: '#F5F1E7' }}
                  onClick={() => setShowInlinePdf((prev) => !prev)}
                >
                  {showInlinePdf ? '收起页面内嵌预览 ▲' : '在页面内展开预览 ▼'}
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div className="mono" style={{ fontSize: 11, fontWeight: 700 }}>
                核心经历亮点
              </div>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: 14, lineHeight: 1.75 }}>
                {activeTrack.highlights.map((h) => (
                  <li key={h} style={{ marginBottom: 6 }}>
                    {h}
                  </li>
                ))}
              </ul>
              <div
                style={{
                  marginTop: 'auto',
                  border: '1px dashed #8B877B',
                  background: '#FAF8F2',
                  padding: '11px 13px',
                  fontSize: 12.5,
                  lineHeight: 1.6,
                  color: '#4E4E46',
                }}
              >
                {PRIVACY_PREVIEW_NOTE}
              </div>
            </div>
          </div>

          {showInlinePdf && (
            <div
              style={{
                marginTop: 18,
                border: '2px solid #222',
                background: '#FFFFFF',
                padding: 12,
              }}
            >
              <div
                className="mono"
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  fontSize: 11,
                  marginBottom: 10,
                  gap: 10,
                  flexWrap: 'wrap',
                }}
              >
                <span>PDF INLINE PREVIEW · {activeTrack.pdfFileName}</span>
                <a
                  href={withBase(activeTrack.pdfUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ textDecoration: 'underline', fontWeight: 700 }}
                >
                  全屏打开 ↗
                </a>
              </div>
              <iframe
                src={withBase(activeTrack.pdfUrl)}
                title={`${activeTrack.track} 简历预览`}
                style={{ width: '100%', height: 680, border: '1px solid #CCC', display: 'block' }}
              />
            </div>
          )}

          {/* All 3 Resumes Quick Download Shelf */}
          <div
            style={{
              marginTop: 18,
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 12,
            }}
          >
            {RESUME_TRACKS.map((t) => (
              <div
                key={t.id}
                style={{
                  border: '1.5px solid #222',
                  background: '#FAF8F2',
                  padding: '14px 16px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                }}
              >
                <span className="mono" style={{ fontSize: 10.5, fontWeight: 700, color: '#344B32' }}>
                  {t.version} · PDF ATTACHMENT
                </span>
                <strong style={{ fontSize: 14.5 }}>{t.track}</strong>
                <div style={{ display: 'flex', gap: 10, marginTop: 'auto', paddingTop: 4 }}>
                  <a
                    href={withBase(t.pdfUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mono"
                    style={{ fontSize: 11, fontWeight: 700, textDecoration: 'underline' }}
                  >
                    预览 ↗
                  </a>
                  <a
                    href={withBase(t.pdfUrl)}
                    download={t.pdfFileName}
                    className="mono"
                    style={{ fontSize: 11, fontWeight: 700, color: '#344B32', textDecoration: 'underline' }}
                  >
                    下载 PDF ⬇
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Recruiter Quick Project Table */}
          <div style={{ marginTop: 32 }}>
            <h3 className="mono" style={{ fontSize: 12, letterSpacing: '0.08em', marginBottom: 12 }}>
              04 / PORTFOLIO INDEX — 六项数字创作快速索引
            </h3>
            <div style={{ border: '1.5px solid #222', background: '#FFFFFF', overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13.5 }}>
                <thead>
                  <tr style={{ background: '#222', color: '#F5F1E7', textAlign: 'left' }}>
                    <th style={{ padding: '10px 14px' }}>作品</th>
                    <th style={{ padding: '10px 14px' }}>定位</th>
                    <th style={{ padding: '10px 14px' }}>状态</th>
                    <th style={{ padding: '10px 14px' }}>关键成果</th>
                    <th style={{ padding: '10px 14px' }}>详情</th>
                  </tr>
                </thead>
                <tbody>
                  {PROJECTS.map((p) => (
                    <tr key={p.slug} style={{ borderBottom: '1px solid #E3DFD3' }}>
                      <td style={{ padding: '12px 14px', fontWeight: 700 }}>
                        <span className="mono" style={{ fontSize: 11, color: '#555' }}>
                          {p.code}
                        </span>{' '}
                        {p.title}
                      </td>
                      <td style={{ padding: '12px 14px', color: '#444' }}>{p.primaryCategoryLabel}</td>
                      <td style={{ padding: '12px 14px' }}>
                        <span className="mono" style={{ fontSize: 11, fontWeight: 700 }}>
                          {p.status}
                        </span>
                      </td>
                      <td style={{ padding: '12px 14px', color: '#444' }}>
                        {p.metrics[0]?.label}：{p.metrics[0]?.value}
                      </td>
                      <td style={{ padding: '12px 14px' }}>
                        <Link
                          to={`/projects/${p.slug}`}
                          className="mono"
                          style={{ fontSize: 11, fontWeight: 700, color: '#344B32', textDecoration: 'underline' }}
                        >
                          OPEN →
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Privacy Preview Section */}
      <section id="contact" style={{ background: '#FFFFFF', padding: '40px 0' }}>
        <div className="container">
          <div
            style={{
              border: '1.5px solid #222',
              background: '#FAF8F2',
              padding: 24,
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 16,
            }}
          >
            <div>
              <p className="section-eyebrow">05 / CONTACT &amp; DEPLOYMENT — 简历附件与对外访问说明</p>
              <h2 style={{ margin: '0 0 8px', fontSize: 22 }}>
                三份完整简历 PDF 已内置预览与下载，支持一键托管分享给面试官
              </h2>
              <p style={{ margin: 0, fontSize: 13.5, color: '#585852', maxWidth: '64ch' }}>
                求职时可直接将个人作品集官网短链接附在微信与简历顶部；本站工程已配置 GitHub Pages 自动构建工作流及 Vercel 路由支持，随时发布为公网访问链接。
              </p>
            </div>
            <Link to="/shop" className="btn-editorial-primary" style={{ background: '#BDDB68' }}>
              返回逛作品商店 →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

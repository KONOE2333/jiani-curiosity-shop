import { Link } from 'react-router-dom';
import { PHILOSOPHY_STEPS } from '../../data/brand';
import { CuriositySeal } from '../brand/BrandMarks';

export function PhilosophySpread() {
  return (
    <section className="philosophy-spread dot-paper" aria-label="创作路径理念">
      <div className="container">
        <div className="philosophy-grid">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <CuriositySeal size={82} />
              <div>
                <p className="section-eyebrow" style={{ marginBottom: 4 }}>
                  CREATIVE METHOD
                </p>
                <h2 className="section-title" style={{ fontSize: 'clamp(26px, 3.2vw, 38px)' }}>
                  LOVE → NOTICE → MAKE
                </h2>
              </div>
            </div>

            <p style={{ margin: 0, fontSize: 15, lineHeight: 1.75, color: '#2E2E2A', maxWidth: '44ch' }}>
              因为喜欢某些具体而鲜活的事物，所以开始观察它们；因为留意到日常体验里的断层，于是试着把好奇心做成真正可点击、可游走的作品。
            </p>

            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
              <Link to="/about" className="btn-editorial-primary">
                ABOUT THE CREATOR →
              </Link>
              <span className="hand-note" style={{ fontSize: 16, color: '#344B32' }}>
                “收集我喜欢的，创造我想要的。”
              </span>
            </div>
          </div>

          <div className="philosophy-steps">
            {PHILOSOPHY_STEPS.map((item) => (
              <div key={item.step} className="philosophy-step">
                <span className="philosophy-step-num">{item.step}</span>
                <div className="philosophy-step-word">{item.word}</div>
                <div className="philosophy-step-cn">{item.cn}</div>
                <p>{item.detail}</p>
                <p
                  className="hand-note"
                  style={{
                    marginTop: 'auto',
                    paddingTop: 8,
                    borderTop: '1px dashed #DAD4C5',
                    color: '#344B32',
                    fontSize: 13,
                  }}
                >
                  {item.example}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

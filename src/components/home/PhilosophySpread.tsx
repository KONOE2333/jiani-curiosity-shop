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
              <CuriositySeal size={84} />
              <div>
                <p className="section-eyebrow" style={{ marginBottom: 4 }}>
                  CREATIVE METHOD · 创作方法论
                </p>
                <h2 className="section-title" style={{ fontSize: 'clamp(26px, 3.2vw, 40px)' }}>
                  LOVE → NOTICE → MAKE
                </h2>
              </div>
            </div>

            <p style={{ margin: 0, fontSize: 15, lineHeight: 1.75, color: '#2E2E2A', maxWidth: '46ch' }}>
              我不把自己只定义为自然地理研究生、AI 工具玩家或求职者。因为喜欢某些具体而鲜活的事物，所以开始长久观察它们；因为观察到真实场景里的断层，于是动手把想法做成可以点击、触摸和验证的作品。
            </p>

            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
              <Link to="/about" className="btn-editorial-primary">
                READ CREATOR STORY →
              </Link>
              <span className="hand-note" style={{ fontSize: 16, color: '#344B32' }}>
                “Things I love. Things I notice. Things I make.”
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

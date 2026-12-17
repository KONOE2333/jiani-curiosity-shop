import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BarcodeDecoration, BrandWordmark, CuriositySeal } from '../brand/BrandMarks';

const CURSOR_PREF_KEY = 'jiani_pixel_nail_cursor_off';

export function SiteFooter() {
  const [cursorDisabled, setCursorDisabled] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.localStorage.getItem(CURSOR_PREF_KEY) === '1';
  });

  useEffect(() => {
    document.body.classList.toggle('default-cursor', cursorDisabled);
    try {
      window.localStorage.setItem(CURSOR_PREF_KEY, cursorDisabled ? '1' : '0');
    } catch {
      // ignore
    }
  }, [cursorDisabled]);
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <BrandWordmark dark />
            <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.7, color: 'rgba(245,241,231,0.84)' }}>
              嘉妮的好奇心商店 — 收集我喜欢的，创造我想要的。
              <br />
              Made out of curiosity. Always in beta.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
              <CuriositySeal size={70} />
              <div
                style={{
                  background: '#F5F1E7',
                  color: '#222',
                  padding: '6px 10px',
                  border: '1px solid #BDDB68',
                }}
              >
                <BarcodeDecoration code="ISSUE-001-WINTER26" />
              </div>
            </div>
          </div>

          <div>
            <h3 className="footer-heading">SHOP &amp; COLLECTIONS</h3>
            <ul className="footer-links">
              <li>
                <Link to="/new-in">NEW IN (Issue 001)</Link>
              </li>
              <li>
                <Link to="/shop">SHOP ALL (全部创作)</Link>
              </li>
              <li>
                <Link to="/collections">COLLECTIONS (主题系列)</Link>
              </li>
              <li>
                <Link to="/projects/sky-balance">001 空域智衡</Link>
              </li>
              <li>
                <Link to="/projects/travel-my-way">002 Travel My Way</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">ARCHIVE &amp; STORY</h3>
            <ul className="footer-links">
              <li>
                <Link to="/about">ABOUT (创作者与品牌)</Link>
              </li>
              <li>
                <Link to="/about#cv">CV / 求职方向索引</Link>
              </li>
              <li>
                <Link to="/lookbook">LOOKBOOK (99帧摄影档案)</Link>
              </li>
              <li>
                <Link to="/my-picks">MY PICKS (即将更新)</Link>
              </li>
              <li>
                <Link to="/journal">JOURNAL (即将更新)</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">CONTACT &amp; EDITION</h3>
            <p style={{ margin: '0 0 12px', fontSize: 13, lineHeight: 1.65, color: 'rgba(245,241,231,0.82)' }}>
              本站所有创作仅供浏览与交流，不进行商业售卖。私人联络方式与完整简历将在公开上线时开放，现可通过 About / CV 页面查阅各方向履历摘要。
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              <Link
                to="/about#contact"
                className="mono"
                style={{
                  display: 'inline-block',
                  padding: '7px 12px',
                  border: '1px solid #BDDB68',
                  color: '#BDDB68',
                  fontSize: 11,
                  fontWeight: 700,
                }}
              >
                ABOUT &amp; CV →
              </Link>
              <Link
                to="/brand-preview"
                className="mono"
                style={{
                  display: 'inline-block',
                  padding: '7px 10px',
                  border: '1px solid rgba(245,241,231,0.35)',
                  color: 'rgba(245,241,231,0.82)',
                  fontSize: 10.5,
                }}
              >
                CAMPAIGN &amp; LOGO CUTS
              </Link>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 JIANI&apos;S CURIOSITY SHOP · YAO JIANI · NOT FOR SALE, JUST FOR FUN.</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => setCursorDisabled((prev) => !prev)}
              className="mono"
              style={{
                border: '1px solid rgba(189,219,104,0.55)',
                background: 'transparent',
                color: '#BDDB68',
                fontSize: 10,
                padding: '3px 8px',
              }}
              title="切换像素风彩色美甲小手鼠标指针"
            >
              NAIL CURSOR: {cursorDisabled ? 'OFF' : 'ON 💅'}
            </button>
            <span>ISSUE 001 — WINTER / 2026 · LOVE → NOTICE → MAKE</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

import { Link } from 'react-router-dom';
import { BarcodeDecoration, BrandWordmark, CuriositySeal } from '../brand/BrandMarks';

export function SiteFooter() {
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
            <h3 className="footer-heading">SHOP &amp; WORKS</h3>
            <ul className="footer-links">
              <li>
                <Link to="/new-in">NEW IN (Issue 001)</Link>
              </li>
              <li>
                <Link to="/shop">SHOP ALL (全部 6 项作品)</Link>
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
            <h3 className="footer-heading">FOR RECRUITERS &amp; ARCHIVE</h3>
            <ul className="footer-links">
              <li>
                <Link to="/about">ABOUT (创作者背景)</Link>
              </li>
              <li>
                <Link to="/about#cv">CV &amp; 三方向简历预览</Link>
              </li>
              <li>
                <Link to="/lookbook">LOOKBOOK (栏目预留)</Link>
              </li>
              <li>
                <Link to="/my-picks">MY PICKS (栏目预留)</Link>
              </li>
              <li>
                <Link to="/journal">JOURNAL (栏目预留)</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">CONTACT &amp; PRIVACY NOTICE</h3>
            <p style={{ margin: '0 0 10px', fontSize: 13, lineHeight: 1.65, color: 'rgba(245,241,231,0.82)' }}>
              当前为本地高保真审查原型。手机号、私人邮箱与含个人证件照的完整 PDF 简历暂不在此公开暴露，待网站所有者审查确认后开放联系配置。
            </p>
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
              查看招聘者联系与简历说明 →
            </Link>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 JIANI&apos;S CURIOSITY SHOP · YAO JIANI · NOT FOR SALE, JUST FOR FUN.</span>
          <span>ISSUE 001 — WINTER / 2026 · LOVE → NOTICE → MAKE</span>
        </div>
      </div>
    </footer>
  );
}

import { Link } from 'react-router-dom';
import heroCampaignImg from '../../assets/generated/hero-campaign.jpg';
import { CURRENT_ISSUE } from '../../data/brand';
import { PixelMascot } from '../brand/BrandMarks';

export function HeroCampaign() {
  return (
    <section className="hero-campaign" aria-label="当期主题企划">
      <div className="hero-campaign-grid">
        <div className="hero-visual-stage">
          <img
            src={heroCampaignImg}
            alt="ISSUE 001 概念静物主视觉：墨绿帆布包、地形等高线图、银色数码相机、压花书签、黄铜指北针与彩色吊牌"
          />
          <PixelMascot />
          <span className="hero-visual-tag">
            CONCEPT CAMPAIGN VISUAL · ISSUE 001（概念企划静物，非本人实拍）
          </span>
        </div>

        <div className="hero-editorial-panel">
          <div className="hero-issue-meta">
            <span className="issue-badge">
              <span>●</span>
              <span>{CURRENT_ISSUE.issueNumber}</span>
              <span>—</span>
              <span>{CURRENT_ISSUE.seasonLabel}</span>
            </span>
            <span style={{ opacity: 0.9 }}>JIANI YAO · WHU / LZU</span>
          </div>

          <div className="hero-main-copy">
            <p className="hero-kicker">MADE OUT OF CURIOSITY · 收集我喜欢的，创造我想要的</p>
            <h1 className="hero-headline">{CURRENT_ISSUE.headlineEn}</h1>
            <p className="hero-cn-title">{CURRENT_ISSUE.headlineCn}</p>
            <p className="hero-desc">{CURRENT_ISSUE.intro}</p>
          </div>

          <div className="hero-actions-row">
            <Link to="/shop" className="btn-editorial-primary">
              SHOP ALL WORKS (06) →
            </Link>
            <Link to="/about#cv" className="btn-editorial-ghost">
              RECRUITER ENTRY / CV
            </Link>
            <span className="mono" style={{ fontSize: 10.5, opacity: 0.85, marginLeft: 'auto' }}>
              NOT FOR SALE · JUST FOR FUN
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

import { Link, useSearchParams } from 'react-router-dom';
import jianiStreetImg from '../../assets/real/creator/jiani-street-plush.jpg';
import jianiFilmImg from '../../assets/real/creator/jiani-film-flash.jpg';
import heroCollagePropImg from '../../assets/generated/hero-campaign-b.jpg';
import heroCampaignBImg from '../../assets/generated/hero-campaign-b.jpg';
import ljCoverImg from '../../assets/real/luojia-walk/pdf-p1-cover.jpg';
import tmwMapMarkImg from '../../assets/real/travel-my-way/travel-map-mark.png';
import { CURRENT_ISSUE } from '../../data/brand';
import { PixelMascot } from '../brand/BrandMarks';

export function HeroCampaign() {
  const [searchParams] = useSearchParams();
  const heroMode = searchParams.get('hero') === 'b' ? 'b' : 'a';

  if (heroMode === 'b') {
    return (
      <section className="hero-campaign-b dot-paper" aria-label="当期主题企划 · 纸本拼贴方案">
        <div className="container hero-b-inner">
          <div className="hero-b-masthead">
            <span className="issue-badge">
              {CURRENT_ISSUE.issueNumber} — {CURRENT_ISSUE.seasonLabel}
            </span>
            <span className="mono" style={{ fontSize: 11, color: '#344B32', fontWeight: 700 }}>
              COLLECTION ZINE · JIANI&apos;S CURIOSITY SHOP
            </span>
          </div>

          <div className="hero-b-stage">
            <div className="hero-b-copy-layer">
              <p className="hand-note hero-b-hand">Love → Notice → Make</p>
              <h1 className="hero-b-headline">
                NOT JUST
                <br />
                ONE THING.
              </h1>
              <p className="hero-b-cn">{CURRENT_ISSUE.headlineCn}</p>
              <div className="hero-b-cta-row">
                <Link to="/shop" className="btn-editorial-primary">
                  ENTER SHOP (06) →
                </Link>
              </div>
            </div>

            <div className="hero-b-collage-layer">
              <div className="collage-main-card">
                <img src={heroCampaignBImg} alt="ISSUE 001 独立杂志拼贴视觉" />
                <span className="collage-tape-top" aria-hidden="true" />
              </div>

              <div className="collage-float-photo">
                <img src={ljCoverImg} alt="珞珈漫游指南作品封面" />
                <span className="mono">LUOJIA WALK</span>
              </div>

              <div className="collage-float-stamp">
                <img src={tmwMapMarkImg} alt="手绘地图印章" />
              </div>

              <PixelMascot showBubbleDefault={false} />
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Primary Hero: Vintage Red backdrop + Left Poster Typography + Right Creative Zine Collage with Jiani's 2 photos
  return (
    <section className="hero-campaign-red-collage" aria-label="当期主题企划">
      <div className="container hero-rc-grid">
        {/* Left: Minimalist Editorial Poster Typography directly on Vintage Red */}
        <div className="hero-rc-left">
          <div className="hero-rc-meta">
            <span className="hero-a-issue">
              {CURRENT_ISSUE.issueNumber} — {CURRENT_ISSUE.seasonLabel}
            </span>
          </div>

          <div className="hero-rc-title-block">
            <h1 className="hero-a-headline">
              NOT JUST
              <br />
              ONE THING.
            </h1>
            <p className="hero-a-cn">{CURRENT_ISSUE.headlineCn}</p>
            <div className="hero-a-actions">
              <Link to="/shop" className="hero-a-cta">
                EXPLORE ISSUE 001 →
              </Link>
              <Link to="/lookbook" className="hero-rc-secondary-link">
                LOOKBOOK (99)
              </Link>
            </div>
          </div>

          <div className="hero-rc-foot mono">
            MADE OUT OF CURIOSITY · LOVE → NOTICE → MAKE
          </div>
        </div>

        {/* Right: Creative Zine Collage featuring Jiani's 2 personal photos + tactile cutouts */}
        <div className="hero-rc-collage" aria-label="创作者个人拼贴视觉">
          {/* Background textured zine scrap layer */}
          <div className="rc-scrap-bg">
            <img
              src={heroCollagePropImg}
              alt="拼贴底衬静物"
            />
          </div>

          {/* Acid green graphic tag chip */}
          <div className="rc-tag-sticker mono" aria-hidden="true">
            ALWAYS IN BETA ✦
          </div>

          {/* Geo contour & coordinate tag (WHU M.S. Geography + LZU B.S.) */}
          <div className="rc-geo-ticket mono" aria-hidden="true">
            <span className="rc-geo-dot" />
            <span>30°32&apos;N · LUOJIA HILL</span>
            <strong>GEOGRAPHY × AI</strong>
          </div>

          {/* Photo 1: Sunny street + green glasses + plushie + matcha */}
          <figure className="rc-photo-primary">
            <span className="rc-tape" aria-hidden="true" />
            <img
              src={jianiStreetImg}
              alt="Jiani 个人生活拼贴照片：绿色镜框、抹茶冰淇淋与等高线毛绒玩偶"
            />
            <figcaption className="hand-note">
              Matcha, green frames &amp; cloud buddy ✦
            </figcaption>
          </figure>

          {/* REDSCHOOL / Hollister aesthetic color swatch card */}
          <div className="rc-swatch-card" aria-hidden="true">
            <div className="rc-swatch-row">
              <span style={{ background: '#DB5147' }} />
              <span style={{ background: '#DE9ABF' }} />
              <span style={{ background: '#BDDB68' }} />
              <span style={{ background: '#344B32' }} />
              <span style={{ background: '#6384B5' }} />
            </div>
            <span className="mono rc-swatch-label">给我点颜色瞧瞧 · PALETTE 01</span>
          </div>

          {/* Photo 2: Direct-flash analog film vibe */}
          <figure className="rc-photo-secondary">
            <span className="rc-tape-pink" aria-hidden="true" />
            <img
              src={jianiFilmImg}
              alt="Jiani 胶片直闪风格个人照片"
            />
            <figcaption className="mono">35MM FLASH / BETA</figcaption>
          </figure>

          {/* Kyoto / Travel / JLPT N3 rail ticket stub */}
          <div className="rc-rail-stub mono" aria-hidden="true">
            <span className="rc-rail-route">WUH ⇄ TYO / KYOTO</span>
            <span className="rc-rail-note">抹茶と散歩 · JLPT N3</span>
          </div>

          {/* Mini map mark & pixel mascot */}
          <div className="rc-stamp-badge" aria-hidden="true">
            <img src={tmwMapMarkImg} alt="" />
          </div>

          <div className="rc-mascot-anchor">
            <PixelMascot />
          </div>
        </div>
      </div>
    </section>
  );
}

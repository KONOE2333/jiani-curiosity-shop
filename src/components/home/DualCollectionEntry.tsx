import { Link } from 'react-router-dom';
import thingsIMakeImg from '../../assets/generated/things-i-make.jpg';
import thingsILoveImg from '../../assets/generated/things-i-love.jpg';

export function DualCollectionEntry() {
  return (
    <section className="dual-entry-section" aria-label="双栏主题入口">
      {/* Left: THINGS I MAKE (Teal Gingham Frame) */}
      <div className="dual-panel-wrap gingham-teal">
        <div className="dual-panel-frame">
          <Link to="/shop" className="dual-panel-inner" aria-label="进入 THINGS I MAKE 作品目录">
            <img
              src={thingsIMakeImg}
              alt="THINGS I MAKE 编辑平铺：等高线折叠地图、点阵手帐路由手机、青绿三角尺与蓝图草稿"
              className="dual-panel-bg-img"
            />
            <div className="dual-subtle-vignette" aria-hidden="true" />

            <div className="dual-cta-bottom">
              <span className="dual-translucent-btn teal">THINGS I MAKE · 我创造的 →</span>
              <span className="dual-micro-note">06 DIGITAL &amp; SPATIAL WORKS</span>
            </div>
          </Link>
        </div>
      </div>

      {/* Right: THINGS I LOVE (Violet Gingham Frame -> Live Lookbook) */}
      <div className="dual-panel-wrap gingham-violet">
        <div className="dual-panel-frame">
          <Link to="/lookbook" className="dual-panel-inner" aria-label="进入 LOOKBOOK 摄影集">
            <img
              src={thingsILoveImg}
              alt="THINGS I LOVE 摄影与生活平铺视觉"
              className="dual-panel-bg-img"
            />
            <div className="dual-subtle-vignette" aria-hidden="true" />

            <div className="dual-cta-bottom">
              <span className="dual-translucent-btn violet">THINGS I LOVE · 摄影瞬间 →</span>
              <span className="dual-micro-note">99 FRAMES · LOOKBOOK LIVE</span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}

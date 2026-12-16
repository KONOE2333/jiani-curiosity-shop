import { Link } from 'react-router-dom';
import thingsILoveImg from '../../assets/generated/things-i-love.jpg';
import skyCorridorImg from '../../assets/real/sky-balance/corridor-3d.jpg';
import ljMountainImg from '../../assets/real/luojia-walk/02-mountain.jpg';
import xlCabinDayImg from '../../assets/real/xianglin-station/04-cabin-day.jpg';

export function DualCollectionEntry() {
  return (
    <section className="dual-entry-section" aria-label="双栏主题入口">
      {/* Left: THINGS I MAKE (Teal Gingham Frame + Real Project Screenshots) */}
      <div className="dual-panel-wrap gingham-teal">
        <div className="dual-panel-frame">
          <div className="dual-panel-inner">
            <div className="make-collage-stage">
              <div className="make-shot make-shot-tall">
                <img
                  src={skyCorridorImg}
                  alt="空域智衡三维航路走廊实机画面"
                  className="dual-panel-bg-img"
                />
                <span className="make-shot-caption" style={{ bottom: 'auto', top: 44 }}>
                  001 空域智衡 · 实机画面
                </span>
              </div>

              <div className="make-shot">
                <img
                  src={ljMountainImg}
                  alt="珞珈漫游指南 7 层纸雕等高线山体"
                  className="dual-panel-bg-img"
                />
                <span className="make-shot-caption">004 珞珈漫游 · 实机截图</span>
              </div>

              <div className="make-shot">
                <img
                  src={xlCabinDayImg}
                  alt="翔霖小站 3D 温暖木屋探索版"
                  className="dual-panel-bg-img"
                />
                <span className="make-shot-caption">003 翔霖小站 · 3D 木屋</span>
              </div>
            </div>

            <div className="dual-overlay-top">
              <span className="dual-label-chip">01 / THINGS I MAKE · 我创造的东西</span>
              <span className="dual-label-chip" style={{ background: '#BDDB68' }}>
                06 PROJECTS
              </span>
            </div>

            <div className="dual-cta-bottom">
              <Link to="/shop" className="dual-translucent-btn teal">
                Browse Things I Make →
              </Link>
              <span className="dual-subtext-pill">
                数字产品 · AI 应用 · 地理交互 · 社区与浏览器工具
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Right: THINGS I LOVE (Violet Gingham Frame + Editorial Lookbook Visual) */}
      <div className="dual-panel-wrap gingham-violet">
        <div className="dual-panel-frame">
          <div className="dual-panel-inner">
            <img
              src={thingsILoveImg}
              alt="THINGS I LOVE 概念视觉：复古胶片、抹茶罐、银色卡片相机与手写明信片平铺"
              className="dual-panel-bg-img"
            />

            <div className="dual-overlay-top">
              <span className="dual-label-chip">02 / THINGS I LOVE · 我喜欢的东西</span>
              <span className="dual-label-chip" style={{ background: '#EBD78C' }}>
                CONCEPT ARCHIVE WIP
              </span>
            </div>

            <div className="dual-cta-bottom">
              <Link to="/my-picks" className="dual-translucent-btn violet">
                Explore Things I Love →
              </Link>
              <span className="dual-subtext-pill">
                概念视觉预览 · 私人选品/摄影栏目待更新（不虚构收藏）
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

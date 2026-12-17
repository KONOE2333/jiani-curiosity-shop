import { Link } from 'react-router-dom';
import { BrandWordmark, LogoCandidateId } from '../components/brand/BrandMarks';

const LOGO_CANDIDATES: {
  id: LogoCandidateId;
  code: string;
  name: string;
  tag: string;
  notes: string;
  previewParam: string;
}[] = [
  {
    id: 'editorial',
    code: 'CANDIDATE 01（推荐默认）',
    name: 'Editorial Serif + Wide Sans',
    tag: 'RECOMMENDED',
    notes:
      '高对比衬线斜体「JIANI’S」搭配宽字距无衬线「CURIOSITY SHOP」与墨绿四角星，剥离工程感矩形框，最贴近独立服装品牌与买手店门头气质。',
    previewParam: '/?logo=1',
  },
  {
    id: 'woven',
    code: 'CANDIDATE 02',
    name: 'Woven Garment Label',
    tag: 'CLOTHING TAG',
    notes:
      '模拟服装领口织唛吊牌的极简白底细线框与两侧红色缝线点缀，粗体紧字距无衬线更具潮牌识别度，可在纯白顶栏上保持清晰轮廓。',
    previewParam: '/?logo=2',
  },
  {
    id: 'archive',
    code: 'CANDIDATE 03',
    name: 'Playful Sprout Pill',
    tag: 'Y2K ARCHIVE',
    notes:
      '融合纸白色胶囊轮廓与迷你像素小芽图标，视觉最俏皮年轻，适合与复古红或粉紫季度企划同框。',
    previewParam: '/?logo=3',
  },
];

export function BrandPreviewPage() {
  return (
    <div style={{ background: '#FAF8F2', minHeight: '75vh' }}>
      <section style={{ borderBottom: '1.5px solid #222', background: '#FFFFFF', padding: '38px var(--gutter)' }}>
        <div className="container" style={{ paddingInline: 0 }}>
          <p className="section-eyebrow">BRAND IDENTITY &amp; CAMPAIGN CUTS · P2 视觉方案对比</p>
          <h1 className="section-title" style={{ fontSize: 'clamp(28px, 3.6vw, 44px)', marginBottom: 10 }}>
            Logo 候选字标 &amp; 首屏 Campaign 双方案
          </h1>
          <p style={{ margin: 0, fontSize: 14.5, color: '#585852', maxWidth: '64ch' }}>
            方便网站所有者与主控在同一视觉系统中横向比较 3 个原创品牌标识候选，并一键切换体验首屏 Campaign 方案 A（全幅视觉，推荐默认）与方案 B（杂志拼贴排版）。
          </p>
        </div>
      </section>

      <section className="container" style={{ paddingBlock: 40 }}>
        <h2 className="mono" style={{ fontSize: 12, letterSpacing: '0.1em', color: '#344B32', margin: '0 0 18px' }}>
          01 / BRAND WORDMARK CANDIDATES — 原创品牌字标候选对比
        </h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 20,
            marginBottom: 48,
          }}
        >
          {LOGO_CANDIDATES.map((cand) => (
            <article
              key={cand.id}
              style={{
                border: '1.5px solid #222222',
                background: '#FFFFFF',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div
                style={{
                  padding: '12px 16px',
                  borderBottom: '1px solid #E2DFD5',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  background: '#FAF8F2',
                }}
              >
                <span className="mono" style={{ fontSize: 10.5, fontWeight: 700 }}>
                  {cand.code}
                </span>
                <span
                  className="mono"
                  style={{
                    fontSize: 9.5,
                    fontWeight: 700,
                    padding: '2px 7px',
                    background: cand.id === 'editorial' ? '#344B32' : '#E8E3D5',
                    color: cand.id === 'editorial' ? '#BDDB68' : '#222',
                  }}
                >
                  {cand.tag}
                </span>
              </div>

              {/* Light header context */}
              <div
                style={{
                  padding: '34px 20px',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  borderBottom: '1px dashed #DED9CC',
                  background: '#FFFFFF',
                  minHeight: 112,
                }}
              >
                <BrandWordmark variant={cand.id} />
              </div>

              {/* Dark footer context */}
              <div
                style={{
                  padding: '24px 20px',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  background: '#222222',
                  minHeight: 84,
                }}
              >
                <BrandWordmark variant={cand.id} dark />
              </div>

              <div style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
                <h3 style={{ margin: 0, fontSize: 17 }}>{cand.name}</h3>
                <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.65, color: '#444' }}>{cand.notes}</p>
                <div style={{ marginTop: 'auto', paddingTop: 8 }}>
                  <Link to={cand.previewParam} className="btn-editorial-primary" style={{ padding: '8px 14px' }}>
                    在顶栏实时预览此标识 →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <h2 className="mono" style={{ fontSize: 12, letterSpacing: '0.1em', color: '#344B32', margin: '0 0 18px' }}>
          02 / HERO CAMPAIGN OPTIONS — 两种首屏企划方案实时入口
        </h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 20,
          }}
        >
          <div style={{ border: '1.5px solid #222', background: '#DB5147', color: '#FFF', padding: 26 }}>
            <span className="issue-badge" style={{ marginBottom: 12 }}>
              SCHEME A · 推荐默认
            </span>
            <h3 style={{ margin: '0 0 8px', fontSize: 22 }}>全幅红底时装企划大片</h3>
            <p style={{ margin: '0 0 18px', fontSize: 14, lineHeight: 1.65, opacity: 0.94 }}>
              全宽饱和复古红摄影场景，大幅删减说明性段落，仅保留杂志大字标题、期号与单个进入按钮，最大程度接近 SCULPTOR 首屏呼吸感与冲击力。
            </p>
            <Link to="/?hero=a" className="btn-editorial-primary">
              打开方案 A 首屏 →
            </Link>
          </div>

          <div style={{ border: '1.5px solid #222', background: '#F5F1E7', color: '#222', padding: 26 }}>
            <span
              className="mono"
              style={{
                display: 'inline-block',
                padding: '4px 10px',
                background: '#222',
                color: '#F5F1E7',
                fontSize: 11,
                fontWeight: 700,
                marginBottom: 12,
              }}
            >
              SCHEME B · 创意杂志拼贴备选
            </span>
            <h3 style={{ margin: '0 0 8px', fontSize: 22 }}>独立创意杂志拼贴海报</h3>
            <p style={{ margin: '0 0 18px', fontSize: 14, lineHeight: 1.65, color: '#3A3A35' }}>
              以纸白色刊物拼贴、倾斜底片与手写标注营造 Zine 编辑感，在视觉主图与不对称刊头排版之间做直接对照。
            </p>
            <Link to="/?hero=b" className="btn-editorial-primary" style={{ background: '#BDDB68' }}>
              打开方案 B 首屏 →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

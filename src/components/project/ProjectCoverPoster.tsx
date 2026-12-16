import { ProjectItem } from '../../data/projects';
import tmwMapMarkImg from '../../assets/real/travel-my-way/travel-map-mark.png';
import ljMountainImg from '../../assets/real/luojia-walk/02-mountain.jpg';
import xlWallImg from '../../assets/real/xianglin-station/02-wall.jpg';

/**
 * Curated brand-poster framing for each project so no two works share
 * an identical template and raw screenshots sit inside intentional editorial compositions.
 */
export function ProjectCoverPoster({ project }: { project: ProjectItem }) {
  const { posterTheme, coverImage, code, title, year } = project;

  if (posterTheme.mode === 'dictionary') {
    return (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: '#F5F1E7',
          padding: 'clamp(10px, 1.5vw, 18px)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          border: '5px solid #344B32',
          position: 'relative',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '1.5px solid #222',
            paddingTop: 22,
            paddingBottom: 5,
            fontFamily: 'var(--font-mono)',
            fontSize: 9.5,
            color: '#344B32',
            fontWeight: 700,
          }}
        >
          <span>SPECIMEN // MV3</span>
          <span>EN → ZH/JA</span>
        </div>

        <div
          style={{
            background: '#FFFFFF',
            border: '1.5px solid #222222',
            padding: 'clamp(9px, 1.2vw, 14px) clamp(8px, 1vw, 12px)',
            boxShadow: '3px 3px 0 #344B32',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              flexWrap: 'wrap',
              gap: 4,
            }}
          >
            <span className="serif" style={{ fontSize: 'clamp(15px, 1.8vw, 22px)', fontWeight: 700, color: '#222' }}>
              Serendipity
            </span>
            <span
              className="mono"
              style={{
                fontSize: 8.5,
                padding: '2px 5px',
                background: '#BDDB68',
                border: '1px solid #222',
                fontWeight: 700,
              }}
            >
              [SPACE]
            </span>
          </div>
          <div
            style={{
              marginTop: 8,
              paddingTop: 7,
              borderTop: '1px dashed #CCC6B8',
              fontSize: 'clamp(10.5px, 1vw, 12px)',
              lineHeight: 1.5,
              color: '#222',
            }}
          >
            <div>
              <strong className="mono" style={{ color: '#344B32', fontSize: 10 }}>
                中{' '}
              </strong>
              意外发现珍宝的运气
            </div>
            <div style={{ marginTop: 4 }}>
              <strong className="mono" style={{ color: '#DB5147', fontSize: 10 }}>
                日{' '}
              </strong>
              思いがけない幸運・巡り合わせ
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <span className="hand-note" style={{ fontSize: 12.5, color: '#344B32', transform: 'rotate(-2deg)' }}>
            No floating bubble clutter.
          </span>
          <span
            className="mono"
            style={{
              fontSize: 9.5,
              background: '#222',
              color: '#F5F1E7',
              padding: '3px 6px',
            }}
          >
            NMT · 471 LOC
          </span>
        </div>
      </div>
    );
  }

  if (posterTheme.mode === 'atlas') {
    return (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: '#132520',
          backgroundImage:
            'linear-gradient(rgba(189,219,104,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(189,219,104,0.1) 1px, transparent 1px)',
          backgroundSize: '22px 22px',
          padding: 14,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          color: '#F5F1E7',
        }}
      >
        <div
          className="mono"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: 9.5,
            color: '#BDDB68',
            paddingTop: 24,
          }}
        >
          <span>FIG. 01 // VOXEL MODEL</span>
          <span>0–200M · 8 LAYERS</span>
        </div>
        <div
          style={{
            border: '1.5px solid #BDDB68',
            background: '#FFFFFF',
            overflow: 'hidden',
            flex: 1,
            margin: '8px 0',
          }}
        >
          {coverImage && (
            <img
              src={coverImage}
              alt={title}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          )}
        </div>
        <div
          className="mono"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: 9.5,
            color: '#DCE7DE',
          }}
        >
          <span>WUHAN EAST LAKE CASE</span>
          <span>248,624 VOXELS</span>
        </div>
      </div>
    );
  }

  if (posterTheme.mode === 'travel') {
    return (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: '#EBD78C',
          padding: 12,
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div
          style={{
            flex: 1,
            border: '1.5px solid #1D1E1C',
            overflow: 'hidden',
            position: 'relative',
            background: '#FAF8F2',
          }}
        >
          {coverImage && (
            <img
              src={coverImage}
              alt={title}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          )}
          <div
            style={{
              position: 'absolute',
              right: 10,
              bottom: 10,
              width: 66,
              height: 66,
              background: '#FFFFFF',
              border: '1.5px solid #1D1E1C',
              padding: 4,
              boxShadow: '2px 2px 0 #1D1E1C',
              transform: 'rotate(4deg)',
            }}
          >
            <img
              src={tmwMapMarkImg}
              alt="Travel My Way real icon"
              style={{ width: '100%', height: '100%', objectFit: 'contain' }}
            />
          </div>
        </div>
        <div
          className="mono"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            paddingTop: 7,
            fontSize: 9.5,
            fontWeight: 700,
            color: '#1D1E1C',
          }}
        >
          <span>COLLECT → ORGANIZE → PLAN</span>
          <span>ANDROID MVP</span>
        </div>
      </div>
    );
  }

  if (posterTheme.mode === 'dreamcore') {
    return (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: '#111828',
          padding: 12,
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div
          style={{
            flex: 1,
            border: '1.5px solid #7FD8FF',
            overflow: 'hidden',
            position: 'relative',
          }}
        >
          {coverImage && (
            <img
              src={coverImage}
              alt={title}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          )}
          <div
            style={{
              position: 'absolute',
              left: 10,
              bottom: 10,
              width: '44%',
              border: '1.5px solid #DE9ABF',
              boxShadow: '3px 3px 0 #111828',
              overflow: 'hidden',
            }}
          >
            <img
              src={xlWallImg}
              alt="Dual tab wall"
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          </div>
        </div>
        <div
          className="mono"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            paddingTop: 7,
            fontSize: 9.5,
            color: '#9ED8FF',
          }}
        >
          <span>PRIVATE MEMORY ARCHIVE</span>
          <span>8 PAGES · 3D CABIN</span>
        </div>
      </div>
    );
  }

  if (posterTheme.mode === 'botanical') {
    return (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: '#F4EFE3',
          border: '6px solid #174E42',
          padding: 10,
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div style={{ flex: 1, overflow: 'hidden', border: '1px solid #174E42', position: 'relative' }}>
          {coverImage && (
            <img
              src={coverImage}
              alt={title}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          )}
          <div
            style={{
              position: 'absolute',
              right: 8,
              bottom: 8,
              width: '46%',
              border: '1.5px solid #F5F1E7',
              boxShadow: '2px 2px 0 rgba(0,0,0,0.4)',
              overflow: 'hidden',
            }}
          >
            <img
              src={ljMountainImg}
              alt="Contour mountain"
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          </div>
        </div>
        <div
          className="mono"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            paddingTop: 6,
            fontSize: 9.5,
            color: '#174E42',
            fontWeight: 700,
          }}
        >
          <span>7-LAYER CONTOUR</span>
          <span>WHU FIELD GUIDE</span>
        </div>
      </div>
    );
  }

  // Y2K Pink Aura Cam
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: 'linear-gradient(135deg, #DE9ABF 0%, #E7D2E3 55%, #D6D9DF 100%)',
        padding: 12,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      <div style={{ flex: 1, border: '1.5px solid #222', overflow: 'hidden', position: 'relative' }}>
        {coverImage && (
          <img
            src={coverImage}
            alt={title}
            loading="lazy"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        )}
        <span
          className="mono"
          style={{
            position: 'absolute',
            right: 8,
            bottom: 8,
            background: '#FFFFFF',
            border: '1px solid #222',
            padding: '3px 7px',
            fontSize: 9.5,
            fontWeight: 700,
          }}
        >
          ✦ 4-CUT STUDIO
        </span>
      </div>
      <div
        className="mono"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          paddingTop: 7,
          fontSize: 9.5,
          fontWeight: 700,
          color: '#222',
        }}
      >
        <span>{code} / GESTURE AR</span>
        <span>{year}</span>
      </div>
    </div>
  );
}

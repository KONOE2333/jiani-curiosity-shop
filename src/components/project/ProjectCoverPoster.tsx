import { ProjectItem } from '../../data/projects';
import tmwMapMarkImg from '../../assets/real/travel-my-way/travel-map-mark.png';

/**
 * Curated editorial cover presentation for each project:
 * prioritizes high image weight and clean fashion-catalog restraint,
 * free from engineering headers or noisy debug labels.
 */
export function ProjectCoverPoster({ project }: { project: ProjectItem }) {
  const { posterTheme, coverImage, title } = project;

  if (posterTheme.mode === 'dictionary') {
    return (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: '#F5F1E7',
          padding: 'clamp(14px, 2vw, 22px)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          border: '5px solid #344B32',
        }}
      >
        <div
          className="mono"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: 9.5,
            color: '#344B32',
            letterSpacing: '0.08em',
            paddingRight: 38,
          }}
        >
          <span>WORD BRIDGE</span>
          <span>EN → ZH / JA</span>
        </div>

        <div
          style={{
            background: '#FFFFFF',
            border: '1.5px solid #222222',
            padding: 'clamp(12px, 1.5vw, 18px) clamp(10px, 1.2vw, 15px)',
            boxShadow: '4px 4px 0 #344B32',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              flexWrap: 'wrap',
              gap: 6,
            }}
          >
            <span className="serif" style={{ fontSize: 'clamp(18px, 2.2vw, 26px)', fontWeight: 700, color: '#222' }}>
              Serendipity
            </span>
            <span
              className="mono"
              style={{
                fontSize: 9,
                padding: '2px 6px',
                background: '#BDDB68',
                border: '1px solid #222',
                fontWeight: 700,
              }}
            >
              SPACE
            </span>
          </div>
          <div
            style={{
              marginTop: 10,
              paddingTop: 9,
              borderTop: '1px dashed #CCC6B8',
              fontSize: 'clamp(11px, 1.1vw, 13px)',
              lineHeight: 1.6,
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
              思いがけない幸運
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span className="hand-note" style={{ fontSize: 13.5, color: '#344B32', transform: 'rotate(-2deg)' }}>
            Select, press Space, keep reading.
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
          padding: 10,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div
          style={{
            flex: 1,
            border: '1px solid rgba(189, 219, 104, 0.5)',
            background: '#FFFFFF',
            overflow: 'hidden',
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
          padding: 10,
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div
          style={{
            flex: 1,
            border: '1px solid #1D1E1C',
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
              width: 60,
              height: 60,
              background: '#FFFFFF',
              border: '1.5px solid #1D1E1C',
              padding: 4,
              boxShadow: '2px 2px 0 #1D1E1C',
              transform: 'rotate(4deg)',
            }}
          >
            <img
              src={tmwMapMarkImg}
              alt="Travel My Way 手绘地图图标"
              style={{ width: '100%', height: '100%', objectFit: 'contain' }}
            />
          </div>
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
          background: 'radial-gradient(circle at 50% 45%, #131D34 0%, #090E1A 100%)',
          padding: '16px 10px 14px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          color: '#EAF3FF',
        }}
      >
        <div
          className="mono"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: 9,
            letterSpacing: '0.08em',
            color: '#7FD8FF',
            paddingRight: 40,
          }}
        >
          <span>XIANG LIN STATION</span>
          <span>11 YRS ★</span>
        </div>

        <div
          style={{
            border: '1px solid rgba(127, 216, 255, 0.45)',
            boxShadow: '0 8px 22px rgba(0, 0, 0, 0.45)',
            overflow: 'hidden',
            background: '#090E1A',
          }}
        >
          {coverImage && (
            <img
              src={coverImage}
              alt={title}
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          )}
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 8,
            borderTop: '1px dashed rgba(222, 154, 191, 0.4)',
            paddingTop: 8,
          }}
        >
          <span className="hand-note" style={{ fontSize: 13.5, color: '#DE9ABF' }}>
            Memory &amp; Starlight ✦
          </span>
          <span className="mono" style={{ fontSize: 9, color: 'rgba(234,243,255,0.72)' }}>
            2,741 DAYS
          </span>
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
          border: '5px solid #174E42',
          padding: 8,
          position: 'relative',
          display: 'flex',
        }}
      >
        <div style={{ flex: 1, overflow: 'hidden', border: '1px solid #174E42', position: 'relative' }}>
          {coverImage && (
            <img
              src={coverImage}
              alt={title}
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }}
            />
          )}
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
        padding: 10,
        display: 'flex',
      }}
    >
      <div style={{ flex: 1, border: '1px solid #222', overflow: 'hidden', position: 'relative' }}>
        {coverImage && (
          <img
            src={coverImage}
            alt={title}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        )}
      </div>
    </div>
  );
}

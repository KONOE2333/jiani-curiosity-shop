import { useState } from 'react';

export function BrandWordmark({ dark = false }: { dark?: boolean }) {
  return (
    <span
      className="brand-box-logo"
      style={
        dark
          ? {
              background: '#2B2B28',
              borderColor: '#56564E',
              color: '#F5F1E7',
            }
          : undefined
      }
    >
      <span
        className="brand-box-title"
        style={dark ? { color: '#F5F1E7' } : undefined}
      >
        JIANI&apos;S CURIOSITY SHOP
      </span>
      <span
        className="brand-box-sub"
        style={dark ? { color: '#BDDB68', borderColor: '#56564E' } : undefined}
      >
        NOT FOR SALE
      </span>
    </span>
  );
}

export function CuriositySeal({ size = 84 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      aria-label="Made out of curiosity seal"
      style={{ flexShrink: 0 }}
    >
      <circle
        cx="50"
        cy="50"
        r="46"
        fill="#F5F1E7"
        stroke="#344B32"
        strokeWidth="2"
        strokeDasharray="4 3"
      />
      <circle cx="50" cy="50" r="35" fill="none" stroke="#344B32" strokeWidth="1" />
      <text
        x="50"
        y="25"
        textAnchor="middle"
        fontSize="7.2"
        fontFamily="monospace"
        fontWeight="700"
        fill="#344B32"
        letterSpacing="1.2"
      >
        MADE OUT OF
      </text>
      <text
        x="50"
        y="80"
        textAnchor="middle"
        fontSize="7.2"
        fontFamily="monospace"
        fontWeight="700"
        fill="#344B32"
        letterSpacing="1.2"
      >
        CURIOSITY ★
      </text>
      {/* Botanical contour crest + J mark */}
      <path
        d="M32 50 C38 39, 62 39, 68 50 C62 61, 38 61, 32 50 Z"
        fill="#BDDB68"
        stroke="#344B32"
        strokeWidth="1.5"
      />
      <text
        x="50"
        y="54.5"
        textAnchor="middle"
        fontSize="16"
        fontFamily="Georgia, serif"
        fontWeight="700"
        fill="#222222"
      >
        J
      </text>
    </svg>
  );
}

export function BarcodeDecoration({ code = 'JCS-001-2026' }: { code?: string }) {
  const widths = [2, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 3, 1, 2, 1, 2, 3, 1, 2];
  let x = 2;
  const rects = widths.map((w, i) => {
    const el = <rect key={i} x={x} y={2} width={w} height={24} fill="#222222" />;
    x += w + (i % 2 === 0 ? 2 : 1.5);
    return el;
  });

  return (
    <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'flex-start', gap: 2 }}>
      <svg width={x + 2} height="28" viewBox={`0 0 ${x + 2} 28`} aria-hidden="true">
        {rects}
      </svg>
      <span className="mono" style={{ fontSize: 9, letterSpacing: '0.14em', color: '#555' }}>
        {code} · JUST FOR FUN
      </span>
    </div>
  );
}

const MASCOT_QUOTES = [
  'NOT FOR SALE ★',
  'LOVE → NOTICE → MAKE',
  'ISSUE 001 / WINTER 2026',
  'ALWAYS IN BETA · 好奇心营业中',
];

/**
 * Original pixel-art sprout explorer mascot ("Mori-Chan / 小芽奇奇").
 * 100% original design — does NOT copy SCULPTOR's Nyan Cat.
 */
export function PixelMascot({ showBubbleDefault = true }: { showBubbleDefault?: boolean }) {
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [showBubble, setShowBubble] = useState(showBubbleDefault);

  const handleClick = () => {
    setShowBubble(true);
    setQuoteIdx((prev) => (prev + 1) % MASCOT_QUOTES.length);
  };

  return (
    <div className="mascot-spot">
      {showBubble && (
        <div className="mascot-bubble" role="status">
          {MASCOT_QUOTES[quoteIdx]}
        </div>
      )}
      <button
        type="button"
        className="mascot-btn"
        onClick={handleClick}
        aria-label="点击切换好奇心小芽吉祥物台词"
        title="Mori-Chan（原创像素小芽候选版本 · 点击换台词）"
      >
        <svg
          width="68"
          height="52"
          viewBox="0 0 34 26"
          shapeRendering="crispEdges"
          style={{ filter: 'drop-shadow(2px 2px 0px #222222)' }}
        >
          {/* Curiosity sparkle trail (3 colors: Acid Green, Butter Yellow, Bubblegum Pink) */}
          <rect x="0" y="13" width="3" height="2" fill="#BDDB68" />
          <rect x="4" y="10" width="2" height="2" fill="#EBD78C" />
          <rect x="4" y="16" width="2" height="2" fill="#DE9ABF" />
          <rect x="7" y="12" width="3" height="3" fill="#BDDB68" />

          {/* Sprout leaves */}
          <rect x="17" y="1" width="4" height="2" fill="#BDDB68" />
          <rect x="13" y="3" width="4" height="2" fill="#A8B58D" />
          <rect x="21" y="3" width="4" height="2" fill="#A8B58D" />
          <rect x="18" y="3" width="2" height="4" fill="#344B32" />

          {/* Head outline & Paper White face */}
          <rect x="11" y="7" width="16" height="12" fill="#222222" />
          <rect x="12" y="8" width="14" height="10" fill="#F5F1E7" />

          {/* Round Explorer Glasses */}
          <rect x="13" y="10" width="5" height="5" fill="#222222" />
          <rect x="20" y="10" width="5" height="5" fill="#222222" />
          <rect x="18" y="12" width="2" height="1" fill="#222222" />
          <rect x="14" y="11" width="3" height="3" fill="#FFFFFF" />
          <rect x="21" y="11" width="3" height="3" fill="#FFFFFF" />
          <rect x="15" y="12" width="2" height="2" fill="#344B32" />
          <rect x="22" y="12" width="2" height="2" fill="#344B32" />

          {/* Cheek & smile */}
          <rect x="13" y="15" width="2" height="1" fill="#DE9ABF" />
          <rect x="23" y="15" width="2" height="1" fill="#DE9ABF" />
          <rect x="17" y="16" width="4" height="1" fill="#DB5147" />

          {/* Forest-Green Jacket Body & Mini Camera Strap */}
          <rect x="12" y="19" width="14" height="5" fill="#344B32" />
          <rect x="15" y="19" width="8" height="4" fill="#BDDB68" />
          <rect x="17" y="20" width="4" height="2" fill="#222222" />
          <rect x="18" y="20" width="2" height="1" fill="#EBD78C" />

          {/* Boots */}
          <rect x="13" y="24" width="4" height="2" fill="#222222" />
          <rect x="21" y="24" width="4" height="2" fill="#222222" />
        </svg>
      </button>
    </div>
  );
}

export function HeartIcon({ filled = false, size = 16 }: { filled?: boolean; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <path d="M12 21s-7-4.6-9.5-9.1C.8 8.7 2.4 4.8 6.2 4.1c2.3-.4 4.4.7 5.8 2.4 1.4-1.7 3.5-2.8 5.8-2.4 3.8.7 5.4 4.6 3.7 7.8C19 16.4 12 21 12 21z" />
    </svg>
  );
}

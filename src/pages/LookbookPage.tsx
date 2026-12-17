import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  LOOKBOOK_CATEGORIES,
  LOOKBOOK_PHOTOS,
  LookbookCategory,
  LookbookPhoto,
} from '../data/lookbook';
import { HeartIcon } from '../components/brand/BrandMarks';
import { withBase } from '../utils/paths';

type LookbookFilter = LookbookCategory | 'SAVED';

const LOOKBOOK_STORAGE_KEY = 'jiani_curiosity_lookbook_saved_v1';

function readInitialSavedIds(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(LOOKBOOK_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function LookbookPage() {
  const [selectedFilter, setSelectedFilter] = useState<LookbookFilter>('ALL');
  const [desktopCols, setDesktopCols] = useState<4 | 3 | 2>(4);
  const [savedIds, setSavedIds] = useState<string[]>(readInitialSavedIds);
  const [lightboxId, setLightboxId] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(LOOKBOOK_STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota errors in restricted modes
    }
  }, [savedIds]);

  const savedSet = useMemo(() => new Set(savedIds), [savedIds]);

  const filteredPhotos = useMemo(() => {
    if (selectedFilter === 'ALL') return LOOKBOOK_PHOTOS;
    if (selectedFilter === 'SAVED') {
      return LOOKBOOK_PHOTOS.filter((p) => savedSet.has(p.id));
    }
    return LOOKBOOK_PHOTOS.filter((p) => p.category === selectedFilter);
  }, [selectedFilter, savedSet]);

  const activeIndex = useMemo(() => {
    if (!lightboxId) return -1;
    return filteredPhotos.findIndex((p) => p.id === lightboxId);
  }, [filteredPhotos, lightboxId]);

  const activePhoto: LookbookPhoto | null =
    activeIndex >= 0 ? filteredPhotos[activeIndex] : null;

  useEffect(() => {
    if (!activePhoto) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxId(null);
      } else if (e.key === 'ArrowLeft') {
        const prevIdx =
          (activeIndex - 1 + filteredPhotos.length) % filteredPhotos.length;
        setLightboxId(filteredPhotos[prevIdx].id);
      } else if (e.key === 'ArrowRight') {
        const nextIdx = (activeIndex + 1) % filteredPhotos.length;
        setLightboxId(filteredPhotos[nextIdx].id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activePhoto, activeIndex, filteredPhotos]);

  const toggleSavedPhoto = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <div>
      <section className="lookbook-banner">
        <div className="container lookbook-banner-inner">
          <div>
            <p className="section-eyebrow">THINGS I LOVE · VISUAL ARCHIVE</p>
            <h1 className="section-title" style={{ fontSize: 'clamp(28px, 3.6vw, 44px)' }}>
              LOOKBOOK / 摄影瞬间
            </h1>
            <p className="lookbook-lead">
              城市街道、旅程光影、珞珈四季、胶片直闪与私藏现场画面——像翻看一家独立买手店的画册与陈列架。点击任意照片可查看原比例大图。
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8 }}>
            <span className="issue-badge">
              {LOOKBOOK_PHOTOS.length} FRAMES · SCULPTOR CATALOG GRID
            </span>
            <Link
              to="/shop"
              className="mono"
              style={{ fontSize: 11, fontWeight: 700, textDecoration: 'underline' }}
            >
              GO TO THINGS I MAKE (SHOP ALL) →
            </Link>
          </div>
        </div>
      </section>

      <div className="shop-toolbar">
        <div className="shop-toolbar-inner">
          <div className="filter-pills" role="group" aria-label="摄影照片分类筛选">
            {LOOKBOOK_CATEGORIES.map((cat) => {
              const count =
                cat === 'ALL'
                  ? LOOKBOOK_PHOTOS.length
                  : LOOKBOOK_PHOTOS.filter((p) => p.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  className={`filter-pill ${selectedFilter === cat ? 'active' : ''}`}
                  onClick={() => setSelectedFilter(cat)}
                >
                  {cat} ({count})
                </button>
              );
            })}
            <button
              type="button"
              className={`filter-pill ${selectedFilter === 'SAVED' ? 'active' : ''}`}
              onClick={() => setSelectedFilter('SAVED')}
            >
              SAVED ({savedIds.length})
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span className="mono" style={{ fontSize: 11, color: '#585852' }}>
              {filteredPhotos.length} FRAMES
            </span>
            <div className="grid-switcher" aria-label="桌面列数切换">
              {([4, 3, 2] as const).map((cols) => (
                <button
                  key={cols}
                  type="button"
                  className={`grid-switch-btn ${desktopCols === cols ? 'active' : ''}`}
                  onClick={() => setDesktopCols(cols)}
                  title={`桌面端 ${cols} 列视图`}
                >
                  {cols}C
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {filteredPhotos.length === 0 ? (
        <div className="container" style={{ paddingBlock: 56 }}>
          <div
            style={{
              border: '1.5px solid #222',
              background: '#F5F1E7',
              padding: '28px 24px',
              maxWidth: 520,
            }}
          >
            <p className="mono" style={{ fontSize: 11, fontWeight: 700, color: '#344B32', margin: '0 0 8px' }}>
              SAVED FRAMES EMPTY
            </p>
            <h2 style={{ margin: '0 0 10px', fontSize: 20 }}>还没有收藏摄影画面</h2>
            <p style={{ margin: '0 0 16px', fontSize: 14, color: '#585852', lineHeight: 1.6 }}>
              点击照片右上角的红心即可收藏到当前浏览器的本地灵感夹中，方便随时筛选回看。
            </p>
            <button
              type="button"
              className="btn-editorial-primary"
              onClick={() => setSelectedFilter('ALL')}
            >
              VIEW ALL {LOOKBOOK_PHOTOS.length} FRAMES
            </button>
          </div>
        </div>
      ) : (
        <div className="catalog-grid-wrapper">
          <div className={`catalog-grid cols-${desktopCols}`}>
            {filteredPhotos.map((photo, index) => {
              const saved = savedSet.has(photo.id);
              const numberLabel = photo.id.replace('lb-', '#');
              return (
                <figure key={photo.id} className="product-card lookbook-card" style={{ margin: 0 }}>
                  <div className="product-media-box">
                    <button
                      type="button"
                      className={`bookmark-corner-btn ${saved ? 'saved' : ''}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleSavedPhoto(photo.id);
                      }}
                      aria-label={saved ? `取消收藏 ${photo.title}` : `收藏 ${photo.title}`}
                      title={saved ? '移出摄影收藏' : '收藏照片'}
                    >
                      <HeartIcon filled={saved} size={15} />
                    </button>

                    <button
                      type="button"
                      className="lookbook-media-btn"
                      onClick={() => setLightboxId(photo.id)}
                      aria-label={`放大查看 ${photo.title}`}
                    >
                      <img
                        src={withBase(photo.src)}
                        alt={photo.title}
                        width={photo.width}
                        height={photo.height}
                        loading={index < 12 ? 'eager' : 'lazy'}
                        decoding="async"
                      />
                    </button>
                  </div>

                  <figcaption className="lookbook-caption-row">
                    <div className="lookbook-meta-top mono">
                      <span>{numberLabel}</span>
                      <span>{photo.category}</span>
                    </div>
                    <p className="lookbook-title" title={photo.title}>
                      {photo.title}
                    </p>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      )}

      <div className="lookbook-curation-note">
        <div className="container" style={{ paddingInline: 0 }}>
          <strong className="mono" style={{ fontSize: 10.5, color: '#344B32' }}>
            CURATION NOTE / 公开前审查提示：
          </strong>{' '}
          本页已按创作者要求收录本地摄影/壁纸档案中的全部 {LOOKBOOK_PHOTOS.length} 帧图像用于本地原型体验；正式对外发布公网前，建议由创作者与主控再次复核其中包含亲友合影或演出舞台镜头的公开范围。
        </div>
      </div>

      {activePhoto && (
        <div
          className="lookbook-lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`照片大图预览：${activePhoto.title}`}
          onClick={() => setLightboxId(null)}
        >
          <div className="lookbook-lightbox-panel" onClick={(e) => e.stopPropagation()}>
            <div className="lookbook-lightbox-bar">
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 }}>
                <span className="issue-badge">
                  {String(activeIndex + 1).padStart(3, '0')} / {String(filteredPhotos.length).padStart(3, '0')}
                </span>
                <strong style={{ fontSize: 14 }}>{activePhoto.title}</strong>
                <span className="mono" style={{ fontSize: 10.5, color: '#585852' }}>
                  {activePhoto.category} · {activePhoto.width}×{activePhoto.height}
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <button
                  type="button"
                  className="filter-pill"
                  onClick={() => toggleSavedPhoto(activePhoto.id)}
                >
                  {savedSet.has(activePhoto.id) ? '♥ SAVED' : '♡ SAVE'}
                </button>
                <button
                  type="button"
                  className="filter-pill"
                  onClick={() => setLightboxId(null)}
                  aria-label="关闭大图预览"
                >
                  CLOSE ✕
                </button>
              </div>
            </div>

            <div className="lookbook-lightbox-stage">
              {filteredPhotos.length > 1 && (
                <button
                  type="button"
                  className="lookbook-nav-btn prev"
                  onClick={() => {
                    const prevIdx =
                      (activeIndex - 1 + filteredPhotos.length) % filteredPhotos.length;
                    setLightboxId(filteredPhotos[prevIdx].id);
                  }}
                  aria-label="上一张照片"
                >
                  ←
                </button>
              )}

              <img src={withBase(activePhoto.src)} alt={activePhoto.title} />

              {filteredPhotos.length > 1 && (
                <button
                  type="button"
                  className="lookbook-nav-btn next"
                  onClick={() => {
                    const nextIdx = (activeIndex + 1) % filteredPhotos.length;
                    setLightboxId(filteredPhotos[nextIdx].id);
                  }}
                  aria-label="下一张照片"
                >
                  →
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

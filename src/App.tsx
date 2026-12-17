import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { SavedProvider } from './context/SavedContext';
import { SiteHeader } from './components/layout/SiteHeader';
import { SiteFooter } from './components/layout/SiteFooter';
import { SavedDrawer } from './components/layout/SavedDrawer';
import { HomePage } from './pages/HomePage';
import { ShopAllPage } from './pages/ShopAllPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { AboutCvPage } from './pages/AboutCvPage';
import { NewInPage } from './pages/NewInPage';
import { CollectionsPage } from './pages/CollectionsPage';
import { ArchiveNoticePage } from './pages/ArchiveNoticePage';
import { BrandPreviewPage } from './pages/BrandPreviewPage';
import { LookbookPage } from './pages/LookbookPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0 });
    }
  }, [pathname, hash]);
  return null;
}

function BackToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="返回页面顶部"
      className="mono"
      style={{
        position: 'fixed',
        right: 20,
        bottom: 20,
        zIndex: 55,
        width: 40,
        height: 40,
        background: '#222222',
        color: '#BDDB68',
        border: '1.5px solid #BDDB68',
        fontSize: 16,
        fontWeight: 700,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '2px 2px 0 #222222',
      }}
    >
      ↑
    </button>
  );
}

export function App() {
  return (
    <SavedProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <ScrollToTop />
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          <SiteHeader />
          <main style={{ flex: 1 }}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/new-in" element={<NewInPage />} />
              <Route path="/shop" element={<ShopAllPage />} />
              <Route path="/collections" element={<CollectionsPage />} />
              <Route path="/projects/:slug" element={<ProjectDetailPage />} />
              <Route path="/about" element={<AboutCvPage />} />
              <Route path="/cv" element={<Navigate to="/about#cv" replace />} />
              <Route path="/lookbook" element={<LookbookPage />} />
              <Route path="/my-picks" element={<ArchiveNoticePage column="my-picks" />} />
              <Route path="/journal" element={<ArchiveNoticePage column="journal" />} />
              <Route path="/brand-preview" element={<BrandPreviewPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <SiteFooter />
          <SavedDrawer />
          <BackToTopButton />
        </div>
      </BrowserRouter>
    </SavedProvider>
  );
}

export default App;

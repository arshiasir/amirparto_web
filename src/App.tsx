import { useEffect, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { ContactView } from './components/ContactView';
import { FacilitiesFleetView } from './components/FacilitiesFleetView';
import { Footer } from './components/Footer';
import { GovernanceAboutView } from './components/GovernanceAboutView';
import { HomeView } from './components/HomeView';
import { MobileAboutView } from './components/mobile/MobileAboutView';
import { MobileAppShell } from './components/mobile/MobileAppShell';
import { MobileContactView } from './components/mobile/MobileContactView';
import { MobileFacilitiesView } from './components/mobile/MobileFacilitiesView';
import { MobileHomeView } from './components/mobile/MobileHomeView';
import { MobileTrackRecordView } from './components/mobile/MobileTrackRecordView';
import { EASE_OUT_EXPO, ScrollProgressBar } from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { SeoManager } from './components/SeoManager';
import { TrackRecordView } from './components/TrackRecordView';
import { PageId } from './data/companyData';
import { PAGE_PATHS } from './data/seoData';
import { useIsMobile } from './hooks/useIsMobile';

const VALID_PAGES: PageId[] = [
  'home',
  'track-record',
  'facilities',
  'about',
  'contact',
];

function resolvePageFromLocation(): PageId {
  // 1. Support legacy hash URLs (e.g., /#contact)
  const hash = window.location.hash.replace(/^#\/?/, '') as PageId;
  if (VALID_PAGES.includes(hash)) {
    return hash;
  }

  // 2. Support clean SEO paths (e.g., /track-record or /amirparto_web/track-record)
  const normalize = (p: string) => p.replace(/\/+$/, '') || '/';
  const cleanPath = normalize(window.location.pathname);
  const matchedEntry = (Object.entries(PAGE_PATHS) as [PageId, string][]).find(
    ([, path]) => normalize(path) === cleanPath
  );
  return matchedEntry ? matchedEntry[0] : 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(resolvePageFromLocation);
  const isMobile = useIsMobile();
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem('aps_theme') === 'dark';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem('aps_theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors in restricted iframes
    }
  }, [isDark]);

  useEffect(() => {
    const syncRoute = () => {
      setCurrentPage(resolvePageFromLocation());
    };
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  const handleNavigate = (page: PageId) => {
    setCurrentPage(page);
    try {
      const targetPath = PAGE_PATHS[page];
      if (window.location.pathname !== targetPath || window.location.hash) {
        window.history.pushState({ page }, '', targetPath);
      }
    } catch {
      try {
        window.location.hash = page === 'home' ? '' : `#${page}`;
      } catch {
        // Ignore history restrictions in sandboxed environments
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleTheme = () => setIsDark((prev) => !prev);

  return (
    <MotionConfig reducedMotion="user">
      <SeoManager currentPage={currentPage} />
      <ScrollProgressBar />

      {isMobile ? (
        /* DEDICATED NATIVE-STYLE MOBILE EXPERIENCE (< 768px) */
        <MobileAppShell
          currentPage={currentPage}
          onNavigate={handleNavigate}
          isDark={isDark}
          onToggleTheme={toggleTheme}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={`mobile-${currentPage}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
            >
              {currentPage === 'home' && (
                <MobileHomeView onNavigate={handleNavigate} />
              )}
              {currentPage === 'track-record' && (
                <MobileTrackRecordView onNavigate={handleNavigate} />
              )}
              {currentPage === 'facilities' && (
                <MobileFacilitiesView onNavigate={handleNavigate} />
              )}
              {currentPage === 'about' && (
                <MobileAboutView onNavigate={handleNavigate} />
              )}
              {currentPage === 'contact' && (
                <MobileContactView onNavigate={handleNavigate} />
              )}
            </motion.div>
          </AnimatePresence>
        </MobileAppShell>
      ) : (
        /* PRESERVED FULL DESKTOP EXPERIENCE (>= 768px) */
        <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0A2540] transition-colors duration-200 dark:bg-[#0B0F19] dark:text-slate-100">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:right-3 focus:z-[100] focus:rounded-lg focus:bg-[#F59E0B] focus:px-4 focus:py-2 focus:text-xs focus:font-extrabold focus:text-[#070B14] focus:shadow-lg"
          >
            پرش به محتوای اصلی
          </a>

          <Navbar
            currentPage={currentPage}
            onNavigate={handleNavigate}
            isDark={isDark}
            onToggleTheme={toggleTheme}
          />

          <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
            <AnimatePresence mode="wait">
              <motion.div
                key={`desktop-${currentPage}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
              >
                {currentPage === 'home' && (
                  <HomeView
                    onNavigate={handleNavigate}
                    isDark={isDark}
                    onToggleTheme={toggleTheme}
                  />
                )}

                {currentPage === 'track-record' && (
                  <TrackRecordView onNavigate={handleNavigate} />
                )}

                {currentPage === 'facilities' && (
                  <FacilitiesFleetView onNavigate={handleNavigate} />
                )}

                {currentPage === 'about' && (
                  <GovernanceAboutView onNavigate={handleNavigate} />
                )}

                {currentPage === 'contact' && (
                  <ContactView onNavigate={handleNavigate} />
                )}
              </motion.div>
            </AnimatePresence>
          </main>

          <Footer
            onNavigate={handleNavigate}
            isDark={isDark}
            onToggleTheme={toggleTheme}
          />
        </div>
      )}
    </MotionConfig>
  );
}

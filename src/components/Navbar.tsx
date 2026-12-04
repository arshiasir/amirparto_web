import React, { useEffect, useState } from 'react';
import { Menu, PhoneCall, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { COMPANY_LEGAL, PageId } from '../data/companyData';
import { PAGE_PATHS } from '../data/seoData';
import { BrandLogo } from './BrandLogo';
import { EASE_OUT_EXPO } from './MotionPrimitives';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

const NAV_LINKS: { id: PageId; label: string; mobileHint: string }[] = [
  { id: 'home', label: 'خانه', mobileHint: 'معرفی و زنجیره تأمین اهواز' },
  { id: 'track-record', label: 'سوابق اجرایی', mobileHint: '۲۱ قرارداد و دکل‌های نفتی' },
  { id: 'facilities', label: 'امکانات و ناوگان', mobileHint: 'پلاک ۸۰، ۸۱ و خودروهای یخچالی' },
  { id: 'about', label: 'درباره و ثبت', mobileHint: 'هیئت‌مدیره و شماره ثبت ۵۷۳۵۶' },
];

export function Navbar({
  currentPage,
  onNavigate,
  isDark,
  onToggleTheme,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent, page: PageId) => {
    e.preventDefault();
    onNavigate(page);
    setMobileOpen(false);
  };

  const overDarkHero = !scrolled && !mobileOpen;

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        overDarkHero
          ? 'border-b border-white/10 bg-[#070B14]/88 text-white backdrop-blur-xl'
          : 'border-b border-slate-200/80 bg-white/95 text-[#0A2540] backdrop-blur-xl dark:border-white/10 dark:bg-[#070B14]/95 dark:text-slate-50'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:gap-8 sm:px-6 sm:py-3.5">
        {/* Zone 1: Official brand logo + wordmark as crawlable anchor */}
        <motion.a
          href={PAGE_PATHS.home}
          whileTap={{ scale: 0.97 }}
          onClick={(e) => handleLinkClick(e, 'home')}
          aria-current={currentPage === 'home' ? 'page' : undefined}
          className={`inline-flex items-center gap-2.5 text-base font-black tracking-tight transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F59E0B] whitespace-nowrap shrink-0 sm:text-lg ${
            overDarkHero
              ? 'text-white hover:text-[#F59E0B]'
              : 'text-[#0A2540] hover:text-[#0A2540]/75 dark:text-white dark:hover:text-[#F59E0B]'
          }`}
        >
          <BrandLogo size="sm" />
          <span>{COMPANY_LEGAL.shortName}</span>
        </motion.a>

        {/* Zone 2: 4 clean single-line crawlable anchor links with spring layoutId underline */}
        <nav aria-label="منوی اصلی" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => {
            const active = currentPage === link.id;
            return (
              <a
                key={link.id}
                href={PAGE_PATHS[link.id]}
                onClick={(e) => handleLinkClick(e, link.id)}
                aria-current={active ? 'page' : undefined}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F59E0B] ${
                  overDarkHero
                    ? active
                      ? 'text-white'
                      : 'text-slate-300 hover:text-white'
                    : active
                    ? 'text-[#0A2540] dark:text-white'
                    : 'text-slate-600 hover:text-[#0A2540] dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {link.label}
                {active && (
                  <motion.span
                    layoutId="navbar-active-indicator"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-1 h-0.5 bg-[#F59E0B]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action on desktop, menu button on mobile */}
        <div className="flex items-center shrink-0">
          <motion.a
            href={PAGE_PATHS.contact}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.96 }}
            onClick={(e) => handleLinkClick(e, 'contact')}
            className="hidden rounded-lg bg-[#F59E0B] px-4 py-2 text-xs font-bold text-[#070B14] transition-colors duration-150 hover:bg-amber-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B] md:inline-flex md:items-center whitespace-nowrap shrink-0"
          >
            ارتباط با تیم ما
          </motion.a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'بستن منو' : 'باز کردن منو'}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-xl transition-colors md:hidden ${
              overDarkHero
                ? 'text-white hover:bg-white/10'
                : 'text-[#0A2540] hover:bg-slate-200/70 dark:text-slate-100 dark:hover:bg-white/10'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Rich Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
            className="border-t border-slate-200 bg-white px-4 py-4 text-[#0A2540] shadow-xl dark:border-slate-800 dark:bg-[#0B101D] dark:text-slate-100 md:hidden"
          >
            <nav className="flex flex-col gap-1.5" aria-label="منوی موبایل">
              {NAV_LINKS.map((link) => {
                const active = currentPage === link.id;
                return (
                  <a
                    key={link.id}
                    href={PAGE_PATHS[link.id]}
                    onClick={(e) => handleLinkClick(e, link.id)}
                    aria-current={active ? 'page' : undefined}
                    className={`flex min-h-13 items-center justify-between rounded-xl px-3.5 py-2.5 transition-colors ${
                      active
                        ? 'bg-slate-100 text-[#0A2540] dark:bg-white/10 dark:text-[#F59E0B]'
                        : 'text-slate-800 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-white/5'
                    }`}
                  >
                    <span className="flex flex-col">
                      <span className="text-[15px] font-bold leading-snug">{link.label}</span>
                      <span className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        {link.mobileHint}
                      </span>
                    </span>
                    {active && (
                      <span className="text-xs font-semibold text-[#059669] dark:text-[#F59E0B]">
                        فعال
                      </span>
                    )}
                  </a>
                );
              })}

              <div className="mt-3 flex flex-col gap-2.5 border-t border-slate-200 pt-3.5 dark:border-slate-800">
                <a
                  href={`tel:${COMPANY_LEGAL.directPhone}`}
                  className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#F59E0B] px-4 py-3 text-[15px] font-extrabold text-[#070B14]"
                >
                  <PhoneCall className="h-4 w-4" />
                  <span>تماس مستقیم:</span>
                  <span dir="ltr" className="font-mono tabular-nums">
                    {COMPANY_LEGAL.directPhone}
                  </span>
                </a>

                <a
                  href={PAGE_PATHS.contact}
                  onClick={(e) => handleLinkClick(e, 'contact')}
                  className="flex min-h-11 w-full items-center justify-center rounded-xl bg-[#0A2540] px-4 py-2.5 text-sm font-bold text-white dark:bg-white/10 dark:text-white"
                >
                  صفحه تماس و آدرس نجم‌السادات اهواز
                </a>

                <button
                  type="button"
                  onClick={() => {
                    onToggleTheme();
                    setMobileOpen(false);
                  }}
                  className="flex min-h-11 w-full items-center justify-center rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-300"
                >
                  {isDark ? 'تغییر به حالت روز (روشن)' : 'تغییر به حالت شیفت شب (تیره)'}
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

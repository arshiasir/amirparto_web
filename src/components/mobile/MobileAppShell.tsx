import React from 'react';
import {
  Briefcase,
  Home,
  Moon,
  PhoneCall,
  ShieldCheck,
  Sun,
  Truck,
} from 'lucide-react';
import { motion } from 'motion/react';
import { COMPANY_LEGAL, PageId } from '../../data/companyData';
import { PAGE_PATHS } from '../../data/seoData';
import { BrandLogo } from '../BrandLogo';

interface MobileAppShellProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  children: React.ReactNode;
}

const MOBILE_TABS: {
  id: PageId;
  label: string;
  Icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'home', label: 'خانه', Icon: Home },
  { id: 'track-record', label: 'سوابق', Icon: Briefcase },
  { id: 'facilities', label: 'امکانات', Icon: Truck },
  { id: 'about', label: 'ثبتی', Icon: ShieldCheck },
  { id: 'contact', label: 'تماس', Icon: PhoneCall },
];

export function MobileAppShell({
  currentPage,
  onNavigate,
  isDark,
  onToggleTheme,
  children,
}: MobileAppShellProps) {
  const handleTabClick = (e: React.MouseEvent, page: PageId) => {
    e.preventDefault();
    onNavigate(page);
  };

  return (
    <div className="flex min-h-[100svh] flex-col bg-[#F8FAFC] text-[#0A2540] transition-colors duration-200 dark:bg-[#090D16] dark:text-slate-100">
      {/* Ultra-Compact 40px Mobile Top App Bar (Focused Header) */}
      <header className="sticky top-0 z-40 flex h-[40px] items-center justify-between border-b border-white/10 bg-[#070B14]/92 px-3 text-white backdrop-blur-xl">
        <a
          href={PAGE_PATHS.home}
          onClick={(e) => handleTabClick(e, 'home')}
          className="inline-flex items-center gap-2 text-[13px] font-black tracking-tight text-white whitespace-nowrap shrink-0"
        >
          <BrandLogo size="xs" />
          <span>{COMPANY_LEGAL.shortName}</span>
        </a>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'تغییر به حالت روز' : 'تغییر به حالت شیفت شب'}
            className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-slate-300 transition-colors active:bg-white/10"
          >
            {isDark ? (
              <Sun className="h-3.5 w-3.5 text-[#F59E0B]" />
            ) : (
              <Moon className="h-3.5 w-3.5 text-amber-300" />
            )}
          </button>

          <a
            href={`tel:${COMPANY_LEGAL.directPhone}`}
            aria-label={`تماس مستقیم با ${COMPANY_LEGAL.directPhone}`}
            className="inline-flex h-7 items-center gap-1 rounded-lg bg-[#F59E0B] px-2.5 text-[11px] font-extrabold text-[#070B14] active:scale-95 transition-transform whitespace-nowrap shrink-0"
          >
            <PhoneCall className="h-3 w-3" />
            <span dir="ltr" className="font-mono tabular-nums">
              {COMPANY_LEGAL.directPhone}
            </span>
          </a>
        </div>
      </header>

      {/* Main Mobile Content Area */}
      <main id="main-content" tabIndex={-1} className="flex-1 pb-[66px] outline-none">
        {children}
      </main>

      {/* Sleek 50px Fixed Bottom Thumb-Zone Navigation Bar (40 + 50 = 90px total chrome) */}
      <nav
        aria-label="ناوبری اصلی موبایل"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200/85 bg-white/95 pb-safe backdrop-blur-xl dark:border-white/10 dark:bg-[#070B14]/95"
      >
        <div className="mx-auto grid h-[50px] max-w-lg grid-cols-5 items-stretch">
          {MOBILE_TABS.map(({ id, label, Icon }) => {
            const active = currentPage === id;
            return (
              <a
                key={id}
                href={PAGE_PATHS[id]}
                onClick={(e) => handleTabClick(e, id)}
                aria-current={active ? 'page' : undefined}
                className={`relative flex flex-col items-center justify-center gap-0.5 transition-colors ${
                  active
                    ? 'text-[#0A2540] dark:text-[#F59E0B]'
                    : 'text-slate-500 active:text-[#0A2540] dark:text-slate-400 dark:active:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="mobile-bottom-tab-bar"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    aria-hidden="true"
                    className="absolute top-0 inset-x-3.5 h-[2px] rounded-b-full bg-[#F59E0B]"
                  />
                )}
                <Icon
                  className={`h-[17px] w-[17px] transition-transform ${
                    active ? 'scale-105 stroke-[2.3]' : 'stroke-[1.8]'
                  }`}
                />
                <span
                  className={`text-[10px] leading-none whitespace-nowrap ${
                    active ? 'font-extrabold' : 'font-medium'
                  }`}
                >
                  {label}
                </span>
              </a>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

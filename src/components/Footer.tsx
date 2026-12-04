import React from 'react';
import { Moon, PhoneCall, Sun } from 'lucide-react';
import { COMPANY_LEGAL, PageId } from '../data/companyData';
import { PAGE_PATHS } from '../data/seoData';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

const FOOTER_LINKS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'صفحه اصلی و زنجیره تأمین اهواز' },
  { id: 'track-record', label: 'سوابق اجرایی و قراردادهای خوزستان' },
  { id: 'facilities', label: 'امکانات، کارگاه سورتینگ پلاک ۸۰ و ناوگان یخچالی' },
  { id: 'about', label: 'مشخصات ثبتی (۵۷۳۵۶) و اعضای هیئت‌مدیره' },
  { id: 'contact', label: 'تماس مستقیم و آدرس خیابان نجم‌السادات' },
];

export function Footer({ onNavigate, isDark, onToggleTheme }: FooterProps) {
  const handleLink = (e: React.MouseEvent, page: PageId) => {
    e.preventDefault();
    onNavigate(page);
  };

  return (
    <footer className="border-t border-white/10 bg-[#070B14] text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <BrandLogo size="lg" />
              <p className="text-lg font-black leading-snug text-white">
                {COMPANY_LEGAL.fullName}
              </p>
            </div>
            <p className="mt-3 max-w-md text-[15px] leading-8 text-slate-300 sm:text-sm sm:leading-7 sm:text-slate-400">
              {COMPANY_LEGAL.slogan}. تأمین مستقیم مواد غذایی، سورتینگ بهداشتی پلاک ۸۰،
              لجستیک سرد با ناوگان یخچالی ملکی و تأمین نیروی انسانی برای سفارش‌های خرد
              روزانه و قراردادهای کلان استان خوزستان.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-slate-400 tabular-nums">
              <span>شماره ثبت اهواز: {COMPANY_LEGAL.registrationNumber}</span>
              <span aria-hidden="true">/</span>
              <span>شناسه ملی: {COMPANY_LEGAL.nationalId}</span>
              <span aria-hidden="true">/</span>
              <span>تأسیس: {COMPANY_LEGAL.establishedDate}</span>
            </div>
          </div>

          <nav aria-label="لینک‌های فوتر" className="md:col-span-3">
            <p className="text-xs font-bold text-white">بخش‌های وب‌سایت</p>
            <ul className="mt-4 space-y-3 text-sm text-slate-300 sm:space-y-2.5 sm:text-slate-400">
              {FOOTER_LINKS.map((item) => (
                <li key={item.id}>
                  <a
                    href={PAGE_PATHS[item.id]}
                    onClick={(e) => handleLink(e, item.id)}
                    className="inline-block py-0.5 transition-colors hover:text-[#F59E0B]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <p className="text-xs font-bold text-white">استقرار فیزیکی و تماس اهواز</p>
            <address className="mt-4 space-y-3 text-[15px] leading-7 not-italic text-slate-300 sm:text-sm sm:text-slate-400">
              <p>
                <span className="font-semibold text-slate-100">دفتر مرکزی و انبار: </span>
                {COMPANY_LEGAL.hqAddress}
              </p>
              <p>
                <span className="font-semibold text-slate-100">کارگاه سورتینگ: </span>
                {COMPANY_LEGAL.workshopAddress}
              </p>
              <p className="flex flex-wrap items-center gap-2 pt-1">
                <span className="font-semibold text-slate-100">تماس مستقیم:</span>
                <a
                  href={`tel:${COMPANY_LEGAL.directPhone}`}
                  dir="ltr"
                  className="inline-flex items-center gap-1.5 font-mono text-base font-bold text-[#F59E0B] hover:underline tabular-nums sm:text-sm"
                >
                  <PhoneCall className="h-3.5 w-3.5" />
                  <span>{COMPANY_LEGAL.directPhone}</span>
                </a>
              </p>
            </address>
            <div className="mt-6">
              <button
                type="button"
                onClick={onToggleTheme}
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:bg-white/10 sm:w-auto sm:justify-start"
              >
                {isDark ? (
                  <Sun className="h-4 w-4 text-[#F59E0B]" />
                ) : (
                  <Moon className="h-4 w-4 text-amber-300" />
                )}
                <span>
                  {isDark ? 'تغییر به حالت روز (روشن)' : 'حالت شیفت شب دکل‌ها (تیره)'}
                </span>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2.5 border-t border-white/10 pt-6 text-xs leading-6 text-slate-400 sm:mt-12 sm:flex-row sm:items-center sm:justify-between sm:text-slate-500">
          <p>تمامی حقوق متعلق به {COMPANY_LEGAL.fullName} است.</p>
          <p className="tabular-nums">
            اهواز، نجم‌السادات، پلاک‌های ۸۰ و ۸۱ · کد اقتصادی {COMPANY_LEGAL.economicCode}
          </p>
        </div>
      </div>
    </footer>
  );
}

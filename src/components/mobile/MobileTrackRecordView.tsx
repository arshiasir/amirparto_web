import React, { useState } from 'react';
import { PhoneCall } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  COMPANY_LEGAL,
  MOBILE_MEDIA_ASSETS,
  PageId,
  PROJECT_RECORDS,
  ProjectRecord,
} from '../../data/companyData';
import { AnimatedCounter, EASE_OUT_EXPO } from '../MotionPrimitives';
import { PageBreadcrumb } from '../PageBreadcrumb';
import { SafeImage } from '../SafeImage';

interface MobileTrackRecordViewProps {
  onNavigate: (page: PageId) => void;
}

type CategoryFilter = 'all' | ProjectRecord['category'];

const MOBILE_FILTERS: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'همه (۲۱ مورد)' },
  { id: 'retail', label: 'فروشگاه‌ها' },
  { id: 'oil', label: 'دکل‌ها و نفت' },
  { id: 'tenders', label: 'مناقصات ستاد' },
  { id: 'defense', label: 'پشتیبانی و سازمانی' },
];

const KHUZESTAN_ROUTES = [
  {
    name: 'هاب اهواز (پلاک ۸۰ و ۸۱)',
    detail: 'هایپراستار (ماف پارس)، سپیدار، کریت کمپ و ارسال سریع شهری با وانت یخچالی',
    tone: 'text-[#F59E0B]',
  },
  {
    name: 'دکل‌های حفاری ۲۰۱ تا ۲۰۸',
    detail: 'پشتیبانی زنجیره سرد شرکت اکتشافات نفت و شرکت نفت کیش در محورهای بیابانی',
    tone: 'text-[#F59E0B]',
  },
  {
    name: 'محور دزفول',
    detail: 'فمیلی مارکت دزفول و قرارداد دولتی زندان دزفول با کامیونت ۵ تن ایسوزو یخچالی',
    tone: 'text-emerald-400',
  },
  {
    name: 'محور شیبان',
    detail: 'تأمین مستمر اقلام غذایی و تره‌بار زندان مرکزی شیبان اهواز',
    tone: 'text-emerald-400',
  },
  {
    name: 'رامهرمز و بندر ماهشهر',
    detail: 'تأمین و حمل سرد اقلام مصرفی و غذایی زندان رامهرمز و زندان ماهشهر',
    tone: 'text-emerald-400',
  },
];

export function MobileTrackRecordView({ onNavigate }: MobileTrackRecordViewProps) {
  const [filter, setFilter] = useState<CategoryFilter>('all');

  const visibleProjects =
    filter === 'all'
      ? PROJECT_RECORDS
      : PROJECT_RECORDS.filter((p) => p.category === filter);

  return (
    <div className="space-y-8 pb-4">
      {/* 3:4 Portrait Mobile Header */}
      <section className="relative overflow-hidden bg-[#070B14] px-4 pb-6 pt-5 text-white">
        <div className="absolute inset-0">
          <SafeImage
            src={MOBILE_MEDIA_ASSETS.oilRigCold}
            alt="تأمین سرد دکل‌های حفاری نفت و فروشگاه‌های زنجیره‌ای خوزستان"
            loading="eager"
            fetchPriority="high"
            width={768}
            height={1024}
            className="h-full w-full object-cover opacity-45"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-[#070B14]/82 to-[#070B14]/45"
          />
        </div>

        <div className="relative z-10">
          <PageBreadcrumb currentPage="track-record" onNavigate={onNavigate} />
          <p className="text-xs font-semibold text-[#F59E0B]">
            کارنامه واقعی و قابل استعلام در خوزستان
          </p>
          <h1 className="mt-1.5 text-[26px] font-black leading-[1.35] text-white">
            سوابق اجرایی و قراردادهای مستند
          </h1>
          <p className="mt-3 text-[15px] leading-[1.85] text-slate-200">
            هر نامی که اینجا می‌بینید حاصل تحویل روزانه، فاکتور رسمی سامانه مودیان و حضور
            میدانی در فروشگاه‌ها، دکل‌های حفاری و مناقصات واقعی استان خوزستان است.
          </p>

          <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/15 pt-5">
            <div>
              <p className="text-xl font-black text-[#F59E0B]">
                <AnimatedCounter target={99} suffix="٪" />
              </p>
              <p className="mt-0.5 text-xs text-slate-300">نرخ برد مناقصات ستاد</p>
            </div>
            <div>
              <p className="text-xl font-black text-white tabular-nums">۷ شعبه و زنجیره</p>
              <p className="mt-0.5 text-xs text-slate-300">ماف پارس، اتکا، فمیلی</p>
            </div>
            <div>
              <p className="text-xl font-black text-white tabular-nums">۴ دکل + ۲ کمپ</p>
              <p className="mt-0.5 text-xs text-slate-300">دکل ۲۰۱ تا ۲۰۸ و کریت کمپ</p>
            </div>
            <div>
              <p className="text-xl font-black text-white tabular-nums">۵ زندان استان</p>
              <p className="mt-0.5 text-xs text-slate-300">شیبان، سپیدار، دزفول، رامهرمز، ماهشهر</p>
            </div>
          </div>
        </div>
      </section>

      {/* Scrollable Category Filter Strip */}
      <section className="space-y-4">
        <div
          className="no-scrollbar flex gap-2 overflow-x-auto px-4"
          role="tablist"
          aria-label="فیلتر سوابق اجرایی"
        >
          {MOBILE_FILTERS.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.id)}
                className={`relative min-h-10 shrink-0 rounded-xl px-4 py-2 text-xs font-bold transition-colors ${
                  active
                    ? 'bg-[#0A2540] text-white dark:bg-[#F59E0B] dark:text-[#070B14]'
                    : 'bg-slate-200/80 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Full-Detail Stacked Mobile Project Cards */}
        <div className="space-y-3 px-4">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                className="rounded-2xl border border-slate-200/90 bg-white p-4 dark:border-slate-800 dark:bg-[#111827]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 tabular-nums dark:text-slate-400">
                  <span>
                    <span className="font-mono font-bold text-[#F59E0B]">
                      {String(index + 1).padStart(2, '0')}
                    </span>{' '}
                    / {project.categoryLabel} · {project.location}
                  </span>
                  <span className="font-bold text-[#059669] dark:text-emerald-400">
                    {project.cadence}
                  </span>
                </div>

                <h2 className="mt-2 text-base font-extrabold leading-snug text-[#0A2540] dark:text-white">
                  {project.client}
                </h2>
                <p className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                  {project.branchOrSite}
                </p>
                <p className="mt-2.5 border-t border-slate-100 pt-2.5 text-[15px] leading-[1.85] text-slate-700 dark:border-slate-800 dark:text-slate-200">
                  {project.scope}
                </p>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* Khuzestan Corridors Summary */}
      <section className="px-4">
        <div className="rounded-3xl bg-[#070B14] p-5 text-white">
          <p className="text-xs font-semibold text-[#F59E0B]">
            مسیرهای فعال ترابری سرد از هاب اهواز
          </p>
          <h2 className="mt-1.5 text-xl font-black leading-snug text-white">
            پوشش کامل شهرها و دکل‌های عملیاتی خوزستان
          </h2>
          <div className="mt-4 space-y-2.5">
            {KHUZESTAN_ROUTES.map((route) => (
              <div
                key={route.name}
                className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5"
              >
                <p className={`text-sm font-extrabold ${route.tone}`}>{route.name}</p>
                <p className="mt-1 text-[14px] leading-7 text-slate-200">{route.detail}</p>
              </div>
            ))}
          </div>
          <a
            href={`tel:${COMPANY_LEGAL.directPhone}`}
            className="mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#F59E0B] px-5 py-3 text-sm font-black text-[#070B14]"
          >
            <PhoneCall className="h-4 w-4" />
            <span>تماس برای هماهنگی پروژه: {COMPANY_LEGAL.directPhone}</span>
          </a>
        </div>
      </section>
    </div>
  );
}

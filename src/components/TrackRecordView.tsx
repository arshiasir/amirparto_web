import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  MEDIA_ASSETS,
  PageId,
  PROJECT_RECORDS,
  ProjectRecord,
} from '../data/companyData';
import { PAGE_PATHS } from '../data/seoData';
import {
  AnimatedCounter,
  EASE_OUT_EXPO,
  ParallaxHeroMedia,
  Reveal,
  SpotlightCard,
} from './MotionPrimitives';
import { PageBreadcrumb } from './PageBreadcrumb';
import { SafeImage } from './SafeImage';

interface TrackRecordViewProps {
  onNavigate: (page: PageId) => void;
}

type CategoryFilter = 'all' | ProjectRecord['category'];

const FILTERS: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'همه سوابق (۲۱ مورد)' },
  { id: 'retail', label: 'هایپرمارکت و زنجیره‌ای' },
  { id: 'oil', label: 'دکل‌ها و نفت و گاز' },
  { id: 'tenders', label: 'مناقصات ستاد و زندان‌ها' },
  { id: 'defense', label: 'مراکز پشتیبانی و سازمانی' },
];

const KHUZESTAN_CORRIDORS = [
  {
    name: 'هاب مرکزی اهواز (پلاک ۸۰ و ۸۱)',
    detail: 'هایپراستار (ماف پارس)، سپیدار، کریت کمپ و ارسال سریع شهری با وانت یخچالی',
    accent: 'text-[#F59E0B]',
  },
  {
    name: 'محور دکل‌های حفاری و نفت جنوب',
    detail: 'دکل‌های ۲۰۱، ۲۰۶، ۲۰۷ و ۲۰۸ شرکت اکتشافات نفت و پشتیبانی شرکت نفت کیش',
    accent: 'text-[#F59E0B]',
  },
  {
    name: 'محور دزفول',
    detail: 'تأمین شعب فمیلی مارکت دزفول و قرارداد دولتی زندان دزفول با کامیونت ایسوزو یخچالی',
    accent: 'text-emerald-400',
  },
  {
    name: 'محور شیبان',
    detail: 'تأمین مستمر اقلام غذایی و تره‌بار زندان مرکزی شیبان اهواز (سامانه ستاد)',
    accent: 'text-emerald-400',
  },
  {
    name: 'محور رامهرمز',
    detail: 'تأمین و ارسال منظم سبد غذایی و فاکتور رسمی سامانه مودیان برای زندان رامهرمز',
    accent: 'text-emerald-400',
  },
  {
    name: 'محور بندر ماهشهر',
    detail: 'ارسال بین‌شهری سرد اقلام مصرفی و غذایی برای زندان ماهشهر طبق زمان‌بندی',
    accent: 'text-emerald-400',
  },
];

export function TrackRecordView({ onNavigate }: TrackRecordViewProps) {
  const [filter, setFilter] = useState<CategoryFilter>('all');

  const visibleProjects =
    filter === 'all'
      ? PROJECT_RECORDS
      : PROJECT_RECORDS.filter((p) => p.category === filter);

  const go = (e: React.MouseEvent, page: PageId) => {
    e.preventDefault();
    onNavigate(page);
  };

  return (
    <div>
      {/* Cinematic Parallax Header */}
      <section className="relative overflow-hidden bg-[#070B14] py-14 text-white sm:py-24">
        <ParallaxHeroMedia>
          <SafeImage
            src={MEDIA_ASSETS.desertRigSupply}
            alt="مسیر تأمین دکل‌های حفاری نفت و فروشگاه‌های زنجیره‌ای خوزستان توسط امیر پرتو سازگار"
            loading="eager"
            fetchPriority="high"
            width={1280}
            height={720}
            className="h-full w-full object-cover opacity-40"
          />
        </ParallaxHeroMedia>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-l from-[#070B14]/95 via-[#070B14]/80 to-[#070B14]/50"
        />
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
          <PageBreadcrumb currentPage="track-record" onNavigate={onNavigate} />

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
            className="text-xs font-semibold text-[#F59E0B]"
          >
            کارنامه واقعی و قابل استعلام در خوزستان
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06, ease: EASE_OUT_EXPO }}
            className="mt-2.5 max-w-3xl font-black leading-snug tracking-tight text-white"
            style={{ fontSize: 'clamp(1.7rem, 4.4vw, 3rem)' }}
          >
            سوابق اجرایی و قراردادهای مستند
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12, ease: EASE_OUT_EXPO }}
            className="mt-3.5 max-w-2xl text-[15px] leading-8 text-slate-200 sm:text-base sm:text-slate-300"
          >
            هر نامی که در این فهرست می‌بینید حاصل تحویل روزانه، فاکتور رسمی سامانه مودیان
            و حضور میدانی در فروشگاه‌ها، دکل‌های حفاری و مناقصات واقعی استان خوزستان است.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18, ease: EASE_OUT_EXPO }}
            className="mt-8 grid grid-cols-2 gap-5 border-t border-white/15 pt-6 sm:mt-10 sm:gap-6 sm:pt-7 lg:grid-cols-4"
          >
            <div>
              <p className="text-xl font-black text-[#F59E0B] sm:text-2xl">
                <AnimatedCounter target={99} suffix="٪" />
              </p>
              <p className="mt-1 text-xs leading-5 text-slate-300">
                نرخ برد مناقصات سامانه ستاد
              </p>
            </div>
            <div>
              <p className="text-xl font-black text-white tabular-nums sm:text-2xl">
                ۷ شعبه و زنجیره
              </p>
              <p className="mt-1 text-xs leading-5 text-slate-300">
                ماف پارس (هایپراستار)، اتکا، فمیلی مارکت
              </p>
            </div>
            <div>
              <p className="text-xl font-black text-white tabular-nums sm:text-2xl">
                ۴ دکل + ۲ کمپ
              </p>
              <p className="mt-1 text-xs leading-5 text-slate-300">
                دکل‌های ۲۰۱ تا ۲۰۸، نفت کیش و کریت کمپ
              </p>
            </div>
            <div>
              <p className="text-xl font-black text-white tabular-nums sm:text-2xl">
                ۵ زندان استان
              </p>
              <p className="mt-1 text-xs leading-5 text-slate-300">
                شیبان، سپیدار، دزفول، رامهرمز، ماهشهر
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20">
        {/* Responsive Spring Filter Bar — clean balanced 2-col grid on mobile, flex on desktop */}
        <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center sm:justify-between">
          <div
            className="grid w-full grid-cols-2 gap-1.5 rounded-2xl bg-slate-200/70 p-1.5 dark:bg-slate-900 sm:flex sm:w-auto sm:flex-wrap"
            role="tablist"
            aria-label="فیلتر سوابق اجرایی"
          >
            {FILTERS.map((tab, idx) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`relative min-h-10 rounded-xl px-3 py-2 text-xs font-bold transition-colors sm:px-4 sm:whitespace-nowrap sm:shrink-0 ${
                    idx === 0 ? 'col-span-2 sm:col-span-1' : ''
                  } ${
                    active
                      ? 'text-white dark:text-[#070B14]'
                      : 'text-slate-700 hover:text-[#0A2540] dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="track-filter-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-xl bg-[#0A2540] dark:bg-[#F59E0B]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <motion.a
            href={PAGE_PATHS.contact}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.96 }}
            onClick={(e) => go(e, 'contact')}
            className="inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-[#F59E0B] px-5 py-2.5 text-xs font-extrabold text-[#070B14] transition-colors hover:bg-amber-400 sm:min-h-10 sm:w-auto whitespace-nowrap shrink-0"
          >
            ارتباط با تیم ما
          </motion.a>
        </div>

        {/* Clean Animated Editorial Index */}
        <div className="mt-8 divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-800 dark:border-slate-800">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{
                  duration: 0.28,
                  delay: Math.min(index * 0.025, 0.2),
                  ease: EASE_OUT_EXPO,
                }}
                className="grid grid-cols-1 gap-3 py-5 transition-colors hover:bg-white/70 dark:hover:bg-white/[0.02] sm:py-6 md:grid-cols-12 md:items-center"
              >
                <div className="md:col-span-5">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 tabular-nums dark:text-slate-400">
                    <span className="font-mono font-semibold text-[#F59E0B]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span aria-hidden="true">/</span>
                    <span>{project.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.location}</span>
                  </div>
                  <h2 className="mt-1.5 text-base font-extrabold leading-snug text-[#0A2540] dark:text-slate-50 sm:text-lg">
                    {project.client}
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {project.branchOrSite}
                  </p>
                </div>

                <div className="md:col-span-5">
                  <p className="text-[15px] leading-7 text-slate-700 dark:text-slate-200 sm:text-sm sm:leading-relaxed sm:dark:text-slate-300">
                    {project.scope}
                  </p>
                </div>

                <div className="md:col-span-2 md:text-left">
                  <span className="text-xs font-bold text-[#059669] dark:text-emerald-400">
                    {project.cadence}
                  </span>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        {/* Khuzestan Corridors Visual Schematic — Mobile List + Desktop Animated SVG */}
        <Reveal className="mt-14 sm:mt-16">
          <SpotlightCard className="rounded-2xl bg-[#070B14] p-5 text-white sm:rounded-3xl sm:p-10">
            <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold text-[#F59E0B]">
                  پوشش واقعی از هاب خیابان نجم‌السادات اهواز
                </p>
                <h2 className="mt-2 text-2xl font-black leading-snug text-white">
                  مسیرهای فعال ترابری سرد در استان خوزستان
                </h2>
                <p className="mt-3 text-[15px] leading-8 text-slate-200 sm:text-sm sm:leading-7 sm:text-slate-300">
                  تمام بارها مستقیم از پلاک ۸۰ و ۸۱ اهواز اعزام می‌شوند؛ وانت پراید یخچالی
                  درون اهواز و سفارش‌های فوری را پوشش می‌دهد و کامیونت ۵ تن ایسوزو یخچالی
                  محورهای دزفول، شیبان، رامهرمز، ماهشهر و جاده‌های بیابانی دکل‌ها را می‌پیماید.
                </p>

                <div className="mt-5 flex flex-wrap gap-4 border-t border-white/10 pt-4 text-xs">
                  <a
                    href={PAGE_PATHS.facilities}
                    onClick={(e) => go(e, 'facilities')}
                    className="inline-flex items-center gap-1.5 font-bold text-[#F59E0B] hover:underline"
                  >
                    <span>مشاهده مشخصات ناوگان یخچالی</span>
                    <ArrowLeft className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7">
                {/* Mobile Legible Corridors List (< 768px) */}
                <div className="grid grid-cols-1 gap-3 md:hidden">
                  {KHUZESTAN_CORRIDORS.map((corridor) => (
                    <div
                      key={corridor.name}
                      className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5"
                    >
                      <p className={`text-sm font-extrabold ${corridor.accent}`}>
                        {corridor.name}
                      </p>
                      <p className="mt-1 text-[13px] leading-6 text-slate-300">
                        {corridor.detail}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Desktop Animated SVG Schematic (>= 768px) */}
                <div className="hidden rounded-2xl border border-white/10 bg-white/[0.03] p-4 md:block">
                  <svg
                    viewBox="0 0 600 245"
                    className="h-auto w-full"
                    role="img"
                    aria-label="شماتیک مسیرهای ارسال از اهواز به دزفول، شیبان، رامهرمز، ماهشهر و دکل‌های نفتی"
                  >
                    <g fill="none" strokeWidth="1.8" strokeDasharray="6 6">
                      {[
                        'M 295 126 Q 220 75 130 48',
                        'M 295 126 Q 345 90 415 60',
                        'M 295 126 Q 405 138 505 122',
                        'M 295 126 Q 360 182 455 202',
                        'M 295 126 Q 190 162 110 194',
                      ].map((d, idx) => (
                        <motion.path
                          key={d}
                          d={d}
                          stroke={idx === 4 ? '#F59E0B' : '#10B981'}
                          strokeOpacity={idx === 4 ? 0.85 : 0.55}
                          animate={{ strokeDashoffset: [24, 0] }}
                          transition={{
                            duration: 2.2 + idx * 0.2,
                            repeat: Infinity,
                            ease: 'linear',
                          }}
                        />
                      ))}
                    </g>

                    <circle cx="295" cy="126" r="12" fill="#F59E0B" />
                    <motion.circle
                      cx="295"
                      cy="126"
                      r="22"
                      fill="none"
                      stroke="#F59E0B"
                      strokeWidth="1.5"
                      animate={{ scale: [1, 1.35, 1], opacity: [0.6, 0, 0.6] }}
                      transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                      style={{ transformOrigin: '295px 126px' }}
                    />
                    <text x="295" y="164" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">
                      هاب اهواز (پلاک ۸۰ و ۸۱)
                    </text>
                    <text x="295" y="180" textAnchor="middle" fill="#94A3B8" fontSize="10">
                      هایپراستار · سپیدار · کریت کمپ
                    </text>

                    <circle cx="130" cy="48" r="6" fill="#10B981" />
                    <text x="130" y="32" textAnchor="middle" fill="#E2E8F0" fontSize="11" fontWeight="700">محور دزفول</text>
                    <text x="130" y="68" textAnchor="middle" fill="#94A3B8" fontSize="10">فمیلی مارکت · زندان دزفول</text>

                    <circle cx="415" cy="60" r="6" fill="#10B981" />
                    <text x="415" y="44" textAnchor="middle" fill="#E2E8F0" fontSize="11" fontWeight="700">محور شیبان</text>
                    <text x="415" y="80" textAnchor="middle" fill="#94A3B8" fontSize="10">زندان مرکزی شیبان</text>

                    <circle cx="505" cy="122" r="6" fill="#10B981" />
                    <text x="505" y="106" textAnchor="middle" fill="#E2E8F0" fontSize="11" fontWeight="700">رامهرمز</text>
                    <text x="505" y="142" textAnchor="middle" fill="#94A3B8" fontSize="10">زندان رامهرمز</text>

                    <circle cx="455" cy="202" r="6" fill="#10B981" />
                    <text x="455" y="222" textAnchor="middle" fill="#E2E8F0" fontSize="11" fontWeight="700">بندر ماهشهر</text>
                    <text x="455" y="237" textAnchor="middle" fill="#94A3B8" fontSize="10">زندان ماهشهر</text>

                    <circle cx="110" cy="194" r="7" fill="#F59E0B" />
                    <text x="110" y="178" textAnchor="middle" fill="#FDE68A" fontSize="11" fontWeight="700">دکل‌های حفاری</text>
                    <text x="110" y="214" textAnchor="middle" fill="#94A3B8" fontSize="10">دکل ۲۰۱ تا ۲۰۸ · نفت کیش</text>
                  </svg>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>
      </div>
    </div>
  );
}

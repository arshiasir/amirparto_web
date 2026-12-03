import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  FACILITIES_AND_FLEET,
  MEDIA_ASSETS,
  PageId,
  SERVICE_CATEGORIES,
} from '../data/companyData';
import { PAGE_PATHS } from '../data/seoData';
import {
  EASE_OUT_EXPO,
  ParallaxHeroMedia,
  Reveal,
  SpotlightCard,
  StaggerContainer,
  StaggerItem,
} from './MotionPrimitives';
import { NajmBlockSchematic } from './NajmBlockSchematic';
import { PageBreadcrumb } from './PageBreadcrumb';
import { SafeImage } from './SafeImage';

interface FacilitiesFleetViewProps {
  onNavigate: (page: PageId) => void;
}

export function FacilitiesFleetView({ onNavigate }: FacilitiesFleetViewProps) {
  const [serviceTab, setServiceTab] = useState<'all' | 'food' | 'manpower'>('all');

  const visibleServices =
    serviceTab === 'all'
      ? SERVICE_CATEGORIES
      : SERVICE_CATEGORIES.filter((s) => s.group === serviceTab);

  const vehicles = FACILITIES_AND_FLEET.filter((f) => f.kind === 'vehicle');

  const go = (e: React.MouseEvent, page: PageId) => {
    e.preventDefault();
    onNavigate(page);
  };

  return (
    <div>
      {/* Parallax Photographic Hero Header */}
      <section className="relative overflow-hidden bg-[#070B14] py-14 text-white sm:py-24">
        <ParallaxHeroMedia>
          <SafeImage
            src={MEDIA_ASSETS.workshopSortingHygiene}
            alt="کارگاه مکانیزه سورتینگ، شستشو و بسته‌بندی بهداشتی پلاک ۸۰ خیابان نجم‌السادات اهواز"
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
          <PageBreadcrumb currentPage="facilities" onNavigate={onNavigate} />

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
            className="text-xs font-semibold text-emerald-400"
          >
            خیابان نجم‌السادات اهواز · روبه‌روی نمایشگاه بین‌المللی
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06, ease: EASE_OUT_EXPO }}
            className="mt-2.5 max-w-3xl font-black leading-snug tracking-tight text-white"
            style={{ fontSize: 'clamp(1.7rem, 4.4vw, 3rem)' }}
          >
            پلاک ۸۰ و ۸۱، کارگاه سورتینگ و ناوگان سرد ملکی
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12, ease: EASE_OUT_EXPO }}
            className="mt-3.5 max-w-2xl text-[15px] leading-8 text-slate-200 sm:text-base sm:text-slate-300"
          >
            کل عملیات ما در یک بلوک واقعی در اهواز متمرکز است: دفتر و انبار در پلاک ۸۱،
            انبار خشک در ملک ویلایی مجاور، کارگاه سورتینگ و وکیوم دقیقاً روبه‌روی آن در
            پلاک ۸۰، و دو خودروی یخچالی کاملاً نو و ملکی.
          </motion.p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20">
        {/* Interactive Najm-ol-Sadat Block Map */}
        <Reveal>
          <NajmBlockSchematic onContactClick={() => onNavigate('contact')} />
        </Reveal>

        {/* Two Owned Refrigerated Vehicles — Staggered Visual Showcase */}
        <section aria-labelledby="fleet-heading" className="mt-16 sm:mt-20">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-semibold text-[#059669] dark:text-emerald-400">
              ناوگان ترابری سرد · صددرصد ملکی و نوسازی‌شده
            </p>
            <h2
              id="fleet-heading"
              className="mt-2 text-2xl font-black leading-snug text-[#0A2540] dark:text-slate-50 sm:text-3xl"
            >
              دو خودروی یخچالی ملکی؛ متناسب با بار عمده و سفارش خرد
            </h2>
          </Reveal>

          <StaggerContainer className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {vehicles.map((vehicle, idx) => (
              <StaggerItem key={vehicle.id}>
                <motion.article
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                  className="group h-full overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#111827] sm:rounded-3xl"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#070B14] sm:aspect-auto sm:h-60">
                    <SafeImage
                      src={
                        idx === 0
                          ? MEDIA_ASSETS.desertRigSupply
                          : MEDIA_ASSETS.heroColdLogistics
                      }
                      alt={
                        idx === 0
                          ? 'کامیونت ۵ تن ایسوزو یخچالی ملکی امیر پرتو سازگار برای ارسال به دکل‌ها و شهرهای خوزستان'
                          : 'وانت پراید یخچالی ملکی ویژه سفارش‌های خرد و ارسال سریع درون‌شهری اهواز'
                      }
                      width={960}
                      height={600}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#070B14]/92 via-[#070B14]/30 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
                      <p className="text-xs font-semibold text-[#F59E0B]">{vehicle.code}</p>
                      <h3 className="mt-1 text-lg font-black leading-snug sm:text-xl">
                        {vehicle.title}
                      </h3>
                    </div>
                  </div>

                  <div className="p-5 sm:p-6">
                    <p className="text-[15px] leading-8 text-slate-700 dark:text-slate-200 sm:text-sm sm:leading-7 sm:text-slate-600 sm:dark:text-slate-300">
                      {vehicle.summary}
                    </p>
                    <ul className="mt-5 space-y-2.5 border-t border-slate-200/80 pt-4 text-[14px] leading-7 text-slate-700 dark:border-slate-800 dark:text-slate-300 sm:text-sm">
                      {vehicle.specs.map((spec) => (
                        <li key={spec} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-[#F59E0B]"
                          />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.article>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </section>

        {/* Full Services & Product Basket with Zero-Overflow Mobile Tabs */}
        <section
          aria-labelledby="services-basket-heading"
          className="mt-16 border-t border-slate-200 pt-14 dark:border-slate-800 sm:mt-20 sm:pt-16"
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#059669] dark:text-emerald-400">
                سبد تأمین و خدمات انسانی
              </p>
              <h2
                id="services-basket-heading"
                className="mt-2 text-2xl font-black leading-snug text-[#0A2540] dark:text-slate-50 sm:text-3xl"
              >
                اقلام غذایی، تره‌بار بهداشتی و نیروی انسانی کمپ‌ها
              </h2>
            </div>

            <div
              className="grid w-full grid-cols-1 gap-1.5 rounded-xl bg-slate-200/70 p-1.5 dark:bg-slate-900 sm:inline-flex sm:w-auto sm:flex-row sm:p-1 shrink-0"
              role="tablist"
              aria-label="فیلتر خدمات"
            >
              {[
                { id: 'all', label: 'همه خدمات (۸ گروه)' },
                { id: 'food', label: 'مواد غذایی و تره‌بار' },
                { id: 'manpower', label: 'نیروی انسانی و کترینگ' },
              ].map((tab) => {
                const active = serviceTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setServiceTab(tab.id as 'all' | 'food' | 'manpower')}
                    className={`relative min-h-10 rounded-lg px-3.5 py-2 text-xs font-bold transition-colors sm:min-h-9 sm:py-1.5 sm:whitespace-nowrap sm:shrink-0 ${
                      active
                        ? 'text-[#0A2540] dark:text-white'
                        : 'text-slate-600 hover:text-[#0A2540] dark:text-slate-400 dark:hover:text-slate-200'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="service-filter-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        aria-hidden="true"
                        className="absolute inset-0 rounded-lg bg-white shadow-xs dark:bg-slate-800"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-x-10 gap-y-2 sm:mt-10 md:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {visibleServices.map((service) => (
                <motion.article
                  key={service.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                  className="border-t border-slate-200 py-6 dark:border-slate-800 sm:py-7"
                >
                  <div className="flex items-center gap-2 text-xs text-slate-500 tabular-nums dark:text-slate-400">
                    <span className="font-mono font-bold text-[#F59E0B]">
                      {service.number}
                    </span>
                    <span aria-hidden="true">/</span>
                    <span>
                      {service.group === 'food'
                        ? 'تأمین مواد غذایی'
                        : 'تأمین و مدیریت نیرو'}
                    </span>
                  </div>
                  <h3 className="mt-2 text-lg font-extrabold leading-snug text-[#0A2540] dark:text-slate-50 sm:text-xl">
                    {service.title}
                  </h3>
                  <ul className="mt-3.5 space-y-2 text-[15px] leading-7 text-slate-700 dark:text-slate-200 sm:mt-4 sm:space-y-1.5 sm:text-sm sm:dark:text-slate-300">
                    {service.items.map((item) => (
                      <li key={item}>— {item}</li>
                    ))}
                  </ul>
                  <p className="mt-4 text-[13px] font-medium leading-6 text-[#059669] dark:text-emerald-400 sm:text-xs">
                    {service.smallOrderNote}
                  </p>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>

          {/* Spotlight CTA Banner */}
          <Reveal className="mt-12 sm:mt-14">
            <SpotlightCard className="rounded-2xl bg-[#070B14] p-6 text-white sm:rounded-3xl sm:p-12">
              <SafeImage
                src={MEDIA_ASSETS.kitchenCateringPrep}
                alt="آشپزخانه صنعتی و خدمات کترینگ امیر پرتو سازگار در خوزستان"
                width={960}
                height={640}
                className="absolute inset-0 h-full w-full object-cover opacity-30"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-l from-[#070B14]/95 via-[#070B14]/82 to-[#070B14]/50"
              />
              <div className="relative z-10 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
                <div className="max-w-xl">
                  <h3 className="text-xl font-black leading-snug text-white sm:text-2xl">
                    برای هماهنگی، بازدید حضوری یا ثبت سفارش با تیم ما تماس بگیرید
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-8 text-slate-200 sm:text-sm sm:leading-relaxed sm:text-slate-300">
                    تیم ما در خیابان نجم‌السادات اهواز مستقیم پاسخگوی شما برای کارهای خرد،
                    فوری و قراردادهای مستمر است.
                  </p>
                </div>
                <motion.a
                  href={PAGE_PATHS.contact}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={(e) => go(e, 'contact')}
                  className="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-[#F59E0B] px-6 py-3 text-sm font-extrabold text-[#070B14] transition-colors hover:bg-amber-400 sm:w-auto whitespace-nowrap shrink-0"
                >
                  ارتباط با تیم ما
                </motion.a>
              </div>
            </SpotlightCard>
          </Reveal>
        </section>
      </div>
    </div>
  );
}

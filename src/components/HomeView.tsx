import React, { useState } from 'react';
import { ArrowLeft, Moon, PhoneCall, Sun } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  COMPANY_LEGAL,
  EMPLOYER_STORIES,
  MEDIA_ASSETS,
  PageId,
} from '../data/companyData';
import { PAGE_PATHS } from '../data/seoData';
import { DailyOperationsTimeline } from './DailyOperationsTimeline';
import { FaqSection } from './FaqSection';
import {
  AnimatedCounter,
  EASE_OUT_EXPO,
  ParallaxHeroMedia,
  Reveal,
  SpotlightCard,
  StaggerContainer,
  StaggerItem,
} from './MotionPrimitives';
import { NajmBlockSchematic } from './NajmBlockSchematic';
import { SafeImage } from './SafeImage';

interface HomeViewProps {
  onNavigate: (page: PageId) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

export function HomeView({
  onNavigate,
  isDark,
  onToggleTheme,
}: HomeViewProps) {
  const [scaleMode, setScaleMode] = useState<'small' | 'large'>('small');

  const go = (e: React.MouseEvent, page: PageId) => {
    e.preventDefault();
    onNavigate(page);
  };

  return (
    <div>
      {/* BAND 1: FULL-BLEED CINEMATIC PARALLAX HERO (LCP-optimized + Mobile-first typography) */}
      <section
        aria-labelledby="home-hero-heading"
        className="relative flex min-h-[78vh] flex-col justify-between overflow-hidden bg-[#070B14] text-white sm:min-h-[86vh]"
      >
        <ParallaxHeroMedia>
          <SafeImage
            src={MEDIA_ASSETS.heroCompleteSupply}
            alt="هاب تدارکات مواد غذایی، انبار مرکزی و ناوگان یخچالی ملکی شرکت امیر پرتو سازگار در اهواز"
            fallbackTitle="تأمین کامل مواد غذایی و لجستیک سرد خوزستان"
            loading="eager"
            fetchPriority="high"
            decoding="sync"
            width={1280}
            height={720}
            className="h-full w-full object-cover object-center"
          />
        </ParallaxHeroMedia>

        {/* Architectural Scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-l from-[#070B14]/95 via-[#070B14]/82 to-[#070B14]/50 sm:via-[#070B14]/75 sm:to-[#070B14]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-transparent to-[#070B14]/45"
        />

        {/* Top Quiet Utility Strip */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
          className="relative z-10 mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-2.5 px-4 pt-5 text-xs text-slate-300 sm:px-6 sm:pt-6"
        >
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 leading-relaxed tabular-nums">
            <span className="font-semibold text-white">
              ثبت شرکت‌های اهواز · شماره {COMPANY_LEGAL.registrationNumber}
            </span>
            <span aria-hidden="true" className="text-slate-500">
              /
            </span>
            <span>خیابان نجم‌السادات، پلاک ۸۰ و ۸۱</span>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex min-h-9 items-center gap-1.5 text-xs font-medium text-slate-200 transition-colors hover:text-[#F59E0B] whitespace-nowrap shrink-0"
          >
            {isDark ? (
              <Sun className="h-3.5 w-3.5 text-[#F59E0B]" />
            ) : (
              <Moon className="h-3.5 w-3.5 text-amber-300" />
            )}
            <span>{isDark ? 'حالت روز' : 'حالت شیفت شب دکل‌ها'}</span>
          </button>
        </motion.div>

        {/* Hero Main Statement */}
        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-20">
          <div className="max-w-3xl">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
              className="text-xs font-semibold tracking-wide text-[#F59E0B] sm:text-sm"
            >
              شرکت خدماتی بازرگانی امیر پرتو سازگار · اهواز و خوزستان
            </motion.p>

            <motion.h1
              id="home-hero-heading"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT_EXPO }}
              className="mt-3.5 font-black leading-[1.32] tracking-tight text-white sm:mt-4 sm:leading-[1.18]"
              style={{ fontSize: 'clamp(1.75rem, 5.2vw, 3.85rem)' }}
            >
              تأمین کامل مواد غذایی، لجستیک سرد{' '}
              <br className="hidden sm:inline" />و خدمات پروژه‌ای در خوزستان
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: EASE_OUT_EXPO }}
              className="mt-4 max-w-xl text-[15px] leading-8 text-slate-200 sm:mt-6 sm:text-lg sm:leading-8"
            >
              از سبد کامل پروتئین، خواربار اساسی، تره‌بار سورت‌شده و ملزومات مصرفی تا کادر
              آشپزی و خدمات کمپ‌ها؛ با انبار و کارگاه مستقر در اهواز و ناوگان یخچالی ملکی،
              از سفارش‌های خرد و فوری تا قراردادهای مستمر دکل‌ها و فروشگاه‌ها.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: EASE_OUT_EXPO }}
              className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5"
            >
              <motion.a
                href={PAGE_PATHS.contact}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={(e) => go(e, 'contact')}
                className="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-[#F59E0B] px-7 py-3 text-sm font-extrabold text-[#070B14] transition-colors duration-150 hover:bg-amber-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B] sm:w-auto whitespace-nowrap shrink-0"
              >
                ارتباط با تیم ما
              </motion.a>

              <a
                href={`tel:${COMPANY_LEGAL.directPhone}`}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-white/10 sm:hidden"
              >
                <PhoneCall className="h-4 w-4 text-[#F59E0B]" />
                <span>تماس مستقیم:</span>
                <span dir="ltr" className="font-mono tabular-nums text-[#F59E0B]">
                  {COMPANY_LEGAL.directPhone}
                </span>
              </a>

              <motion.a
                href={PAGE_PATHS['track-record']}
                whileHover={{ x: -3 }}
                onClick={(e) => go(e, 'track-record')}
                className="inline-flex min-h-11 items-center justify-center gap-2 text-sm font-semibold text-white transition-colors hover:text-[#F59E0B] sm:justify-start whitespace-nowrap shrink-0"
              >
                <span>مشاهده ۲۱ سابقه و قرارداد</span>
                <ArrowLeft className="h-4 w-4" />
              </motion.a>
            </motion.div>
          </div>
        </div>

        {/* Bottom Architectural Proof Bar — clean symmetric 2x2 grid on mobile, 4-col on desktop */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: EASE_OUT_EXPO }}
          className="relative z-10 border-t border-white/15 bg-[#070B14]/82 backdrop-blur-md"
        >
          <div className="mx-auto grid max-w-6xl grid-cols-2 px-4 sm:px-6 lg:grid-cols-4 lg:divide-x lg:divide-x-reverse lg:divide-white/10">
            <div className="border-b border-l border-white/10 py-4 pl-3 sm:py-6 sm:pl-4 lg:border-b-0 lg:border-l-0">
              <p className="text-lg font-black text-[#F59E0B] sm:text-2xl">
                <AnimatedCounter target={30} prefix="زیر " suffix=" دقیقه" />
              </p>
              <p className="mt-1 text-xs leading-5 text-slate-300">
                پاسخ مستقیم مدیریت به قیمت روز کالا
              </p>
            </div>
            <div className="border-b border-white/10 py-4 pr-3 sm:py-6 sm:pr-4 lg:border-b-0 lg:px-4">
              <p className="text-lg font-black text-white sm:text-2xl">
                <AnimatedCounter target={99} suffix="٪ پیروزی" />
              </p>
              <p className="mt-1 text-xs leading-5 text-slate-300">
                در مناقصات دولتی سامانه ستاد خوزستان
              </p>
            </div>
            <div className="border-l border-white/10 py-4 pl-3 sm:py-6 sm:pl-4 lg:border-l-0 lg:px-4">
              <p className="text-lg font-black text-white tabular-nums sm:text-2xl">
                دکل‌های ۲۰۱ تا ۲۰۸
              </p>
              <p className="mt-1 text-xs leading-5 text-slate-300">
                شرکت اکتشافات نفت، نفت کیش و کریت کمپ
              </p>
            </div>
            <div className="py-4 pr-3 sm:py-6 sm:pr-4">
              <p className="text-lg font-black text-white tabular-nums sm:text-2xl">
                ماف پارس و اتکا
              </p>
              <p className="mt-1 text-xs leading-5 text-slate-300">
                تأمین روزانه هایپراستار اهواز و زنجیره‌ای‌ها
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* BAND 2: PHOTOGRAPHIC EDITORIAL BENTO GRID */}
      <section
        aria-labelledby="bento-services-heading"
        className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-24"
      >
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#059669] dark:text-emerald-400">
                زنجیره واقعی تأمین در اهواز
              </p>
              <h2
                id="bento-services-heading"
                className="mt-2 text-2xl font-black leading-snug tracking-tight text-[#0A2540] dark:text-slate-50 sm:text-4xl"
              >
                چهار کاری که هر روز بدون سر و صدا، دقیق انجام می‌دهیم
              </h2>
            </div>
            <motion.a
              href={PAGE_PATHS.facilities}
              whileHover={{ x: -3 }}
              onClick={(e) => go(e, 'facilities')}
              className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-[#0A2540] transition-colors hover:text-[#059669] dark:text-amber-300 dark:hover:text-amber-200 whitespace-nowrap shrink-0"
            >
              <span>جزئیات کامل امکانات و خدمات</span>
              <ArrowLeft className="h-4 w-4" />
            </motion.a>
          </div>
        </Reveal>

        {/* Asymmetric 12-Col Photographic Bento — crawlable links + crisp mobile heights */}
        <StaggerContainer className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:gap-5 lg:grid-cols-12">
          {/* Card 1 (7 cols) */}
          <StaggerItem className="lg:col-span-7">
            <motion.a
              href={PAGE_PATHS.facilities}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
              onClick={(e) => go(e, 'facilities')}
              className="group relative flex h-full min-h-[290px] w-full overflow-hidden rounded-2xl bg-[#070B14] text-right sm:min-h-[360px] sm:rounded-3xl lg:min-h-[410px]"
            >
              <SafeImage
                src={MEDIA_ASSETS.dawnMarketProduce}
                alt="خرید مستقیم سحرگاهی میوه، تره‌بار و اقلام غذایی در میدان تره‌بار اهواز"
                fallbackTitle="میدان تره‌بار اهواز"
                width={960}
                height={720}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#070B14]/96 via-[#070B14]/55 to-transparent sm:via-[#070B14]/40"
              />
              <div className="relative flex w-full flex-col justify-between p-5 sm:p-8">
                <div className="flex items-center justify-between text-xs font-medium text-amber-300 tabular-nums">
                  <div className="flex items-center gap-2">
                    <span>۰۱</span>
                    <span aria-hidden="true">/</span>
                    <span>۰۲:۳۰ بامداد · تأمین دست‌اول</span>
                  </div>
                  <ArrowLeft className="h-4 w-4 opacity-70 transition-all duration-300 group-hover:-translate-x-1 group-hover:opacity-100 sm:opacity-0" />
                </div>
                <div>
                  <h3 className="text-xl font-black leading-snug text-white sm:text-3xl">
                    خرید مستقیم از مبدأ بدون واسطه
                  </h3>
                  <p className="mt-2 max-w-md text-[15px] leading-7 text-slate-200 sm:text-sm sm:leading-relaxed">
                    حضور مستقیم مدیرعامل در خرید روزانه؛ حذف واسطه‌ها و قیمت واقعی بازار
                    برای پروتئین، برنج، خواربار و تره‌بار تازه.
                  </p>
                </div>
              </div>
            </motion.a>
          </StaggerItem>

          {/* Card 2 (5 cols) */}
          <StaggerItem className="lg:col-span-5">
            <motion.a
              href={PAGE_PATHS.facilities}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
              onClick={(e) => go(e, 'facilities')}
              className="group relative flex h-full min-h-[290px] w-full overflow-hidden rounded-2xl bg-[#070B14] text-right sm:min-h-[360px] sm:rounded-3xl lg:min-h-[410px]"
            >
              <SafeImage
                src={MEDIA_ASSETS.workshopSortingHygiene}
                alt="کارگاه سورتینگ، شستشو و بسته‌بندی بهداشتی پلاک ۸۰ خیابان نجم‌السادات اهواز"
                fallbackTitle="کارگاه پلاک ۸۰"
                width={960}
                height={720}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#070B14]/96 via-[#070B14]/55 to-transparent sm:via-[#070B14]/40"
              />
              <div className="relative flex w-full flex-col justify-between p-5 sm:p-8">
                <div className="flex items-center justify-between text-xs font-medium text-emerald-300 tabular-nums">
                  <div className="flex items-center gap-2">
                    <span>۰۲</span>
                    <span aria-hidden="true">/</span>
                    <span>پلاک ۸۰ نجم‌السادات</span>
                  </div>
                  <ArrowLeft className="h-4 w-4 opacity-70 transition-all duration-300 group-hover:-translate-x-1 group-hover:opacity-100 sm:opacity-0" />
                </div>
                <div>
                  <h3 className="text-xl font-black leading-snug text-white sm:text-2xl">
                    کارگاه سورتینگ و وکیوم بهداشتی
                  </h3>
                  <p className="mt-2 text-[15px] leading-7 text-slate-200 sm:text-sm sm:leading-relaxed">
                    شستشو، بسته‌بندی مکانیزه و لیبل کنترل کیفیت دقیقاً روبه‌روی دفتر مرکزی
                    ما در اهواز.
                  </p>
                </div>
              </div>
            </motion.a>
          </StaggerItem>

          {/* Card 3 (5 cols) */}
          <StaggerItem className="lg:col-span-5">
            <motion.a
              href={PAGE_PATHS.facilities}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
              onClick={(e) => go(e, 'facilities')}
              className="group relative flex h-full min-h-[290px] w-full overflow-hidden rounded-2xl bg-[#070B14] text-right sm:min-h-[340px] sm:rounded-3xl lg:min-h-[370px]"
            >
              <SafeImage
                src={MEDIA_ASSETS.heroColdLogistics}
                alt="بارگیری زنجیره سرد در کامیونت ۵ تن ایسوزو یخچالی و وانت پراید یخچالی ملکی اهواز"
                fallbackTitle="ناوگان سرد ملکی"
                width={1024}
                height={680}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#070B14]/96 via-[#070B14]/55 to-transparent sm:via-[#070B14]/40"
              />
              <div className="relative flex w-full flex-col justify-between p-5 sm:p-8">
                <div className="flex items-center justify-between text-xs font-medium text-amber-300 tabular-nums">
                  <div className="flex items-center gap-2">
                    <span>۰۳</span>
                    <span aria-hidden="true">/</span>
                    <span>پلاک ۸۱ + ناوگان ملکی</span>
                  </div>
                  <ArrowLeft className="h-4 w-4 opacity-70 transition-all duration-300 group-hover:-translate-x-1 group-hover:opacity-100 sm:opacity-0" />
                </div>
                <div>
                  <h3 className="text-xl font-black leading-snug text-white sm:text-2xl">
                    ایسوزو ۵ تن و وانت پراید یخچالی
                  </h3>
                  <p className="mt-2 text-[15px] leading-7 text-slate-200 sm:text-sm sm:leading-relaxed">
                    دو خودروی یخچالی کاملاً نو و ملکی شرکت؛ حفظ دمای استاندارد در گرمای
                    تابستان خوزستان.
                  </p>
                </div>
              </div>
            </motion.a>
          </StaggerItem>

          {/* Card 4 (7 cols) */}
          <StaggerItem className="lg:col-span-7">
            <motion.a
              href={PAGE_PATHS.facilities}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
              onClick={(e) => go(e, 'facilities')}
              className="group relative flex h-full min-h-[290px] w-full overflow-hidden rounded-2xl bg-[#070B14] text-right sm:min-h-[340px] sm:rounded-3xl lg:min-h-[370px]"
            >
              <SafeImage
                src={MEDIA_ASSETS.kitchenCateringPrep}
                alt="آشپزخانه صنعتی و تأمین کادر کترینگ، آشپزی و خدمات دکل‌ها و کمپ‌های خوزستان"
                fallbackTitle="کترینگ و نیروی انسانی"
                width={960}
                height={720}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#070B14]/96 via-[#070B14]/55 to-transparent sm:via-[#070B14]/40"
              />
              <div className="relative flex w-full flex-col justify-between p-5 sm:p-8">
                <div className="flex items-center justify-between text-xs font-medium text-emerald-300 tabular-nums">
                  <div className="flex items-center gap-2">
                    <span>۰۴</span>
                    <span aria-hidden="true">/</span>
                    <span>کترینگ، لاندری و انتظامات</span>
                  </div>
                  <ArrowLeft className="h-4 w-4 opacity-70 transition-all duration-300 group-hover:-translate-x-1 group-hover:opacity-100 sm:opacity-0" />
                </div>
                <div>
                  <h3 className="text-xl font-black leading-snug text-white sm:text-3xl">
                    نیروی انسانی آموزش‌دیده برای دکل‌ها و پروژه‌ها
                  </h3>
                  <p className="mt-2 max-w-lg text-[15px] leading-7 text-slate-200 sm:text-sm sm:leading-relaxed">
                    سرآشپز، آشپز، کباب‌پز، خدمه سالن، انباردار و نگهبان ۲۴ ساعته با بیمه
                    کامل و امکان حساب مشترک کارفرما-پیمانکار.
                  </p>
                </div>
              </div>
            </motion.a>
          </StaggerItem>
        </StaggerContainer>
      </section>

      {/* BAND 3: DARK ARCHITECTURAL INTERLUDE — SMALL ORDERS VS BIG CONTRACTS */}
      <section
        aria-labelledby="scale-interlude-heading"
        className="bg-[#070B14] py-14 text-white sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-6">
              <p className="text-xs font-semibold text-[#F59E0B]">
                کوچک و چابک، اما دقیق و قابل اتکا
              </p>
              <h2
                id="scale-interlude-heading"
                className="mt-2.5 text-2xl font-black leading-snug text-white sm:mt-3 sm:text-4xl sm:leading-tight"
              >
                کارهای کوچک را جدی می‌گیریم؛{' '}
                <br className="hidden sm:inline" />
                برای همین قراردادهای بزرگ را حفظ کرده‌ایم
              </h2>
              <p className="mt-4 text-[15px] leading-8 text-slate-200 sm:text-base sm:text-slate-300">
                لازم نیست حتماً یک مناقصه میلیاردی داشته باشید تا سریع جواب بگیرید. ساختار
                جمع‌وجور ما در خیابان نجم‌السادات اهواز طوری چیده شده که یک سفارش ۳ قلمی
                فوری به اندازه تأمین هفتگی دکل ۲۰۸ پیگیری شود.
              </p>

              {/* Responsive Spring Scale Toggle — zero horizontal overflow on mobile */}
              <div
                className="mt-7 grid w-full grid-cols-1 gap-1.5 rounded-xl bg-white/5 p-1.5 sm:mt-8 sm:inline-flex sm:w-auto sm:flex-row sm:p-1"
                role="tablist"
                aria-label="مقایسه مقیاس سفارش"
              >
                {[
                  { id: 'small' as const, label: 'سفارش خرد و فوری (وانت یخچالی)' },
                  { id: 'large' as const, label: 'تأمین عمده و دکل‌ها (ایسوزو ۵ تن)' },
                ].map((tab) => {
                  const active = scaleMode === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setScaleMode(tab.id)}
                      className={`relative min-h-11 rounded-lg px-4 py-2.5 text-xs font-bold transition-colors sm:min-h-10 sm:py-2 sm:whitespace-nowrap sm:shrink-0 ${
                        active ? 'text-[#070B14]' : 'text-slate-200 hover:text-white'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="scale-switch-bg"
                          transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                          aria-hidden="true"
                          className="absolute inset-0 rounded-lg bg-[#F59E0B]"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 min-h-[155px] border-t border-white/10 pt-5 sm:mt-7 sm:pt-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={scaleMode}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                    className="space-y-3"
                  >
                    {scaleMode === 'small' ? (
                      <>
                        <p className="text-base font-bold leading-snug text-white">
                          شارژ سریع فروشگاه، کسری آشپزخانه یا ارسال اورژانسی دکل
                        </p>
                        <p className="text-[15px] leading-8 text-slate-200 sm:text-sm sm:leading-7 sm:text-slate-300">
                          با وانت پراید یخچالی ملکی، نیازی نیست منتظر پر شدن ظرفیت کامیون
                          بمانید. اقلام سورت‌شده پلاک ۸۰ یا کسری پروتئین و قهوه همان روز در
                          اهواز و حومه تحویل داده می‌شود.
                        </p>
                        <div className="flex flex-wrap gap-x-3 gap-y-1.5 pt-1 text-xs text-emerald-400">
                          <span>پاسخ قیمت زیر ۳۰ دقیقه</span>
                          <span aria-hidden="true">·</span>
                          <span>صدور فاکتور رسمی سامانه مودیان</span>
                          <span aria-hidden="true">·</span>
                          <span>تحویل درب رمپ یا کمپ</span>
                        </div>
                      </>
                    ) : (
                      <>
                        <p className="text-base font-bold leading-snug text-white">
                          تأمین کامل سبد غذایی دکل‌ها، کمپ‌ها و مناقصات سامانه ستاد
                        </p>
                        <p className="text-[15px] leading-8 text-slate-200 sm:text-sm sm:leading-7 sm:text-slate-300">
                          کامیونت ۵ تن ایسوزو یخچالی نوسازی‌شده به‌همراه انبار پشتیبانی
                          کالاهای خشک (ملک ویلایی مجاور پلاک ۸۱)، بارهای سنگین بین‌شهری به
                          دزفول، ماهشهر، رامهرمز و سایت‌های حفاری را با زنجیره سرد تضمین‌شده
                          جابه‌جا می‌کند.
                        </p>
                        <div className="flex flex-wrap gap-x-3 gap-y-1.5 pt-1 text-xs text-emerald-400">
                          <span>۹۹٪ برد مناقصات ستاد</span>
                          <span aria-hidden="true">·</span>
                          <span>تسلط حقوقی مدیریت بر قرارداد</span>
                          <span aria-hidden="true">·</span>
                          <span>تأمین هم‌زمان نیرو و کالا</span>
                        </div>
                      </>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </Reveal>

            {/* Visual Showcase Frame — cleanly stacked overlay on mobile */}
            <Reveal delay={0.1} className="lg:col-span-6">
              <SpotlightCard className="rounded-2xl border border-white/10 bg-[#0B1222] sm:rounded-3xl">
                <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[16/11]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`img-${scaleMode}`}
                      initial={{ opacity: 0.2, scale: 1.06 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0.2 }}
                      transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
                      className="absolute inset-0"
                    >
                      <SafeImage
                        src={
                          scaleMode === 'small'
                            ? MEDIA_ASSETS.heroColdLogistics
                            : MEDIA_ASSETS.desertRigSupply
                        }
                        alt={
                          scaleMode === 'small'
                            ? 'آماده‌سازی سریع بار سرد و وانت یخچالی در هاب نجم‌السادات اهواز'
                            : 'کامیونت ۵ تن ایسوزو یخچالی امیر پرتو سازگار در مسیر دکل‌های نفتی خوزستان'
                        }
                        width={1024}
                        height={680}
                        className="h-full w-full object-cover"
                      />
                    </motion.div>
                  </AnimatePresence>
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#070B14]/95 via-[#070B14]/35 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-3 p-4 sm:flex-row sm:items-end sm:justify-between sm:p-6">
                    <div>
                      <p className="text-xs text-amber-300">
                        {scaleMode === 'small'
                          ? 'ناوگان سریع درون‌شهری و اورژانسی'
                          : 'ناوگان سنگین بین‌شهری و بیابانی'}
                      </p>
                      <p className="mt-1 text-base font-bold leading-snug text-white sm:text-lg">
                        {scaleMode === 'small'
                          ? 'وانت پراید یخچالی + کارگاه پلاک ۸۰'
                          : 'کامیونت ۵ تن ایسوزو یخچالی ملکی'}
                      </p>
                    </div>
                    <motion.a
                      href={PAGE_PATHS.contact}
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={(e) => go(e, 'contact')}
                      className="inline-flex min-h-10 w-full items-center justify-center rounded-lg bg-white px-4 py-2 text-xs font-bold text-[#070B14] transition-colors hover:bg-amber-300 sm:w-auto whitespace-nowrap shrink-0"
                    >
                      تماس با تیم ما
                    </motion.a>
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          </div>
        </div>
      </section>

      {/* BAND 4: INTERACTIVE CINEMATIC DAILY OPERATIONS TIMELINE */}
      <section
        aria-label="روال یک روز کاری در اهواز"
        className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-24"
      >
        <Reveal>
          <DailyOperationsTimeline />
        </Reveal>
      </section>

      {/* BAND 5: DEEP EMPLOYER STORIES — ALL DETAILS VISIBLE ACROSS ALL VIEWPORTS */}
      <section
        aria-labelledby="employer-stories-heading"
        className="border-y border-slate-200/80 bg-white py-14 dark:border-slate-800/80 dark:bg-[#0D1321] sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <div className="grid grid-cols-1 gap-6 border-b border-slate-200 pb-10 dark:border-slate-800 lg:grid-cols-12 lg:items-end lg:gap-8 sm:pb-12">
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold text-[#059669] dark:text-emerald-400">
                  کارفرمایان و حوزه‌های واقعی همکاری ما در خوزستان
                </p>
                <h2
                  id="employer-stories-heading"
                  className="mt-2.5 text-2xl font-black leading-snug text-[#0A2540] dark:text-slate-50 sm:text-4xl sm:leading-tight"
                >
                  با چه نوع مجموعه‌هایی کار می‌کنیم و دقیقاً چه باری از دوششان برمی‌داریم؟
                </h2>
              </div>

              <div className="lg:col-span-5">
                <p className="text-[15px] leading-8 text-slate-600 dark:text-slate-300 sm:text-sm">
                  به‌جای چیدن چند لوگوی تکراری، اینجا به‌طور واقعی توضیح داده‌ایم که در
                  فروشگاه‌های زنجیره‌ای، دکل‌های نفتی، مراکز بزرگ دولتی و مجموعه‌های
                  پشتیبانی خوزستان چه کارهایی را هر روز انجام می‌دهیم و چرا کارفرماها
                  همکاری‌شان را با ما ادامه می‌دهند.
                </p>
                <motion.a
                  href={PAGE_PATHS['track-record']}
                  whileHover={{ x: -3 }}
                  onClick={(e) => go(e, 'track-record')}
                  className="mt-4 inline-flex min-h-10 items-center gap-2 text-xs font-bold text-[#0A2540] transition-colors hover:text-[#059669] dark:text-[#F59E0B] dark:hover:text-amber-300"
                >
                  <span>مشاهده آرشیو تفکیکی ۲۱ سابقه اجرایی</span>
                  <ArrowLeft className="h-3.5 w-3.5" />
                </motion.a>
              </div>
            </div>
          </Reveal>

          {/* 4 Bespoke Photographic Employer Stories — Complete Descriptions Always Visible */}
          <StaggerContainer className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 sm:gap-8 lg:grid-cols-2">
            {EMPLOYER_STORIES.map((story) => (
              <StaggerItem key={story.id}>
                <motion.article
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-[#F8FAFC] transition-colors dark:border-slate-800 dark:bg-[#111827] sm:rounded-3xl"
                >
                  {/* Dedicated Editorial Photograph */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#070B14]">
                    <SafeImage
                      src={story.image}
                      alt={story.imageAlt}
                      fallbackTitle={story.title}
                      width={960}
                      height={600}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#070B14]/92 via-[#070B14]/35 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-6">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-amber-300 tabular-nums">
                        <span className="font-mono font-bold">{story.index}</span>
                        <span aria-hidden="true">/</span>
                        <span>{story.sectorLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-slate-200">{story.regionLabel}</span>
                      </div>
                      <h3 className="mt-1.5 text-lg font-black leading-snug text-white sm:mt-2 sm:text-2xl">
                        {story.title}
                      </h3>
                    </div>
                  </div>

                  {/* Full Grounded Narrative — Nothing Hidden on Mobile or Desktop */}
                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-7">
                    <div>
                      <p className="text-[15px] font-bold leading-7 text-[#0A2540] dark:text-slate-100 sm:text-sm sm:leading-relaxed">
                        {story.subtitle}
                      </p>

                      <p className="mt-3 text-[15px] leading-8 text-slate-700 dark:text-slate-200 sm:text-sm sm:text-slate-600 sm:dark:text-slate-300">
                        {story.leadStory}
                      </p>

                      <div className="mt-4 space-y-4 border-t border-slate-200/80 pt-4 dark:border-slate-800">
                        <p className="text-[15px] leading-8 text-slate-700 dark:text-slate-200 sm:text-sm sm:text-slate-600 sm:dark:text-slate-300">
                          {story.deepDetail}
                        </p>
                        <ul className="space-y-2 text-[13px] leading-7 text-slate-700 dark:text-slate-300 sm:text-xs sm:leading-relaxed">
                          {story.highlights.map((point) => (
                            <li key={point} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#059669] dark:bg-emerald-400"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/80 pt-4 dark:border-slate-800">
                      <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                        {story.cadenceNote}
                      </span>
                      <a
                        href={PAGE_PATHS.contact}
                        onClick={(e) => go(e, 'contact')}
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#0A2540] transition-colors hover:text-[#059669] dark:text-[#F59E0B] dark:hover:text-amber-300 whitespace-nowrap shrink-0"
                      >
                        <span>هماهنگی همکاری</span>
                        <ArrowLeft className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </motion.article>
              </StaggerItem>
            ))}
          </StaggerContainer>

          {/* Grounded Closing Note */}
          <Reveal className="mt-10 sm:mt-12">
            <div className="grid grid-cols-1 gap-5 rounded-2xl border border-slate-200/90 bg-[#F8FAFC] p-5 dark:border-slate-800 dark:bg-[#111827] md:grid-cols-12 md:items-center sm:p-8">
              <div className="md:col-span-8">
                <p className="text-xs font-semibold text-[#059669] dark:text-emerald-400">
                  چرا کارفرمایان خوزستان دوباره با ما تماس می‌گیرند؟
                </p>
                <p className="mt-2 text-[15px] leading-8 text-slate-700 dark:text-slate-200 sm:text-sm sm:dark:text-slate-300">
                  بیشتر کارفرمایان ما قبل از بستن قرارداد رسمی، فقط با یک سفارش کوچک و
                  آزمونی شروع کرده‌اند؛ کیفیت میوه و تره‌بار سورت‌شده پلاک ۸۰، سر وقت رسیدن
                  وانت یا کامیونت یخچالی و دقیق بودن فاکتور رسمی سامانه مودیان را در عمل
                  دیده‌اند و بعد تأمین دوره‌ای فروشگاه، کمپ یا پروژه خود را به ما سپرده‌اند.
                </p>
              </div>
              <div className="flex md:col-span-4 md:justify-end">
                <motion.a
                  href={PAGE_PATHS.contact}
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={(e) => go(e, 'contact')}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#0A2540] px-5 py-3 text-xs font-bold text-white transition-colors hover:bg-[#13385e] dark:bg-[#F59E0B] dark:text-[#070B14] sm:min-h-11 sm:w-auto whitespace-nowrap shrink-0"
                >
                  <span>گفتگو با تیم ما برای شروع همکاری</span>
                  <ArrowLeft className="h-3.5 w-3.5" />
                </motion.a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* BAND 6: INTERACTIVE NAJM-OL-SADAT PHYSICAL BLOCK SCHEMATIC */}
      <section
        aria-label="شماتیک هاب نجم‌السادات اهواز"
        className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-24"
      >
        <Reveal>
          <NajmBlockSchematic onContactClick={() => onNavigate('contact')} />
        </Reveal>
      </section>

      {/* BAND 7: GROUNDED B2B FAQ SECTION (aligned with FAQPage Schema.org JSON-LD) */}
      <FaqSection onNavigate={onNavigate} />

      {/* BAND 8: DIRECT CONTACT TEAM INVITATION */}
      <section
        aria-labelledby="home-cta-heading"
        className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-24"
      >
        <Reveal>
          <SpotlightCard className="rounded-2xl bg-[#070B14] px-5 py-10 text-white sm:rounded-3xl sm:px-12 sm:py-16">
            <SafeImage
              src={MEDIA_ASSETS.heroColdLogistics}
              alt="تیم عملیاتی و ترابری سرد شرکت امیر پرتو سازگار در اهواز"
              width={1024}
              height={680}
              className="absolute inset-0 h-full w-full object-cover opacity-30"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-l from-[#070B14]/95 via-[#070B14]/82 to-[#070B14]/55"
            />
            <div className="relative z-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end lg:gap-8">
              <div className="max-w-xl">
                <p className="text-xs font-semibold text-[#F59E0B]">
                  مستقیم و بدون واسطه در اهواز
                </p>
                <h2
                  id="home-cta-heading"
                  className="mt-2.5 text-2xl font-black leading-snug text-white sm:text-4xl"
                >
                  برای هماهنگی یا هر سوالی، مستقیم با تیم ما در ارتباط باشید
                </h2>
                <p className="mt-3.5 text-[15px] leading-8 text-slate-200 sm:text-base sm:leading-7 sm:text-slate-300">
                  نیازی به فرم‌های پیچیده نیست؛ چه برای یک سفارش کوچک و فوری و چه برای
                  شروع همکاری قراردادی، می‌توانید مستقیم با تیم ما تماس بگیرید یا حضوری به
                  خیابان نجم‌السادات پلاک ۸۰ و ۸۱ سر بزنید.
                </p>
              </div>

              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
                <motion.a
                  href={`tel:${COMPANY_LEGAL.directPhone}`}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#F59E0B] px-6 py-3 text-sm font-extrabold text-[#070B14] transition-colors hover:bg-amber-400 sm:w-auto whitespace-nowrap shrink-0"
                >
                  <PhoneCall className="h-4 w-4" />
                  <span>تماس:</span>
                  <span dir="ltr" className="font-mono tabular-nums">
                    {COMPANY_LEGAL.directPhone}
                  </span>
                </motion.a>

                <motion.a
                  href={PAGE_PATHS.contact}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={(e) => go(e, 'contact')}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-white/15 sm:w-auto whitespace-nowrap shrink-0"
                >
                  <span>صفحه تماس و آدرس</span>
                  <ArrowLeft className="h-4 w-4" />
                </motion.a>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>
      </section>
    </div>
  );
}

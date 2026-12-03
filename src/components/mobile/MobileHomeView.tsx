import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Pause,
  PhoneCall,
  Play,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  COMPANY_LEGAL,
  EMPLOYER_STORIES,
  FACILITIES_AND_FLEET,
  MEDIA_ASSETS,
  MOBILE_MEDIA_ASSETS,
  OPERATIONAL_TIMELINE,
  PageId,
} from '../../data/companyData';
import { PAGE_PATHS, SEO_FAQS } from '../../data/seoData';
import { AnimatedCounter, EASE_OUT_EXPO } from '../MotionPrimitives';
import { SafeImage } from '../SafeImage';

interface MobileHomeViewProps {
  onNavigate: (page: PageId) => void;
}

const MOBILE_CAPABILITIES = [
  {
    index: '۰۱',
    kicker: '۰۲:۳۰ بامداد · تأمین دست‌اول',
    title: 'خرید مستقیم از مبدأ بدون واسطه',
    description:
      'حضور مستقیم مدیرعامل در خرید روزانه از میدان تره‌بار و مبادی عمده اهواز؛ حذف واسطه‌ها و قیمت واقعی بازار برای پروتئین، برنج، خواربار و تره‌بار تازه.',
    image: MOBILE_MEDIA_ASSETS.heroSupply,
    alt: 'خرید مستقیم و بارگیری سحرگاهی مواد غذایی در هاب اهواز امیر پرتو سازگار',
  },
  {
    index: '۰۲',
    kicker: 'پلاک ۸۰ خیابان نجم‌السادات',
    title: 'کارگاه سورتینگ و وکیوم بهداشتی',
    description:
      'شستشو، دستچین، وکیوم مکانیزه و لیبل کنترل کیفیت با پرسنل دارای لباس فرم بهداشتی دقیقاً روبه‌روی دفتر مرکزی ما در اهواز.',
    image: MOBILE_MEDIA_ASSETS.sortingHub,
    alt: 'کارگاه سورتینگ و بسته‌بندی بهداشتی پلاک ۸۰ خیابان نجم‌السادات اهواز',
  },
  {
    index: '۰۳',
    kicker: 'ناوگان ۱۰۰٪ ملکی و نوسازی‌شده',
    title: 'ایسوزو ۵ تن و وانت پراید یخچالی',
    description:
      'دو خودروی یخچالی کاملاً نو و ملکی شرکت برای حفظ زنجیره سرد گوشت، مرغ گرم و تره‌بار در اوج گرمای تابستان خوزستان و جاده‌های بیابانی دکل‌ها.',
    image: MOBILE_MEDIA_ASSETS.oilRigCold,
    alt: 'کامیونت ۵ تن ایسوزو یخچالی در مسیر دکل‌های نفتی خوزستان',
  },
  {
    index: '۰۴',
    kicker: 'کترینگ، لاندری و انتظامات',
    title: 'نیروی انسانی آموزش‌دیده دکل‌ها و کمپ‌ها',
    description:
      'تأمین سرآشپز، آشپز، کباب‌پز، خدمه سالن، پرسنل لاندری، انباردار و نگهبان ۲۴ ساعته با بیمه تأمین اجتماعی و امکان حساب مشترک کارفرما و پیمانکار.',
    image: MOBILE_MEDIA_ASSETS.cateringCrew,
    alt: 'تیم آشپزی و کترینگ صنعتی کمپ‌های نفتی امیر پرتو سازگار در خوزستان',
  },
];

const TIMELINE_MOBILE_IMAGES = [
  MOBILE_MEDIA_ASSETS.heroSupply,
  MOBILE_MEDIA_ASSETS.sortingHub,
  MOBILE_MEDIA_ASSETS.contactHub,
  MOBILE_MEDIA_ASSETS.oilRigCold,
];

const FACILITY_MOBILE_IMAGES: Record<string, string> = {
  'plaque-81': MOBILE_MEDIA_ASSETS.contactHub,
  'plaque-80': MOBILE_MEDIA_ASSETS.sortingHub,
  'villa-warehouse': MEDIA_ASSETS.clientInstitutionalKitchen,
  'isuzu-5t': MOBILE_MEDIA_ASSETS.oilRigCold,
  'pride-reefer': MOBILE_MEDIA_ASSETS.heroSupply,
};

export function MobileHomeView({ onNavigate }: MobileHomeViewProps) {
  const [scaleMode, setScaleMode] = useState<'small' | 'large'>('small');
  const [timelineIdx, setTimelineIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [selectedFacilityId, setSelectedFacilityId] = useState('plaque-80');
  const [openFaqId, setOpenFaqId] = useState<string>(SEO_FAQS[0].id);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setTimelineIdx((prev) =>
        prev === OPERATIONAL_TIMELINE.length - 1 ? 0 : prev + 1
      );
    }, 6500);
    return () => window.clearInterval(timer);
  }, [isPlaying, timelineIdx]);

  const currentStep = OPERATIONAL_TIMELINE[timelineIdx];
  const activeFacility =
    FACILITIES_AND_FLEET.find((f) => f.id === selectedFacilityId) ??
    FACILITIES_AND_FLEET[0];

  const go = (e: React.MouseEvent, page: PageId) => {
    e.preventDefault();
    onNavigate(page);
  };

  return (
    <div className="space-y-8">
      {/* 1. CRISP ABOVE-THE-FOLD MOBILE FIRST SCREEN — ZERO CLIPPING */}
      <section
        aria-labelledby="mobile-hero-heading"
        className="overflow-hidden bg-[#070B14] text-white"
      >
        {/* Top Framed Portrait Visual Banner (shows truck, fresh crates & loading bay clearly) */}
        <div className="relative h-[196px] w-full overflow-hidden">
          <SafeImage
            src={MOBILE_MEDIA_ASSETS.heroSupply}
            alt="هاب تدارکات مواد غذایی و ناوگان یخچالی ملکی شرکت امیر پرتو سازگار در اهواز"
            loading="eager"
            fetchPriority="high"
            decoding="sync"
            width={768}
            height={1024}
            className="h-full w-full object-cover object-[center_42%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-[#070B14]/25 to-[#070B14]/20"
          />
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 px-4 pb-2.5 text-[11px] font-medium text-slate-200/95 tabular-nums">
            <span>ثبت اهواز: {COMPANY_LEGAL.registrationNumber}</span>
            <span className="text-amber-300">خیابان نجم‌السادات، پلاک ۸۰ و ۸۱</span>
          </div>
        </div>

        {/* Clean High-Contrast Mobile Hero Content */}
        <div className="px-4 pb-5 pt-2.5">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
            className="text-[11px] font-bold text-[#F59E0B]"
          >
            شرکت خدماتی بازرگانی امیر پرتو سازگار · اهواز و خوزستان
          </motion.p>

          <motion.h1
            id="mobile-hero-heading"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.05, ease: EASE_OUT_EXPO }}
            className="mt-1.5 text-[21px] font-black leading-[1.38] tracking-tight text-white"
          >
            تأمین کامل مواد غذایی، لجستیک سرد و خدمات پروژه‌ای در خوزستان
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.1, ease: EASE_OUT_EXPO }}
            className="mt-2.5 text-[13.5px] leading-[1.82] text-slate-300"
          >
            از سبد کامل پروتئین، خواربار اساسی، تره‌بار سورت‌شده و ملزومات مصرفی تا کادر
            آشپزی و خدمات کمپ‌ها؛ با انبار و کارگاه مستقر در اهواز و ناوگان یخچالی ملکی،
            از سفارش‌های خرد و فوری تا قراردادهای مستمر دکل‌ها و فروشگاه‌ها.
          </motion.p>

          {/* Primary & Secondary Thumb Actions — 100% Visible Above the Fold */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.15, ease: EASE_OUT_EXPO }}
            className="mt-4 flex flex-col gap-2"
          >
            <a
              href={`tel:${COMPANY_LEGAL.directPhone}`}
              className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#F59E0B] px-4 py-2.5 text-[14px] font-black text-[#070B14] shadow-md shadow-amber-500/15 active:scale-[0.98] transition-transform"
            >
              <PhoneCall className="h-4 w-4" />
              <span>تماس مستقیم با تیم ما:</span>
              <span dir="ltr" className="font-mono tabular-nums">
                {COMPANY_LEGAL.directPhone}
              </span>
            </a>

            <div className="grid grid-cols-2 gap-2">
              <a
                href={PAGE_PATHS['track-record']}
                onClick={(e) => go(e, 'track-record')}
                className="flex min-h-10 items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] px-3 py-2 text-xs font-bold text-white active:bg-white/15"
              >
                <span>۲۱ سابقه اجرایی</span>
                <ArrowLeft className="h-3.5 w-3.5 text-amber-300" />
              </a>
              <a
                href={PAGE_PATHS.contact}
                onClick={(e) => go(e, 'contact')}
                className="flex min-h-10 items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] px-3 py-2 text-xs font-bold text-white active:bg-white/15"
              >
                <MapPin className="h-3.5 w-3.5 text-[#F59E0B]" />
                <span>آدرس و پیام</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Crisp 2x2 Architectural Proof Metrics Strip */}
        <div className="grid grid-cols-2 border-t border-white/10 bg-[#0B1120] px-4">
          <div className="border-b border-l border-white/10 py-3 pl-3">
            <p className="text-[15px] font-black text-[#F59E0B]">
              <AnimatedCounter target={30} prefix="زیر " suffix=" دقیقه" />
            </p>
            <p className="mt-0.5 text-[11px] leading-4 text-slate-300">
              پاسخ مستقیم مدیریت به قیمت روز
            </p>
          </div>
          <div className="border-b border-white/10 py-3 pr-3">
            <p className="text-[15px] font-black text-white">
              <AnimatedCounter target={99} suffix="٪ پیروزی" />
            </p>
            <p className="mt-0.5 text-[11px] leading-4 text-slate-300">
              در مناقصات سامانه ستاد خوزستان
            </p>
          </div>
          <div className="border-l border-white/10 py-3 pl-3">
            <p className="text-[14px] font-black text-white tabular-nums">
              دکل‌های ۲۰۱ تا ۲۰۸
            </p>
            <p className="mt-0.5 text-[11px] leading-4 text-slate-300">
              اکتشافات نفت، نفت کیش و کریت کمپ
            </p>
          </div>
          <div className="py-3 pr-3">
            <p className="text-[14px] font-black text-white">ماف پارس و اتکا</p>
            <p className="mt-0.5 text-[11px] leading-4 text-slate-300">
              تأمین روزانه هایپراستار و زنجیره‌ای‌ها
            </p>
          </div>
        </div>
      </section>

      {/* 2. FOUR CORE CAPABILITIES — SWIPEABLE 3:4 PORTRAIT EDITORIAL CARDS */}
      <section aria-labelledby="mobile-capabilities-heading" className="space-y-4">
        <div className="flex items-end justify-between gap-3 px-4">
          <div>
            <p className="text-xs font-semibold text-[#059669] dark:text-emerald-400">
              زنجیره واقعی تأمین در اهواز
            </p>
            <h2
              id="mobile-capabilities-heading"
              className="mt-1 text-[22px] font-black leading-[1.38] text-[#0A2540] dark:text-white"
            >
              چهار کاری که هر روز دقیق انجام می‌دهیم
            </h2>
          </div>
          <a
            href={PAGE_PATHS.facilities}
            onClick={(e) => go(e, 'facilities')}
            className="text-xs font-bold text-[#0A2540] dark:text-[#F59E0B] whitespace-nowrap shrink-0"
          >
            همه خدمات
          </a>
        </div>

        {/* Snap Horizontal Carousel with Full Descriptions Below Each Portrait Image */}
        <div className="no-scrollbar flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-2">
          {MOBILE_CAPABILITIES.map((cap) => (
            <article
              key={cap.index}
              className="w-[84vw] max-w-[330px] shrink-0 snap-center overflow-hidden rounded-2xl border border-slate-200/90 bg-white dark:border-slate-800 dark:bg-[#111827]"
            >
              <div className="relative aspect-[4/4.4] w-full overflow-hidden bg-[#070B14]">
                <SafeImage
                  src={cap.image}
                  alt={cap.alt}
                  width={600}
                  height={660}
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#070B14]/92 via-[#070B14]/20 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <p className="text-[11px] font-semibold text-amber-300 tabular-nums">
                    {cap.index} / {cap.kicker}
                  </p>
                  <h3 className="mt-1 text-lg font-black leading-snug text-white">
                    {cap.title}
                  </h3>
                </div>
              </div>
              <div className="p-4">
                <p className="text-[15px] leading-[1.85] text-slate-700 dark:text-slate-200">
                  {cap.description}
                </p>
              </div>
            </article>
          ))}
        </div>
        <p className="px-4 text-xs text-slate-500 dark:text-slate-400">
          برای دیدن همه ۴ بخش، کارت‌ها را به چپ و راست بکشید.
        </p>
      </section>

      {/* 3. SMALL ORDERS VS BIG CONTRACTS — DEDICATED MOBILE SWITCHER */}
      <section
        aria-labelledby="mobile-scale-heading"
        className="bg-[#070B14] px-4 py-10 text-white"
      >
        <p className="text-xs font-semibold text-[#F59E0B]">
          کوچک و چابک، اما دقیق و قابل اتکا
        </p>
        <h2
          id="mobile-scale-heading"
          className="mt-2 text-[22px] font-black leading-[1.38] text-white"
        >
          کارهای کوچک را جدی می‌گیریم؛ برای همین قراردادهای بزرگ را حفظ کرده‌ایم
        </h2>
        <p className="mt-3 text-[15px] leading-[1.9] text-slate-200">
          لازم نیست حتماً یک مناقصه میلیاردی داشته باشید تا سریع جواب بگیرید. ساختار
          جمع‌وجور ما در خیابان نجم‌السادات اهواز طوری چیده شده که یک سفارش ۳ قلمی فوری
          به اندازه تأمین هفتگی دکل ۲۰۸ پیگیری شود.
        </p>

        {/* Full-width 2-Column Mobile Segmented Control */}
        <div
          className="mt-6 grid grid-cols-2 gap-1.5 rounded-2xl bg-white/10 p-1.5"
          role="tablist"
          aria-label="مقایسه سفارش خرد و عمده"
        >
          {[
            { id: 'small' as const, label: 'سفارش خرد و فوری' },
            { id: 'large' as const, label: 'عمده، دکل و ستاد' },
          ].map((tab) => {
            const active = scaleMode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setScaleMode(tab.id)}
                className={`relative min-h-11 rounded-xl px-3 py-2 text-xs font-extrabold transition-colors ${
                  active ? 'text-[#070B14]' : 'text-slate-200'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="mobile-scale-pill"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-xl bg-[#F59E0B]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Vertical Portrait Card for Selected Scale */}
        <div className="mt-5 overflow-hidden rounded-2xl border border-white/10 bg-[#0E1629]">
          <div className="relative aspect-[4/3.6] w-full overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={`m-scale-img-${scaleMode}`}
                initial={{ opacity: 0.2, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.2 }}
                transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
                className="absolute inset-0"
              >
                <SafeImage
                  src={
                    scaleMode === 'small'
                      ? MOBILE_MEDIA_ASSETS.contactHub
                      : MOBILE_MEDIA_ASSETS.oilRigCold
                  }
                  alt={
                    scaleMode === 'small'
                      ? 'وانت یخچالی ملکی ویژه سفارش‌های خرد و ارسال سریع درون‌شهری اهواز'
                      : 'کامیونت ۵ تن ایسوزو یخچالی ملکی در مسیر دکل‌های نفتی خوزستان'
                  }
                  width={640}
                  height={576}
                  className="h-full w-full object-cover"
                />
              </motion.div>
            </AnimatePresence>
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0E1629] via-[#0E1629]/25 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-4">
              <p className="text-xs font-semibold text-amber-300">
                {scaleMode === 'small'
                  ? 'ناوگان سریع درون‌شهری و اورژانسی'
                  : 'ناوگان سنگین بین‌شهری و بیابانی'}
              </p>
              <p className="mt-0.5 text-base font-black text-white">
                {scaleMode === 'small'
                  ? 'وانت پراید یخچالی + کارگاه پلاک ۸۰'
                  : 'کامیونت ۵ تن ایسوزو یخچالی ملکی'}
              </p>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`m-scale-txt-${scaleMode}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
              className="space-y-3 p-4"
            >
              {scaleMode === 'small' ? (
                <>
                  <p className="text-[15px] font-bold leading-7 text-white">
                    شارژ سریع فروشگاه، کسری آشپزخانه یا ارسال اورژانسی دکل
                  </p>
                  <p className="text-[15px] leading-[1.85] text-slate-200">
                    با وانت پراید یخچالی ملکی، نیازی نیست منتظر پر شدن ظرفیت کامیون بمانید.
                    اقلام سورت‌شده پلاک ۸۰ یا کسری پروتئین و قهوه همان روز در اهواز و حومه
                    تحویل داده می‌شود.
                  </p>
                  <p className="pt-1 text-xs font-medium text-emerald-400">
                    پاسخ قیمت زیر ۳۰ دقیقه · فاکتور رسمی سامانه مودیان · تحویل درب رمپ یا کمپ
                  </p>
                </>
              ) : (
                <>
                  <p className="text-[15px] font-bold leading-7 text-white">
                    تأمین کامل سبد غذایی دکل‌ها، کمپ‌ها و مناقصات سامانه ستاد
                  </p>
                  <p className="text-[15px] leading-[1.85] text-slate-200">
                    کامیونت ۵ تن ایسوزو یخچالی نوسازی‌شده به‌همراه انبار پشتیبانی کالاهای
                    خشک (ملک ویلایی مجاور پلاک ۸۱)، بارهای سنگین بین‌شهری به دزفول،
                    ماهشهر، رامهرمز و سایت‌های حفاری را با زنجیره سرد تضمین‌شده جابه‌جا می‌کند.
                  </p>
                  <p className="pt-1 text-xs font-medium text-emerald-400">
                    ۹۹٪ برد مناقصات ستاد · تسلط حقوقی مدیریت · تأمین هم‌زمان نیرو و کالا
                  </p>
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 4. DAILY OPERATIONS MOBILE STORY TIMELINE */}
      <section aria-labelledby="mobile-timeline-heading" className="px-4">
        <div className="overflow-hidden rounded-3xl bg-[#070B14] text-white">
          {/* 4-segment Story Progress Indicators */}
          <div className="grid grid-cols-4 gap-1.5 px-4 pt-4">
            {OPERATIONAL_TIMELINE.map((step, idx) => (
              <button
                key={step.id}
                type="button"
                aria-label={`مرحله ${step.number}: ${step.title}`}
                onClick={() => setTimelineIdx(idx)}
                className="h-1.5 overflow-hidden rounded-full bg-white/15"
              >
                {idx < timelineIdx && <div className="h-full w-full bg-[#F59E0B]" />}
                {idx === timelineIdx && (
                  <motion.div
                    key={`m-prog-${timelineIdx}-${isPlaying}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: isPlaying ? 1 : 0.4 }}
                    transition={{ duration: isPlaying ? 6.5 : 0.3, ease: 'linear' }}
                    style={{ transformOrigin: '100% 50%' }}
                    className="h-full w-full bg-[#F59E0B]"
                  />
                )}
              </button>
            ))}
          </div>

          {/* Header & Touch Controls */}
          <div className="flex items-center justify-between px-4 py-3">
            <h2
              id="mobile-timeline-heading"
              className="text-xs font-bold text-amber-300"
            >
              روال یک روز واقعی در اهواز · مرحله {currentStep.number} از ۰۴
            </h2>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                aria-label={isPlaying ? 'توقف' : 'پخش'}
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white"
              >
                {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              </button>
              <button
                type="button"
                onClick={() =>
                  setTimelineIdx((p) =>
                    p === 0 ? OPERATIONAL_TIMELINE.length - 1 : p - 1
                  )
                }
                aria-label="مرحله قبلی"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setTimelineIdx((p) =>
                    p === OPERATIONAL_TIMELINE.length - 1 ? 0 : p + 1
                  )
                }
                aria-label="مرحله بعدی"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Portrait Visual Stage */}
          <div className="relative aspect-[4/3.6] w-full overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep.id}
                initial={{ opacity: 0.2, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.2 }}
                transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
                className="absolute inset-0"
              >
                <SafeImage
                  src={TIMELINE_MOBILE_IMAGES[timelineIdx]}
                  alt={currentStep.title}
                  width={640}
                  height={576}
                  className="h-full w-full object-cover"
                />
              </motion.div>
            </AnimatePresence>
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-[#070B14]/35 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-4">
              <p className="text-xs font-semibold text-amber-300 tabular-nums">
                {currentStep.timeWindow} · {currentStep.location}
              </p>
              <h3 className="mt-1 text-xl font-black leading-snug text-white">
                {currentStep.title}
              </h3>
            </div>
          </div>

          {/* Full Step Details & All 4 Step Selectors */}
          <div className="space-y-4 p-4">
            <p className="text-[15px] leading-[1.9] text-slate-200">
              {currentStep.detail}
            </p>
            <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5">
              <p className="text-[11px] text-slate-400">کنترل کیفی این مرحله</p>
              <p className="mt-1 text-[14px] font-bold leading-7 text-emerald-400">
                {currentStep.checkpoint}
              </p>
            </div>

            <div className="space-y-1.5 border-t border-white/10 pt-3">
              {OPERATIONAL_TIMELINE.map((step, idx) => {
                const active = idx === timelineIdx;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => setTimelineIdx(idx)}
                    className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-right transition-colors ${
                      active
                        ? 'bg-white/12 font-bold text-white'
                        : 'text-slate-300 active:bg-white/5'
                    }`}
                  >
                    <span className="flex items-center gap-2 text-xs">
                      <span className="font-mono text-[#F59E0B]">{step.number}</span>
                      <span>{step.title}</span>
                    </span>
                    <span className="text-[11px] text-slate-400 tabular-nums shrink-0">
                      {step.timeWindow}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. ALL 4 EMPLOYER STORIES — COMPLETE UNABRIDGED MOBILE MAGAZINE CARDS */}
      <section aria-labelledby="mobile-employers-heading" className="space-y-5 px-4">
        <div>
          <p className="text-xs font-semibold text-[#059669] dark:text-emerald-400">
            کارفرمایان و حوزه‌های واقعی همکاری ما در خوزستان
          </p>
          <h2
            id="mobile-employers-heading"
            className="mt-1.5 text-[22px] font-black leading-[1.38] text-[#0A2540] dark:text-white"
          >
            با چه مجموعه‌هایی کار می‌کنیم و دقیقاً چه باری از دوششان برمی‌داریم؟
          </h2>
          <p className="mt-2.5 text-[15px] leading-[1.85] text-slate-600 dark:text-slate-300">
            توضیح واقعی و بدون اغراق از همکاری روزانه ما با فروشگاه‌های زنجیره‌ای،
            دکل‌های نفتی، مراکز دولتی سامانه ستاد و مجموعه‌های پشتیبانی جنوب غرب.
          </p>
        </div>

        <div className="space-y-6">
          {EMPLOYER_STORIES.map((story) => (
            <article
              key={story.id}
              className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white dark:border-slate-800 dark:bg-[#111827]"
            >
              <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#070B14]">
                <SafeImage
                  src={story.image}
                  alt={story.imageAlt}
                  width={800}
                  height={550}
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#070B14]/94 via-[#070B14]/35 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <p className="text-[11px] font-semibold text-amber-300 tabular-nums">
                    {story.index} / {story.sectorLabel} · {story.regionLabel}
                  </p>
                  <h3 className="mt-1 text-lg font-black leading-snug text-white">
                    {story.title}
                  </h3>
                </div>
              </div>

              <div className="space-y-3.5 p-4">
                <p className="text-[15px] font-bold leading-7 text-[#0A2540] dark:text-slate-100">
                  {story.subtitle}
                </p>
                <p className="text-[15px] leading-[1.9] text-slate-700 dark:text-slate-200">
                  {story.leadStory}
                </p>
                <p className="border-t border-slate-200/80 pt-3.5 text-[15px] leading-[1.9] text-slate-700 dark:border-slate-800 dark:text-slate-200">
                  {story.deepDetail}
                </p>
                <ul className="space-y-2 pt-1 text-[14px] leading-7 text-slate-700 dark:text-slate-300">
                  {story.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-[#059669] dark:bg-emerald-400"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex items-center justify-between gap-2 border-t border-slate-200/80 pt-3.5 text-xs dark:border-slate-800">
                  <span className="text-slate-500 dark:text-slate-400">
                    {story.cadenceNote}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <a
          href={PAGE_PATHS['track-record']}
          onClick={(e) => go(e, 'track-record')}
          className="flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[#0A2540] px-5 py-3 text-sm font-bold text-white dark:bg-[#F59E0B] dark:text-[#070B14]"
        >
          <span>مشاهده فهرست کامل ۲۱ سابقه اجرایی</span>
          <ArrowLeft className="h-4 w-4" />
        </a>
      </section>

      {/* 6. NAJM-OL-SADAT PHYSICAL BLOCK EXPLORER (MOBILE NATIVE) */}
      <section aria-labelledby="mobile-hub-heading" className="px-4">
        <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white dark:border-slate-800 dark:bg-[#111827]">
          <div className="p-4 pb-3">
            <p className="text-xs font-semibold text-[#059669] dark:text-emerald-400">
              خیابان نجم‌السادات اهواز · روبه‌روی نمایشگاه بین‌المللی
            </p>
            <h2
              id="mobile-hub-heading"
              className="mt-1.5 text-xl font-black leading-snug text-[#0A2540] dark:text-white"
            >
              همجواری پلاک ۸۰ و ۸۱؛ راز سرعت تحویل ما در اهواز
            </h2>
            <p className="mt-2 text-[15px] leading-[1.85] text-slate-600 dark:text-slate-300">
              دفتر مرکزی و انبار اصلی در پلاک ۸۱، انبار کالاهای خشک در ملک ویلایی مجاور، و
              کارگاه سورتینگ دقیقاً روبه‌روی آن‌ها در پلاک ۸۰ قرار دارد.
            </p>
          </div>

          {/* Scrollable Selector Chips */}
          <div
            className="no-scrollbar flex gap-2 overflow-x-auto px-4 pb-3"
            role="tablist"
            aria-label="واحدهای هاب نجم‌السادات"
          >
            {FACILITIES_AND_FLEET.map((item) => {
              const active = item.id === selectedFacilityId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedFacilityId(item.id)}
                  className={`min-h-10 shrink-0 rounded-xl px-3.5 py-2 text-xs font-bold transition-colors ${
                    active
                      ? 'bg-[#070B14] text-[#F59E0B] dark:bg-[#F59E0B] dark:text-[#070B14]'
                      : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {item.code}
                </button>
              );
            })}
          </div>

          {/* Active Unit Portrait Preview + Complete Specs */}
          <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#070B14]">
            <SafeImage
              src={
                FACILITY_MOBILE_IMAGES[activeFacility.id] ??
                MOBILE_MEDIA_ASSETS.sortingHub
              }
              alt={activeFacility.title}
              width={720}
              height={495}
              className="h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#070B14]/92 via-[#070B14]/25 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-4 text-white">
              <p className="text-xs font-semibold text-[#F59E0B]">
                {activeFacility.code}
              </p>
              <h3 className="mt-0.5 text-lg font-black leading-snug">
                {activeFacility.title}
              </h3>
            </div>
          </div>

          <div className="space-y-3.5 p-4">
            <p className="text-xs font-medium leading-6 text-slate-500 dark:text-slate-400">
              {activeFacility.address}
            </p>
            <p className="text-[15px] leading-[1.85] text-slate-700 dark:text-slate-200">
              {activeFacility.summary}
            </p>
            <ul className="space-y-2 border-t border-slate-200/80 pt-3.5 text-[14px] leading-7 text-slate-700 dark:border-slate-800 dark:text-slate-300">
              {activeFacility.specs.map((spec) => (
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
        </div>
      </section>

      {/* 7. MOBILE FAQ ACCORDION (Matches FAQPage Schema.org JSON-LD) */}
      <section aria-labelledby="mobile-faq-heading" className="space-y-4 px-4">
        <div>
          <p className="text-xs font-semibold text-[#059669] dark:text-emerald-400">
            پاسخ شفاف به سوالات پرتکرار
          </p>
          <h2
            id="mobile-faq-heading"
            className="mt-1 text-[22px] font-black leading-snug text-[#0A2540] dark:text-white"
          >
            سوالات متداول کارفرمایان خوزستان
          </h2>
        </div>

        <div className="divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-[#111827]">
          {SEO_FAQS.map((faq, idx) => {
            const isOpen = openFaqId === faq.id;
            return (
              <article key={faq.id} className="px-4 py-4">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                    className="flex min-h-11 w-full items-start justify-between gap-3 text-right"
                  >
                    <span className="space-y-1">
                      <span className="block text-[11px] font-semibold text-[#059669] dark:text-emerald-400">
                        {String(idx + 1).padStart(2, '0')} / {faq.category}
                      </span>
                      <span className="block text-[15px] font-extrabold leading-7 text-[#0A2540] dark:text-slate-100">
                        {faq.question}
                      </span>
                    </span>
                    <ChevronDown
                      className={`mt-1 h-5 w-5 shrink-0 text-slate-400 transition-transform ${
                        isOpen ? 'rotate-180 text-[#F59E0B]' : ''
                      }`}
                    />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                      className="overflow-hidden"
                    >
                      <p className="pt-3 text-[15px] leading-[1.9] text-slate-700 dark:text-slate-200">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            );
          })}
        </div>
      </section>

      {/* 8. MOBILE DIRECT CALL & LEGAL FOOTPRINT CARD */}
      <section className="px-4 pb-4">
        <div className="overflow-hidden rounded-3xl bg-[#070B14] p-5 text-white">
          <p className="text-xs font-semibold text-[#F59E0B]">
            مستقیم و بدون واسطه در اهواز
          </p>
          <h2 className="mt-1.5 text-xl font-black leading-snug text-white">
            آماده پاسخ‌گویی به سفارش‌های فوری و قراردادهای شما هستیم
          </h2>
          <p className="mt-2.5 text-[15px] leading-[1.85] text-slate-200">
            {COMPANY_LEGAL.fullName} — شماره ثبت {COMPANY_LEGAL.registrationNumber} اهواز ·
            شناسه ملی {COMPANY_LEGAL.nationalId}
          </p>
          <address className="mt-3 text-xs leading-6 not-italic text-slate-400">
            {COMPANY_LEGAL.hqAddress} (کارگاه سورتینگ: پلاک ۸۰)
          </address>

          <div className="mt-5 flex flex-col gap-2.5">
            <a
              href={`tel:${COMPANY_LEGAL.directPhone}`}
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#F59E0B] px-5 py-3 text-sm font-black text-[#070B14]"
            >
              <PhoneCall className="h-4 w-4" />
              <span>تماس مستقیم:</span>
              <span dir="ltr" className="font-mono tabular-nums">
                {COMPANY_LEGAL.directPhone}
              </span>
            </a>
            <a
              href={PAGE_PATHS.contact}
              onClick={(e) => go(e, 'contact')}
              className="flex min-h-11 w-full items-center justify-center rounded-xl border border-white/20 bg-white/5 px-5 py-2.5 text-xs font-bold text-white"
            >
              کروکی دسترسی و فرم درخواست تماس
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { MEDIA_ASSETS, OPERATIONAL_TIMELINE } from '../data/companyData';
import { EASE_OUT_EXPO, SpotlightCard } from './MotionPrimitives';
import { SafeImage } from './SafeImage';

const STAGE_IMAGES = [
  MEDIA_ASSETS.dawnMarketProduce,
  MEDIA_ASSETS.workshopSortingHygiene,
  MEDIA_ASSETS.heroColdLogistics,
  MEDIA_ASSETS.desertRigSupply,
];

const STAGE_ALTS = [
  'خرید مستقیم سحرگاهی میوه، تره‌بار و مواد غذایی از میدان تره‌بار اهواز',
  'شستشو، سورتینگ مکانیزه و وکیوم بهداشتی در کارگاه پلاک ۸۰ خیابان نجم‌السادات اهواز',
  'بارگیری اقلام غذایی با زنجیره سرد در ناوگان یخچالی ملکی امیر پرتو سازگار اهواز',
  'تحویل بار سرد با کامیونت ۵ تن ایسوزو یخچالی به دکل‌های حفاری و هایپرمارکت‌های خوزستان',
];

const AUTO_DURATION_MS = 6500;

export function DailyOperationsTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const current = OPERATIONAL_TIMELINE[activeIndex];
  const currentImage = STAGE_IMAGES[activeIndex];
  const currentAlt = STAGE_ALTS[activeIndex] ?? current.title;

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) =>
        prev === OPERATIONAL_TIMELINE.length - 1 ? 0 : prev + 1
      );
    }, AUTO_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [isPlaying, activeIndex]);

  const handleSelect = (idx: number) => {
    setActiveIndex(idx);
  };

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? OPERATIONAL_TIMELINE.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === OPERATIONAL_TIMELINE.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <SpotlightCard className="rounded-2xl bg-[#070B14] text-white sm:rounded-3xl">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Photographic Stage (7 cols) */}
        <div className="relative aspect-[16/11] w-full overflow-hidden sm:aspect-auto sm:min-h-[420px] lg:col-span-7 lg:min-h-[540px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0.15, scale: 1.07 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.15, scale: 0.98 }}
              transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
              className="absolute inset-0"
            >
              <SafeImage
                src={currentImage}
                alt={currentAlt}
                fallbackTitle={current.title}
                width={1024}
                height={768}
                className="h-full w-full object-cover"
              />
            </motion.div>
          </AnimatePresence>

          {/* Measured gradient scrim */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-[#070B14]/45 to-transparent"
          />

          {/* Auto-play progress bar */}
          <div className="absolute inset-x-0 top-0 h-[3px] bg-white/10">
            {isPlaying ? (
              <motion.div
                key={`progress-${activeIndex}`}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: AUTO_DURATION_MS / 1000,
                  ease: 'linear',
                }}
                style={{ transformOrigin: '100% 50%' }}
                className="h-full w-full bg-[#F59E0B]"
              />
            ) : (
              <div className="h-full w-1/3 bg-[#F59E0B]/50" />
            )}
          </div>

          {/* Bottom Photographic Caption */}
          <div className="absolute inset-x-0 bottom-0 p-4 sm:p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={`caption-${current.id}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.32, ease: EASE_OUT_EXPO }}
              >
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-amber-300 tabular-nums">
                  <span>مرحله {current.number} از ۰۴</span>
                  <span aria-hidden="true">/</span>
                  <time>{current.timeWindow}</time>
                  <span aria-hidden="true">/</span>
                  <span className="text-slate-200">{current.location}</span>
                </div>
                <p className="mt-1.5 max-w-xl text-base font-bold leading-relaxed text-white sm:mt-2 sm:text-xl sm:leading-snug">
                  «{current.caption}»
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Interactive Editorial Controls (5 cols) */}
        <div className="relative z-10 flex flex-col justify-between p-5 sm:p-8 lg:col-span-5 lg:p-10">
          <div>
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-xs font-semibold text-amber-300 sm:text-slate-400">
                روال یک روز واقعی در اهواز
              </h2>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsPlaying((prev) => !prev)}
                  aria-label={isPlaying ? 'توقف پخش خودکار' : 'شروع پخش خودکار'}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-slate-200 transition-colors hover:bg-white/10"
                >
                  {isPlaying ? (
                    <Pause className="h-3.5 w-3.5" />
                  ) : (
                    <Play className="h-3.5 w-3.5" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="مرحله قبلی"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-slate-200 transition-colors hover:bg-white/10"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="مرحله بعدی"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-slate-200 transition-colors hover:bg-white/10"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={`body-${current.id}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
              >
                <h3 className="mt-4 text-xl font-black leading-snug text-white sm:text-3xl">
                  {current.title}
                </h3>
                <p className="mt-3 text-[15px] leading-8 text-slate-200 sm:text-sm sm:leading-7 sm:text-slate-300">
                  {current.detail}
                </p>

                <div className="mt-5 border-t border-white/10 pt-4">
                  <p className="text-xs text-slate-400">کنترل کیفی این مرحله</p>
                  <p className="mt-1 text-sm font-semibold leading-7 text-emerald-400">
                    {current.checkpoint}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Step List Navigation — ALL labels and time windows visible on mobile & desktop */}
          <div
            className="mt-7 space-y-2 border-t border-white/10 pt-5 sm:mt-8 sm:space-y-1.5"
            role="tablist"
            aria-label="انتخاب مرحله کاری"
          >
            {OPERATIONAL_TIMELINE.map((step, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={step.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelect(idx)}
                  className={`relative flex w-full flex-col gap-1 rounded-xl px-3.5 py-3 text-right transition-colors sm:flex-row sm:items-center sm:justify-between sm:py-2.5 ${
                    active
                      ? 'font-bold text-white'
                      : 'text-slate-300 hover:text-white sm:text-slate-400 sm:hover:text-slate-200'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="timeline-active-bg"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-xl bg-white/12"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2.5 text-[13px] sm:text-xs">
                    <span
                      className={`font-mono tabular-nums ${
                        active ? 'text-[#F59E0B]' : 'text-slate-500'
                      }`}
                    >
                      {step.number}
                    </span>
                    <span>{step.title}</span>
                  </span>
                  <span className="relative z-10 pr-6 text-[11px] text-slate-400 tabular-nums sm:pr-0">
                    {step.timeWindow}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </SpotlightCard>
  );
}

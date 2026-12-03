import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  FACILITIES_AND_FLEET,
  FacilityItem,
  MEDIA_ASSETS,
} from '../data/companyData';
import { PAGE_PATHS } from '../data/seoData';
import { EASE_OUT_EXPO } from './MotionPrimitives';
import { SafeImage } from './SafeImage';

interface NajmBlockSchematicProps {
  onContactClick?: () => void;
}

const FACILITY_MEDIA: Record<string, { src: string; alt: string }> = {
  'plaque-81': {
    src: MEDIA_ASSETS.heroColdLogistics,
    alt: 'دفتر مرکزی و انبار مواد غذایی امیر پرتو سازگار در پلاک ۸۱ خیابان نجم‌السادات اهواز',
  },
  'plaque-80': {
    src: MEDIA_ASSETS.workshopSortingHygiene,
    alt: 'کارگاه مکانیزه سورتینگ، شستشو و وکیوم بهداشتی پلاک ۸۰ خیابان نجم‌السادات اهواز',
  },
  'villa-warehouse': {
    src: MEDIA_ASSETS.clientInstitutionalKitchen,
    alt: 'انبار مستقل کالاهای خشک، برنج، روغن و حبوبات مجاور پلاک ۸۱ در اهواز',
  },
  'isuzu-5t': {
    src: MEDIA_ASSETS.desertRigSupply,
    alt: 'کامیونت ۵ تن ایسوزو یخچالی ملکی شرکت در مسیر دکل‌های نفتی و شهرهای خوزستان',
  },
  'pride-reefer': {
    src: MEDIA_ASSETS.heroColdLogistics,
    alt: 'وانت پراید یخچالی ملکی ویژه سفارش‌های خرد و ارسال سریع درون‌شهری اهواز',
  },
};

export function NajmBlockSchematic({ onContactClick }: NajmBlockSchematicProps) {
  const [selectedId, setSelectedId] = useState<string>('plaque-80');
  const activeItem: FacilityItem =
    FACILITIES_AND_FLEET.find((item) => item.id === selectedId) ??
    FACILITIES_AND_FLEET[0];

  const isSelected = (id: string) => selectedId === id;
  const activeMedia =
    FACILITY_MEDIA[activeItem.id] ?? FACILITY_MEDIA['plaque-80'];

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white dark:border-slate-800 dark:bg-[#111827] sm:rounded-3xl">
      {/* Header Row */}
      <div className="flex flex-col gap-5 border-b border-slate-200/80 p-5 sm:p-8 lg:flex-row lg:items-end lg:justify-between dark:border-slate-800">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-[#059669] dark:text-emerald-400">
            مرکز واقعی عملیات ما در اهواز · خیابان نجم‌السادات، روبه‌روی نمایشگاه بین‌المللی
          </p>
          <h2 className="mt-2 text-2xl font-black leading-snug text-[#0A2540] dark:text-slate-50 sm:text-3xl">
            همجواری پلاک ۸۰ و ۸۱؛ راز سرعت تحویل ما در اهواز
          </h2>
          <p className="mt-2.5 text-[15px] leading-8 text-slate-600 dark:text-slate-300 sm:text-sm sm:leading-7 sm:dark:text-slate-400">
            به‌جای پراکنده بودن انبار و دفتر در چند نقطه شهر، دفتر مرکزی و انبار اصلی در
            پلاک ۸۱، انبار کالاهای خشک در ملک ویلایی مجاور، و کارگاه شستشو و بسته‌بندی
            دقیقاً روبه‌روی آن‌ها در پلاک ۸۰ قرار گرفته است.
          </p>
        </div>

        {/* Selector Tabs — clean wrapping grid on mobile, inline flex on desktop */}
        <div
          className="grid w-full grid-cols-2 gap-1.5 rounded-2xl bg-slate-100 p-1.5 dark:bg-slate-900 sm:flex sm:w-auto sm:flex-wrap lg:shrink-0"
          role="tablist"
          aria-label="انتخاب بخش‌های هاب نجم‌السادات"
        >
          {FACILITIES_AND_FLEET.map((item, idx) => {
            const active = isSelected(item.id);
            const isLastOdd = idx === FACILITIES_AND_FLEET.length - 1;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedId(item.id)}
                className={`relative min-h-10 rounded-xl px-3 py-2 text-xs font-bold transition-colors ${
                  isLastOdd ? 'col-span-2 sm:col-span-1' : ''
                } ${
                  active
                    ? 'text-[#F59E0B] dark:text-[#070B14]'
                    : 'text-slate-700 hover:text-[#0A2540] dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="najm-selector-pill"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-xl bg-[#070B14] dark:bg-[#F59E0B]"
                  />
                )}
                <span className="relative z-10">{item.code}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split: Mobile Spatial Block Map + Desktop SVG Blueprint | Visual Inspection Panel */}
      <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
        {/* Left/Right Spatial Column (7 cols) */}
        <div className="flex flex-col justify-between bg-[#070B14] p-4 sm:p-7 lg:col-span-7">
          {/* MOBILE SPATIAL HUB MAP (legible large Persian text on phones < 768px) */}
          <div className="space-y-3 md:hidden" aria-label="نقشه موبایل بلوک نجم‌السادات اهواز">
            <p className="text-center text-xs font-medium text-slate-400">
              سمت بلوار نمایشگاه بین‌المللی اهواز
            </p>

            {/* North side: Plaque 81 & Adjacent Villa */}
            <div className="grid grid-cols-1 gap-2.5 xs:grid-cols-2">
              <button
                type="button"
                onClick={() => setSelectedId('plaque-81')}
                className={`rounded-xl border p-3.5 text-right transition-colors ${
                  isSelected('plaque-81')
                    ? 'border-[#F59E0B] bg-[#1E3A5F]'
                    : 'border-slate-700 bg-[#0F172A]'
                }`}
              >
                <span className="block font-mono text-[11px] font-bold text-[#F59E0B]">
                  پلاک ۸۱ · دفتر و انبار
                </span>
                <span className="mt-1 block text-sm font-extrabold text-white">
                  دفتر مرکزی و انبار مواد غذایی
                </span>
                <span className="mt-1 block text-xs leading-6 text-slate-300">
                  هماهنگی کارفرما، مالی و انبار دریافت بار تازه
                </span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedId('villa-warehouse')}
                className={`rounded-xl border p-3.5 text-right transition-colors ${
                  isSelected('villa-warehouse')
                    ? 'border-[#F59E0B] bg-[#1E3A5F]'
                    : 'border-slate-700 bg-[#0F172A]'
                }`}
              >
                <span className="block font-mono text-[11px] font-bold text-slate-300">
                  ملک ویلایی مجاور پلاک ۸۱
                </span>
                <span className="mt-1 block text-sm font-extrabold text-white">
                  انبار مستقل کالاهای خشک
                </span>
                <span className="mt-1 block text-xs leading-6 text-slate-300">
                  ذخیره برنج، روغن، حبوبات، قهوه و کارتن
                </span>
              </button>
            </div>

            {/* Middle street loading corridor with 2 owned vehicles */}
            <div className="rounded-xl border border-dashed border-slate-700 bg-[#111827] p-3">
              <p className="text-center text-xs font-semibold text-slate-300">
                خیابان نجم‌السادات — محور بارگیری مستقیم بین دو پلاک
              </p>
              <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setSelectedId('isuzu-5t')}
                  className={`rounded-lg border px-3 py-2.5 text-right transition-colors ${
                    isSelected('isuzu-5t')
                      ? 'border-white bg-[#F59E0B] text-[#070B14]'
                      : 'border-slate-600 bg-[#1E293B] text-white'
                  }`}
                >
                  <span className="block text-xs font-extrabold">
                    کامیونت ۵ تن ایسوزو یخچالی (ملکی)
                  </span>
                  <span
                    className={`mt-0.5 block text-[11px] ${
                      isSelected('isuzu-5t') ? 'text-[#070B14]/80' : 'text-slate-300'
                    }`}
                  >
                    خطوط دکل‌ها و ارسال‌های بین‌شهری خوزستان
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedId('pride-reefer')}
                  className={`rounded-lg border px-3 py-2.5 text-right transition-colors ${
                    isSelected('pride-reefer')
                      ? 'border-white bg-[#F59E0B] text-[#070B14]'
                      : 'border-slate-600 bg-[#1E293B] text-white'
                  }`}
                >
                  <span className="block text-xs font-extrabold">
                    وانت پراید یخچالی (ملکی)
                  </span>
                  <span
                    className={`mt-0.5 block text-[11px] ${
                      isSelected('pride-reefer') ? 'text-[#070B14]/80' : 'text-slate-300'
                    }`}
                  >
                    توزیع سریع درون‌شهری اهواز و سفارش‌های خرد
                  </span>
                </button>
              </div>
            </div>

            {/* South side: Plaque 80 Sorting Workshop */}
            <button
              type="button"
              onClick={() => setSelectedId('plaque-80')}
              className={`w-full rounded-xl border p-3.5 text-right transition-colors ${
                isSelected('plaque-80')
                  ? 'border-[#10B981] bg-[#065F46]'
                  : 'border-slate-700 bg-[#0F172A]'
              }`}
            >
              <span className="block font-mono text-[11px] font-bold text-emerald-300">
                پلاک ۸۰ · دقیقاً روبه‌روی دفتر مرکزی
              </span>
              <span className="mt-1 block text-sm font-extrabold text-white">
                کارگاه مکانیزه سورتینگ و بسته‌بندی بهداشتی
              </span>
              <span className="mt-1 block text-xs leading-6 text-emerald-100/90">
                خط شستشو، دستچین، وکیوم و لیبل کنترل کیفیت برای فروشگاه‌ها و دکل‌ها
              </span>
            </button>
          </div>

          {/* DESKTOP / TABLET INTERACTIVE SVG BLUEPRINT */}
          <svg
            viewBox="0 0 640 360"
            className="hidden h-full min-h-[270px] w-full select-none md:block"
            role="img"
            aria-label="شماتیک خیابان نجم‌السادات اهواز، پلاک‌های ۸۰ و ۸۱ و ناوگان یخچالی"
          >
            <defs>
              <pattern
                id="darkBlueprintGrid"
                width="24"
                height="24"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 24 0 L 0 0 0 24"
                  fill="none"
                  stroke="#1E293B"
                  strokeWidth="0.7"
                />
              </pattern>
            </defs>
            <rect width="640" height="360" rx="10" fill="url(#darkBlueprintGrid)" />

            <text
              x="320"
              y="24"
              textAnchor="middle"
              fill="#94A3B8"
              fontSize="11"
              fontWeight="500"
            >
              سمت بلوار نمایشگاه بین‌المللی اهواز
            </text>

            {/* Plaque 81 */}
            <motion.g
              whileHover={{ y: -2 }}
              transition={{ duration: 0.18 }}
              onClick={() => setSelectedId('plaque-81')}
              className="cursor-pointer"
            >
              <rect
                x="328"
                y="40"
                width="276"
                height="96"
                rx="10"
                fill={isSelected('plaque-81') ? '#1E3A5F' : '#0F172A'}
                stroke={isSelected('plaque-81') ? '#F59E0B' : '#334155'}
                strokeWidth={isSelected('plaque-81') ? '2.5' : '1.4'}
              />
              <text
                x="584"
                y="72"
                textAnchor="end"
                fill="#FFFFFF"
                fontSize="14"
                fontWeight="800"
              >
                پلاک ۸۱ · دفتر مرکزی و انبار مواد غذایی
              </text>
              <text x="584" y="96" textAnchor="end" fill="#CBD5E1" fontSize="11">
                هماهنگی کارفرما، مالی و انبار دریافت بار تازه
              </text>
              <text
                x="584"
                y="118"
                textAnchor="end"
                fill={isSelected('plaque-81') ? '#F59E0B' : '#64748B'}
                fontFamily="IBM Plex Mono, monospace"
                fontSize="10"
              >
                NO. 81 · HQ & COLD INTAKE
              </text>
            </motion.g>

            {/* Adjacent Villa */}
            <motion.g
              whileHover={{ y: -2 }}
              transition={{ duration: 0.18 }}
              onClick={() => setSelectedId('villa-warehouse')}
              className="cursor-pointer"
            >
              <rect
                x="36"
                y="40"
                width="276"
                height="96"
                rx="10"
                fill={isSelected('villa-warehouse') ? '#1E3A5F' : '#0F172A'}
                stroke={isSelected('villa-warehouse') ? '#F59E0B' : '#334155'}
                strokeWidth={isSelected('villa-warehouse') ? '2.5' : '1.4'}
              />
              <text
                x="292"
                y="72"
                textAnchor="end"
                fill="#FFFFFF"
                fontSize="14"
                fontWeight="800"
              >
                ملک ویلایی مجاور · انبار پشتیبانی
              </text>
              <text x="292" y="96" textAnchor="end" fill="#CBD5E1" fontSize="11">
                ذخیره خواربار خشک، برنج، روغن، حبوبات و کارتن
              </text>
              <text
                x="292"
                y="118"
                textAnchor="end"
                fill={isSelected('villa-warehouse') ? '#F59E0B' : '#64748B'}
                fontFamily="IBM Plex Mono, monospace"
                fontSize="10"
              >
                DRY GOODS & RESERVE ANNEX
              </text>
            </motion.g>

            {/* Street */}
            <rect x="24" y="150" width="592" height="78" rx="8" fill="#111827" />
            <motion.line
              x1="36"
              y1="189"
              x2="604"
              y2="189"
              strokeDasharray="10 10"
              stroke="#475569"
              strokeWidth="1.2"
              animate={{ strokeDashoffset: [0, -40] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'linear' }}
            />
            <text
              x="320"
              y="167"
              textAnchor="middle"
              fill="#94A3B8"
              fontSize="11"
              fontWeight="600"
            >
              خیابان نجم‌السادات — محور بارگیری مستقیم بین دو پلاک
            </text>

            {/* Isuzu 5T */}
            <motion.g
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.16 }}
              onClick={() => setSelectedId('isuzu-5t')}
              className="cursor-pointer"
              style={{ transformOrigin: '460px 197px' }}
            >
              <rect
                x="348"
                y="175"
                width="224"
                height="44"
                rx="8"
                fill={isSelected('isuzu-5t') ? '#F59E0B' : '#1E293B'}
                stroke={isSelected('isuzu-5t') ? '#FFFFFF' : '#475569'}
                strokeWidth={isSelected('isuzu-5t') ? '2' : '1.2'}
              />
              <text
                x="460"
                y="194"
                textAnchor="middle"
                fill={isSelected('isuzu-5t') ? '#070B14' : '#FFFFFF'}
                fontSize="12"
                fontWeight="800"
              >
                ایسوزو ۵ تن یخچالی (ملکی)
              </text>
              <text
                x="460"
                y="210"
                textAnchor="middle"
                fill={isSelected('isuzu-5t') ? '#070B14' : '#94A3B8'}
                fontSize="10"
              >
                خطوط دکل‌ها و بین‌شهری خوزستان
              </text>
            </motion.g>

            {/* Pride Pickup */}
            <motion.g
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.16 }}
              onClick={() => setSelectedId('pride-reefer')}
              className="cursor-pointer"
              style={{ transformOrigin: '180px 197px' }}
            >
              <rect
                x="68"
                y="175"
                width="224"
                height="44"
                rx="8"
                fill={isSelected('pride-reefer') ? '#F59E0B' : '#1E293B'}
                stroke={isSelected('pride-reefer') ? '#FFFFFF' : '#475569'}
                strokeWidth={isSelected('pride-reefer') ? '2' : '1.2'}
              />
              <text
                x="180"
                y="194"
                textAnchor="middle"
                fill={isSelected('pride-reefer') ? '#070B14' : '#FFFFFF'}
                fontSize="12"
                fontWeight="800"
              >
                وانت پراید یخچالی (ملکی)
              </text>
              <text
                x="180"
                y="210"
                textAnchor="middle"
                fill={isSelected('pride-reefer') ? '#070B14' : '#94A3B8'}
                fontSize="10"
              >
                توزیع فوری درون‌شهری و سفارش خرد
              </text>
            </motion.g>

            {/* Plaque 80 */}
            <motion.g
              whileHover={{ y: -2 }}
              transition={{ duration: 0.18 }}
              onClick={() => setSelectedId('plaque-80')}
              className="cursor-pointer"
            >
              <rect
                x="130"
                y="244"
                width="474"
                height="96"
                rx="10"
                fill={isSelected('plaque-80') ? '#065F46' : '#0F172A'}
                stroke={isSelected('plaque-80') ? '#10B981' : '#334155'}
                strokeWidth={isSelected('plaque-80') ? '2.5' : '1.4'}
              />
              <text
                x="584"
                y="276"
                textAnchor="end"
                fill="#FFFFFF"
                fontSize="14"
                fontWeight="800"
              >
                پلاک ۸۰ · کارگاه مکانیزه سورتینگ و بسته‌بندی بهداشتی
              </text>
              <text x="584" y="300" textAnchor="end" fill="#D1FAE5" fontSize="11">
                دقیقاً روبه‌روی دفتر مرکزی — خط شستشو، دستچین، وکیوم و لیبل کنترل کیفیت
              </text>
              <text
                x="584"
                y="322"
                textAnchor="end"
                fill="#34D399"
                fontFamily="IBM Plex Mono, monospace"
                fontSize="10"
              >
                NO. 80 · SANITARY SORTING & VACUUM PACKING
              </text>
            </motion.g>

            {/* Continuous Animated Cold-Chain Transfer Flow between 81 and 80 */}
            <motion.path
              d="M 465 138 L 465 174 M 465 220 L 465 244"
              stroke="#10B981"
              strokeWidth="2.5"
              strokeDasharray="5 5"
              animate={{ strokeDashoffset: [20, 0] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
            />
            <motion.path
              d="M 180 138 L 180 174"
              stroke="#F59E0B"
              strokeWidth="2"
              strokeDasharray="5 5"
              animate={{ strokeDashoffset: [20, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
            />
          </svg>

          {/* Bottom Blueprint Micro-Specs — cleanly stacked on mobile */}
          <div className="mt-5 grid grid-cols-1 gap-3.5 border-t border-white/10 pt-4 text-xs sm:grid-cols-3 sm:gap-4">
            <div className="flex items-center justify-between sm:block">
              <p className="text-slate-400">فاصله انبار تا کارگاه</p>
              <p className="font-bold text-white sm:mt-0.5">عرض خیابان نجم‌السادات</p>
            </div>
            <div className="flex items-center justify-between sm:block">
              <p className="text-slate-400">زنجیره سرد ملکی</p>
              <p className="font-bold text-[#F59E0B] sm:mt-0.5">۲ خودروی یخچالی نو</p>
            </div>
            <div className="flex items-center justify-between sm:block">
              <p className="text-slate-400">بازدید کارفرمایان</p>
              <p className="font-bold text-emerald-400 sm:mt-0.5">باز با هماهنگی قبلی</p>
            </div>
          </div>
        </div>

        {/* Visual + Operational Detail Panel with AnimatePresence */}
        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            {/* Matching Photo Preview of Selected Unit */}
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#070B14] sm:aspect-auto sm:h-52">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`photo-${activeItem.id}`}
                  initial={{ opacity: 0.2, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.2 }}
                  transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
                  className="absolute inset-0"
                >
                  <SafeImage
                    src={activeMedia.src}
                    alt={activeMedia.alt}
                    fallbackTitle={activeItem.title}
                    width={960}
                    height={640}
                    className="h-full w-full object-cover"
                  />
                </motion.div>
              </AnimatePresence>
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#070B14]/90 via-[#070B14]/30 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-5">
                <p className="text-xs font-semibold text-[#F59E0B]">
                  {activeItem.code} ·{' '}
                  {activeItem.kind === 'vehicle'
                    ? 'ناوگان ملکی شرکت'
                    : 'فضای فیزیکی اهواز'}
                </p>
                <h3 className="mt-1 text-lg font-black leading-snug text-white">
                  {activeItem.title}
                </h3>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={`info-${activeItem.id}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                className="p-5 sm:p-6"
              >
                <p className="text-xs font-medium leading-6 text-slate-500 dark:text-slate-400">
                  {activeItem.address}
                </p>
                <p className="mt-3 text-[15px] leading-8 text-slate-700 dark:text-slate-200 sm:text-sm sm:leading-7 sm:dark:text-slate-300">
                  {activeItem.summary}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-slate-200/80 pt-4 text-[14px] leading-7 text-slate-700 dark:border-slate-800 dark:text-slate-200 sm:text-sm sm:dark:text-slate-300">
                  {activeItem.specs.map((spec) => (
                    <li key={spec} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-[#F59E0B]"
                      />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 px-5 py-4 dark:border-slate-800 sm:px-6">
            <span className="text-xs text-slate-500 dark:text-slate-400">
              برای بررسی جزئیات، هر واحد را انتخاب کنید
            </span>
            {onContactClick && (
              <motion.a
                href={PAGE_PATHS.contact}
                whileHover={{ x: -2 }}
                onClick={(e) => {
                  e.preventDefault();
                  onContactClick();
                }}
                className="inline-flex min-h-9 items-center gap-1.5 text-xs font-bold text-[#0A2540] transition-colors hover:text-[#059669] dark:text-[#F59E0B] dark:hover:text-amber-300 whitespace-nowrap shrink-0"
              >
                <span>هماهنگی بازدید حضوری</span>
                <ArrowLeft className="h-3.5 w-3.5" />
              </motion.a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

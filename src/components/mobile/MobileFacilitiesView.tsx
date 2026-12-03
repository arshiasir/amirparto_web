import React, { useState } from 'react';
import { PhoneCall } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  COMPANY_LEGAL,
  FACILITIES_AND_FLEET,
  MEDIA_ASSETS,
  MOBILE_MEDIA_ASSETS,
  PageId,
  SERVICE_CATEGORIES,
} from '../../data/companyData';
import { EASE_OUT_EXPO } from '../MotionPrimitives';
import { PageBreadcrumb } from '../PageBreadcrumb';
import { SafeImage } from '../SafeImage';

interface MobileFacilitiesViewProps {
  onNavigate: (page: PageId) => void;
}

const UNIT_IMAGES: Record<string, string> = {
  'plaque-81': MOBILE_MEDIA_ASSETS.contactHub,
  'plaque-80': MOBILE_MEDIA_ASSETS.sortingHub,
  'villa-warehouse': MEDIA_ASSETS.clientInstitutionalKitchen,
  'isuzu-5t': MOBILE_MEDIA_ASSETS.oilRigCold,
  'pride-reefer': MOBILE_MEDIA_ASSETS.heroSupply,
};

export function MobileFacilitiesView({ onNavigate }: MobileFacilitiesViewProps) {
  const [selectedUnitId, setSelectedUnitId] = useState('plaque-80');
  const [serviceTab, setServiceTab] = useState<'all' | 'food' | 'manpower'>('all');

  const activeUnit =
    FACILITIES_AND_FLEET.find((f) => f.id === selectedUnitId) ??
    FACILITIES_AND_FLEET[0];
  const vehicles = FACILITIES_AND_FLEET.filter((f) => f.kind === 'vehicle');
  const visibleServices =
    serviceTab === 'all'
      ? SERVICE_CATEGORIES
      : SERVICE_CATEGORIES.filter((s) => s.group === serviceTab);

  return (
    <div className="space-y-9 pb-4">
      {/* 3:4 Portrait Mobile Header */}
      <section className="relative overflow-hidden bg-[#070B14] px-4 pb-6 pt-5 text-white">
        <div className="absolute inset-0">
          <SafeImage
            src={MOBILE_MEDIA_ASSETS.sortingHub}
            alt="کارگاه مکانیزه سورتینگ و بسته‌بندی بهداشتی پلاک ۸۰ خیابان نجم‌السادات اهواز"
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
          <PageBreadcrumb currentPage="facilities" onNavigate={onNavigate} />
          <p className="text-xs font-semibold text-emerald-400">
            خیابان نجم‌السادات اهواز · روبه‌روی نمایشگاه بین‌المللی
          </p>
          <h1 className="mt-1.5 text-[26px] font-black leading-[1.35] text-white">
            پلاک ۸۰ و ۸۱، کارگاه سورتینگ و ناوگان سرد ملکی
          </h1>
          <p className="mt-3 text-[15px] leading-[1.85] text-slate-200">
            کل عملیات ما در یک بلوک واقعی در اهواز متمرکز است: دفتر و انبار در پلاک ۸۱،
            انبار کالاهای خشک در ملک ویلایی مجاور، کارگاه سورتینگ و وکیوم دقیقاً روبه‌روی
            آن در پلاک ۸۰، و دو خودروی یخچالی کاملاً نو و ملکی.
          </p>
        </div>
      </section>

      {/* Interactive Najm-ol-Sadat Hub Explorer */}
      <section className="space-y-4 px-4">
        <div>
          <p className="text-xs font-semibold text-[#059669] dark:text-emerald-400">
            واحدهای مستقر در بلوک نجم‌السادات اهواز
          </p>
          <h2 className="mt-1 text-xl font-black leading-snug text-[#0A2540] dark:text-white">
            بررسی تک‌تک بخش‌های انبار، کارگاه و ناوگان
          </h2>
        </div>

        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
          {FACILITIES_AND_FLEET.map((item) => {
            const active = item.id === selectedUnitId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedUnitId(item.id)}
                className={`min-h-10 shrink-0 rounded-xl px-4 py-2 text-xs font-bold transition-colors ${
                  active
                    ? 'bg-[#070B14] text-[#F59E0B] dark:bg-[#F59E0B] dark:text-[#070B14]'
                    : 'bg-slate-200/80 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {item.code}
              </button>
            );
          })}
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#111827]">
          <div className="relative aspect-[4/3.4] w-full overflow-hidden bg-[#070B14]">
            <SafeImage
              src={UNIT_IMAGES[activeUnit.id] ?? MOBILE_MEDIA_ASSETS.sortingHub}
              alt={activeUnit.title}
              width={640}
              height={544}
              className="h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#070B14]/92 via-[#070B14]/25 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-4 text-white">
              <p className="text-xs font-semibold text-[#F59E0B]">{activeUnit.code}</p>
              <h3 className="mt-0.5 text-lg font-black leading-snug">
                {activeUnit.title}
              </h3>
            </div>
          </div>

          <div className="space-y-3 p-4">
            <p className="text-xs leading-6 text-slate-500 dark:text-slate-400">
              {activeUnit.address}
            </p>
            <p className="text-[15px] leading-[1.85] text-slate-700 dark:text-slate-200">
              {activeUnit.summary}
            </p>
            <ul className="space-y-2 border-t border-slate-200/80 pt-3 text-[14px] leading-7 text-slate-700 dark:border-slate-800 dark:text-slate-300">
              {activeUnit.specs.map((spec) => (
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

      {/* Two Owned Refrigerated Vehicles — Portrait Cards */}
      <section className="space-y-4 px-4">
        <div>
          <p className="text-xs font-semibold text-[#059669] dark:text-emerald-400">
            ناوگان ترابری سرد · صددرصد ملکی و نوسازی‌شده
          </p>
          <h2 className="mt-1 text-xl font-black leading-snug text-[#0A2540] dark:text-white">
            دو خودروی یخچالی ملکی؛ متناسب با بار عمده و سفارش خرد
          </h2>
        </div>

        <div className="space-y-5">
          {vehicles.map((vehicle, idx) => (
            <article
              key={vehicle.id}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#111827]"
            >
              <div className="relative aspect-[4/3.6] w-full overflow-hidden bg-[#070B14]">
                <SafeImage
                  src={
                    idx === 0
                      ? MOBILE_MEDIA_ASSETS.oilRigCold
                      : MOBILE_MEDIA_ASSETS.contactHub
                  }
                  alt={vehicle.title}
                  width={640}
                  height={576}
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#070B14]/92 via-[#070B14]/25 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <p className="text-xs font-semibold text-[#F59E0B]">{vehicle.code}</p>
                  <h3 className="mt-0.5 text-lg font-black leading-snug">
                    {vehicle.title}
                  </h3>
                </div>
              </div>
              <div className="space-y-3 p-4">
                <p className="text-[15px] leading-[1.85] text-slate-700 dark:text-slate-200">
                  {vehicle.summary}
                </p>
                <ul className="space-y-2 border-t border-slate-200/80 pt-3 text-[14px] leading-7 text-slate-700 dark:border-slate-800 dark:text-slate-300">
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
            </article>
          ))}
        </div>
      </section>

      {/* Full 8 Service Categories */}
      <section className="space-y-4 px-4">
        <div>
          <p className="text-xs font-semibold text-[#059669] dark:text-emerald-400">
            سبد تأمین و خدمات انسانی
          </p>
          <h2 className="mt-1 text-xl font-black leading-snug text-[#0A2540] dark:text-white">
            اقلام غذایی، تره‌بار بهداشتی و نیروی انسانی کمپ‌ها
          </h2>
        </div>

        <div
          className="grid grid-cols-3 gap-1.5 rounded-2xl bg-slate-200/70 p-1.5 dark:bg-slate-900"
          role="tablist"
          aria-label="فیلتر خدمات"
        >
          {[
            { id: 'all', label: 'همه (۸)' },
            { id: 'food', label: 'مواد غذایی' },
            { id: 'manpower', label: 'نیروی انسانی' },
          ].map((tab) => {
            const active = serviceTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setServiceTab(tab.id as 'all' | 'food' | 'manpower')}
                className={`min-h-10 rounded-xl px-2 py-2 text-xs font-bold transition-colors ${
                  active
                    ? 'bg-white text-[#0A2540] shadow-xs dark:bg-[#F59E0B] dark:text-[#070B14]'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="space-y-3">
          <AnimatePresence mode="popLayout">
            {visibleServices.map((service) => (
              <motion.article
                key={service.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#111827]"
              >
                <p className="text-xs text-slate-500 tabular-nums dark:text-slate-400">
                  <span className="font-mono font-bold text-[#F59E0B]">
                    {service.number}
                  </span>{' '}
                  / {service.group === 'food' ? 'تأمین مواد غذایی' : 'تأمین و مدیریت نیرو'}
                </p>
                <h3 className="mt-1.5 text-lg font-extrabold leading-snug text-[#0A2540] dark:text-white">
                  {service.title}
                </h3>
                <ul className="mt-3 space-y-2 text-[15px] leading-7 text-slate-700 dark:text-slate-200">
                  {service.items.map((item) => (
                    <li key={item}>— {item}</li>
                  ))}
                </ul>
                <p className="mt-3.5 border-t border-slate-100 pt-3 text-[13px] font-semibold leading-6 text-[#059669] dark:border-slate-800 dark:text-emerald-400">
                  {service.smallOrderNote}
                </p>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        <a
          href={`tel:${COMPANY_LEGAL.directPhone}`}
          className="flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[#F59E0B] px-5 py-3 text-sm font-black text-[#070B14]"
        >
          <PhoneCall className="h-4 w-4" />
          <span>تماس برای ثبت سفارش یا بازدید: {COMPANY_LEGAL.directPhone}</span>
        </a>
      </section>
    </div>
  );
}

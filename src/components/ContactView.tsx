import React, { useState } from 'react';
import { Check, Copy, MapPin, PhoneCall } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { COMPANY_LEGAL, MEDIA_ASSETS, PageId } from '../data/companyData';
import {
  EASE_OUT_EXPO,
  ParallaxHeroMedia,
  Reveal,
  SpotlightCard,
  StaggerContainer,
  StaggerItem,
} from './MotionPrimitives';
import { PageBreadcrumb } from './PageBreadcrumb';
import { SafeImage } from './SafeImage';

interface ContactViewProps {
  onNavigate?: (page: PageId) => void;
}

function normalizeDigits(input: string): string {
  const persian = '۰۱۲۳۴۵۶۷۸۹';
  const arabic = '٠١٢٣٤٥٦٧٨٩';
  return input
    .replace(/[۰-۹]/g, (d) => String(persian.indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String(arabic.indexOf(d)))
    .replace(/\s+/g, '');
}

const CONTACT_TOPICS = [
  'سفارش فوری و خرد',
  'قرارداد دوره‌ای و مناقصه',
  'بازدید حضوری از پلاک ۸۰ و ۸۱',
  'تأمین نیروی انسانی و کترینگ',
  'امور مالی و سامانه مودیان',
];

export function ContactView({ onNavigate }: ContactViewProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState(CONTACT_TOPICS[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copiedKey, setCopiedKey] = useState<'phone' | 'address' | null>(null);

  const handleCopy = async (key: 'phone' | 'address', text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      setCopiedKey(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim()) {
      setError('لطفاً نام خود را وارد کنید.');
      return;
    }

    const cleanPhone = normalizeDigits(phone);
    if (!/^09\d{7,9}$/.test(cleanPhone)) {
      setError('لطفاً شماره تماس معتبر (شروع با ۰۹) وارد کنید.');
      return;
    }

    if (!message.trim()) {
      setError('لطفاً خلاصه درخواست یا زمان مناسب تماس را بنویسید.');
      return;
    }

    setSubmitted(true);
  };

  return (
    <div>
      {/* BAND 1: FULL-BLEED PARALLAX CONTACT HERO + SPOTLIGHT DIRECT CALL CARD */}
      <section className="relative overflow-hidden bg-[#070B14] py-14 text-white sm:py-24">
        <ParallaxHeroMedia>
          <SafeImage
            src={MEDIA_ASSETS.heroCompleteSupply}
            alt="تیم اجرایی، دفتر مرکزی و هاب تدارکات امیر پرتو سازگار در اهواز"
            loading="eager"
            fetchPriority="high"
            width={1280}
            height={720}
            className="h-full w-full object-cover opacity-35"
          />
        </ParallaxHeroMedia>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-l from-[#070B14]/95 via-[#070B14]/84 to-[#070B14]/55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-transparent to-[#070B14]/40"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
          {onNavigate && (
            <PageBreadcrumb currentPage="contact" onNavigate={onNavigate} />
          )}

          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Editorial Heading (7 cols) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, ease: EASE_OUT_EXPO }}
              className="flex flex-col justify-between lg:col-span-7"
            >
              <div>
                <p className="text-xs font-semibold text-[#F59E0B] sm:text-sm">
                  تماس مستقیم با تیم امیر پرتو سازگار · اهواز
                </p>
                <h1
                  className="mt-2.5 font-black leading-[1.32] tracking-tight text-white sm:mt-3 sm:leading-[1.18]"
                  style={{ fontSize: 'clamp(1.75rem, 4.6vw, 3.5rem)' }}
                >
                  بدون واسطه و منشی تلفنی،{' '}
                  <br className="hidden sm:inline" />
                  مستقیم با تیم ما حرف بزنید
                </h1>
                <p className="mt-4 max-w-xl text-[15px] leading-8 text-slate-200 sm:mt-5 sm:text-base sm:text-slate-300">
                  چه برای یک سفارش کوچک و فوری امروز، چه برای هماهنگی ارسال به دکل‌ها و
                  فروشگاه‌ها، و چه برای بازدید حضوری از انبار پلاک ۸۱ و کارگاه پلاک ۸۰ در
                  خیابان نجم‌السادات اهواز، پاسخ‌گویی مستقیم در اختیار شماست.
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/15 pt-5 text-xs text-slate-300 tabular-nums sm:mt-8 sm:gap-x-5 sm:text-slate-400">
                <span>پذیرش حضوری: ۰۷:۳۰ تا ۱۷:۰۰</span>
                <span aria-hidden="true">/</span>
                <span>پشتیبانی اضطراری: ۲۴ ساعته</span>
                <span aria-hidden="true">/</span>
                <span>شماره ثبت {COMPANY_LEGAL.registrationNumber} اهواز</span>
              </div>
            </motion.div>

            {/* Spotlight Direct Call Card (5 cols) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1, ease: EASE_OUT_EXPO }}
              className="lg:col-span-5"
            >
              <SpotlightCard
                glowColor="rgba(245, 158, 11, 0.22)"
                className="flex h-full flex-col justify-between rounded-2xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur-xl sm:rounded-3xl sm:p-8"
              >
                <div className="relative z-10">
                  <p className="text-xs font-semibold text-emerald-400">
                    خط مستقیم ارتباط با تیم ما
                  </p>
                  <p className="mt-1.5 text-sm text-slate-200 sm:text-slate-300">
                    برای پاسخ سریع، مستقیم تماس بگیرید:
                  </p>

                  <div className="mt-5 rounded-2xl border border-white/10 bg-[#070B14]/75 px-4 py-5 text-center sm:mt-6 sm:px-5">
                    <a
                      href={`tel:${COMPANY_LEGAL.directPhone}`}
                      dir="ltr"
                      className="block font-mono text-3xl font-bold tracking-[0.1em] text-white transition-colors hover:text-[#F59E0B] tabular-nums sm:text-4xl sm:tracking-[0.14em]"
                    >
                      {COMPANY_LEGAL.directPhone}
                    </a>
                    <p className="mt-2 text-xs text-slate-400">
                      تماس مستقیم تلفنی با واحد هماهنگی و مدیریت
                    </p>
                  </div>
                </div>

                <div className="relative z-10 mt-5 flex flex-col gap-2.5 sm:mt-6">
                  <motion.a
                    href={`tel:${COMPANY_LEGAL.directPhone}`}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-xl bg-[#F59E0B] px-6 py-3 text-sm font-black text-[#070B14] transition-colors duration-150 hover:bg-amber-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
                  >
                    <PhoneCall className="h-4 w-4" />
                    <span>تماس مستقیم همین حالا</span>
                  </motion.a>

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={() => handleCopy('phone', COMPANY_LEGAL.directPhone)}
                    className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:bg-white/10"
                  >
                    {copiedKey === 'phone' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span>شماره {COMPANY_LEGAL.directPhone} کپی شد</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>کپی شماره تماس</span>
                      </>
                    )}
                  </motion.button>
                </div>
              </SpotlightCard>
            </motion.div>
          </div>
        </div>
      </section>

      {/* BAND 2: THREE REAL DOORS IN AHVAZ (Semantic <address>) */}
      <section
        aria-labelledby="ahvaz-doors-heading"
        className="border-b border-slate-200/80 bg-white py-12 dark:border-slate-800 dark:bg-[#0D1321] sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold text-[#059669] dark:text-emerald-400">
                  استقرار فیزیکی در یک بلوک · اهواز
                </p>
                <h2
                  id="ahvaz-doors-heading"
                  className="mt-1.5 text-2xl font-black leading-snug text-[#0A2540] dark:text-slate-50"
                >
                  نشانی دقیق مراکز ما در خیابان نجم‌السادات
                </h2>
              </div>

              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() =>
                  handleCopy(
                    'address',
                    `${COMPANY_LEGAL.hqAddress} (کارگاه سورتینگ: پلاک ۸۰)`
                  )
                }
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-[#F8FAFC] px-4 py-2 text-xs font-bold text-[#0A2540] transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 sm:min-h-10 sm:w-auto whitespace-nowrap shrink-0"
              >
                {copiedKey === 'address' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#059669]" />
                    <span>آدرس کامل اهواز کپی شد</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>کپی نشانی پلاک ۸۰ و ۸۱</span>
                  </>
                )}
              </motion.button>
            </div>
          </Reveal>

          <address className="not-italic">
            <StaggerContainer className="mt-8 grid grid-cols-1 gap-7 border-t border-slate-200 pt-7 dark:border-slate-800 sm:gap-8 sm:pt-8 md:grid-cols-3">
              <StaggerItem>
                <span className="font-mono text-xs font-bold text-[#F59E0B] tabular-nums">
                  ۰۱ / پلاک ۸۱
                </span>
                <h3 className="mt-2 text-base font-extrabold text-[#0A2540] dark:text-slate-100">
                  دفتر مرکزی و انبار مواد غذایی
                </h3>
                <p className="mt-2 text-[15px] leading-8 text-slate-700 dark:text-slate-300 sm:text-sm sm:leading-7 sm:text-slate-600 sm:dark:text-slate-400">
                  {COMPANY_LEGAL.hqAddress}. محل جلسات هماهنگی، صدور اسناد رسمی و انبار
                  دریافت بار تازه.
                </p>
              </StaggerItem>

              <StaggerItem>
                <span className="font-mono text-xs font-bold text-[#059669] dark:text-emerald-400 tabular-nums">
                  ۰۲ / پلاک ۸۰
                </span>
                <h3 className="mt-2 text-base font-extrabold text-[#0A2540] dark:text-slate-100">
                  کارگاه سورتینگ و بسته‌بندی بهداشتی
                </h3>
                <p className="mt-2 text-[15px] leading-8 text-slate-700 dark:text-slate-300 sm:text-sm sm:leading-7 sm:text-slate-600 sm:dark:text-slate-400">
                  {COMPANY_LEGAL.workshopAddress} — دقیقاً روبه‌روی دفتر مرکزی؛ خط شستشو،
                  دستچین و وکیوم.
                </p>
              </StaggerItem>

              <StaggerItem>
                <span className="font-mono text-xs font-bold text-slate-400 tabular-nums">
                  ۰۳ / انبار مجاور
                </span>
                <h3 className="mt-2 text-base font-extrabold text-[#0A2540] dark:text-slate-100">
                  انبار مستقل کالاهای خشک و پشتیبانی
                </h3>
                <p className="mt-2 text-[15px] leading-8 text-slate-700 dark:text-slate-300 sm:text-sm sm:leading-7 sm:text-slate-600 sm:dark:text-slate-400">
                  ملک ویلایی جنب پلاک ۸۱ برای نگهداری برنج، روغن، حبوبات، کنسرویجات و
                  اقلام بسته‌بندی.
                </p>
              </StaggerItem>
            </StaggerContainer>
          </address>
        </div>
      </section>

      {/* BAND 3: VISUAL ACCESS MAP + SPRING TOPIC FORM */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-24">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Visual Access & Facility Preview (5 cols) */}
          <Reveal className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-2xl bg-[#070B14] text-white sm:rounded-3xl">
              <div>
                <div className="relative aspect-[16/10] overflow-hidden sm:aspect-auto sm:h-52">
                  <SafeImage
                    src={MEDIA_ASSETS.workshopSortingHygiene}
                    alt="بازدید حضوری از کارگاه سورتینگ بهداشتی پلاک ۸۰ خیابان نجم‌السادات اهواز"
                    width={960}
                    height={600}
                    className="h-full w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-[#070B14]/35 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <div className="flex items-center gap-2 text-xs font-semibold text-amber-300">
                      <MapPin className="h-3.5 w-3.5" />
                      <span>روبه‌روی نمایشگاه بین‌المللی اهواز</span>
                    </div>
                    <p className="mt-1 text-lg font-black text-white">
                      کروکی دسترسی به پلاک ۸۰ و ۸۱
                    </p>
                  </div>
                </div>

                <div className="p-5 sm:p-6">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3 sm:p-4">
                    <svg
                      viewBox="0 0 380 185"
                      className="h-auto w-full"
                      role="img"
                      aria-label="کروکی دسترسی به خیابان نجم‌السادات روبه‌روی نمایشگاه بین‌المللی اهواز"
                    >
                      <rect x="16" y="16" width="348" height="32" rx="6" fill="#1E293B" />
                      <text
                        x="190"
                        y="36"
                        textAnchor="middle"
                        fill="#E2E8F0"
                        fontSize="12"
                        fontWeight="700"
                      >
                        بلوار مقابل نمایشگاه بین‌المللی اهواز
                      </text>

                      <rect
                        x="220"
                        y="58"
                        width="144"
                        height="34"
                        rx="6"
                        fill="#0F172A"
                        stroke="#334155"
                        strokeWidth="1.2"
                      />
                      <text
                        x="292"
                        y="79"
                        textAnchor="middle"
                        fill="#CBD5E1"
                        fontSize="11"
                        fontWeight="600"
                      >
                        نمایشگاه بین‌المللی اهواز
                      </text>

                      <rect x="122" y="48" width="34" height="122" fill="#1E293B" />
                      <text
                        x="139"
                        y="112"
                        textAnchor="middle"
                        transform="rotate(-90 139 112)"
                        fill="#CBD5E1"
                        fontSize="10"
                        fontWeight="600"
                      >
                        خیابان نجم‌السادات
                      </text>

                      <rect x="166" y="106" width="112" height="50" rx="8" fill="#F59E0B" />
                      <text
                        x="222"
                        y="128"
                        textAnchor="middle"
                        fill="#070B14"
                        fontSize="11.5"
                        fontWeight="800"
                      >
                        پلاک ۸۱ (دفتر و انبار)
                      </text>
                      <text
                        x="222"
                        y="144"
                        textAnchor="middle"
                        fill="#070B14"
                        fontSize="9.5"
                        opacity="0.85"
                      >
                        + انبار ویلایی مجاور
                      </text>

                      <rect x="16" y="106" width="96" height="50" rx="8" fill="#059669" />
                      <text
                        x="64"
                        y="128"
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fontSize="11.5"
                        fontWeight="800"
                      >
                        پلاک ۸۰ (کارگاه)
                      </text>
                      <text
                        x="64"
                        y="144"
                        textAnchor="middle"
                        fill="#D1FAE5"
                        fontSize="9.5"
                      >
                        سورتینگ و وکیوم
                      </text>
                    </svg>
                  </div>

                  <p className="mt-4 text-[13px] leading-7 text-slate-300 sm:mt-5 sm:text-xs sm:text-slate-400">
                    مسیر سرراست: از بلوار مقابل نمایشگاه بین‌المللی اهواز وارد خیابان
                    نجم‌السادات شوید؛ پلاک ۸۱ (دفتر و انبار) و پلاک ۸۰ (کارگاه سورتینگ)
                    دقیقاً روبه‌روی یکدیگر قرار دارند. پیش از بازدید می‌توانید با یک تماس
                    کوتاه هماهنگ کنید.
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-white/10 px-5 py-4 text-xs sm:px-6">
                <span className="text-slate-400">تماس سریع مسیر و هماهنگی</span>
                <a
                  href={`tel:${COMPANY_LEGAL.directPhone}`}
                  dir="ltr"
                  className="font-mono text-sm font-bold text-[#F59E0B] hover:underline tabular-nums sm:text-xs"
                >
                  {COMPANY_LEGAL.directPhone}
                </a>
              </div>
            </div>
          </Reveal>

          {/* Clean Message Form with Spring Topic Selector (7 cols) */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 sm:rounded-3xl sm:p-10 dark:border-slate-800 dark:bg-[#111827]">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="submitted"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
                    className="my-auto py-8"
                  >
                    <p className="text-xs font-bold text-[#059669] dark:text-emerald-400">
                      پیام شما با موفقیت ثبت شد
                    </p>
                    <h2 className="mt-2 text-2xl font-black text-[#0A2540] dark:text-slate-50">
                      تیم ما به‌زودی با شما تماس می‌گیرد
                    </h2>
                    <p className="mt-3 text-[15px] leading-8 text-slate-600 dark:text-slate-300 sm:text-sm">
                      درخواست شما درباره «{topic}» برای شماره{' '}
                      <span className="font-mono font-bold text-[#0A2540] dark:text-white">
                        {normalizeDigits(phone)}
                      </span>{' '}
                      ثبت گردید. اگر مورد شما فوری است، همین حالا می‌توانید مستقیم با شماره{' '}
                      <a
                        href={`tel:${COMPANY_LEGAL.directPhone}`}
                        dir="ltr"
                        className="font-mono font-bold text-[#0A2540] underline dark:text-[#F59E0B]"
                      >
                        {COMPANY_LEGAL.directPhone}
                      </a>{' '}
                      تماس بگیرید.
                    </p>
                    <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                      <motion.a
                        href={`tel:${COMPANY_LEGAL.directPhone}`}
                        whileHover={{ y: -1 }}
                        whileTap={{ scale: 0.96 }}
                        className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#F59E0B] px-5 py-2.5 text-xs font-extrabold text-[#070B14] transition-colors hover:bg-amber-400 sm:min-h-11 sm:w-auto"
                      >
                        <PhoneCall className="h-4 w-4" />
                        <span>تماس مستقیم با {COMPANY_LEGAL.directPhone}</span>
                      </motion.a>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setName('');
                          setPhone('');
                          setMessage('');
                        }}
                        className="inline-flex min-h-12 w-full items-center justify-center rounded-xl border border-slate-300 px-5 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 sm:min-h-11 sm:w-auto"
                      >
                        ارسال پیام جدید
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                  >
                    <p className="text-xs font-semibold text-[#059669] dark:text-emerald-400">
                      فرم کوتاه درخواست تماس
                    </p>
                    <h2 className="mt-1.5 text-2xl font-black leading-snug text-[#0A2540] dark:text-slate-50">
                      شماره بگذارید تا تیم ما با شما تماس بگیرد
                    </h2>
                    <p className="mt-2 text-[15px] leading-7 text-slate-600 dark:text-slate-400 sm:text-sm">
                      موضوع را انتخاب کنید و یک توضیح کوتاه بنویسید؛ ساده و سریع.
                    </p>

                    <form onSubmit={handleSubmit} className="mt-6 space-y-6 sm:mt-7" noValidate>
                      {/* Segmented Spring Topic Picker — wraps smoothly on mobile */}
                      <div>
                        <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                          موضوع تماس
                        </p>
                        <div className="mt-2.5 flex flex-wrap gap-2">
                          {CONTACT_TOPICS.map((item) => {
                            const active = topic === item;
                            return (
                              <button
                                key={item}
                                type="button"
                                onClick={() => setTopic(item)}
                                className={`relative min-h-10 rounded-xl px-3.5 py-2 text-xs font-bold transition-colors ${
                                  active
                                    ? 'text-white dark:text-[#070B14]'
                                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                                }`}
                              >
                                {active && (
                                  <motion.span
                                    layoutId="contact-topic-pill"
                                    transition={{
                                      type: 'spring',
                                      stiffness: 420,
                                      damping: 32,
                                    }}
                                    aria-hidden="true"
                                    className="absolute inset-0 rounded-xl bg-[#0A2540] dark:bg-[#F59E0B]"
                                  />
                                )}
                                <span className="relative z-10">{item}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="contact-name"
                            className="block text-xs font-bold text-slate-700 dark:text-slate-300"
                          >
                            نام و نام خانوادگی *
                          </label>
                          <input
                            id="contact-name"
                            type="text"
                            autoComplete="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="نام شما یا نام مجموعه"
                            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-4 py-3 text-[15px] text-[#0A2540] placeholder:text-slate-400 focus:border-[#0A2540] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-[#0B0F19] dark:text-slate-100 dark:focus:border-[#F59E0B] sm:text-sm"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="contact-phone"
                            className="block text-xs font-bold text-slate-700 dark:text-slate-300"
                          >
                            شماره تماس شما *
                          </label>
                          <input
                            id="contact-phone"
                            type="tel"
                            inputMode="tel"
                            autoComplete="tel"
                            dir="ltr"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="0916..."
                            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-4 py-3 text-left font-mono text-[15px] text-[#0A2540] placeholder:text-slate-400 focus:border-[#0A2540] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-[#0B0F19] dark:text-slate-100 dark:focus:border-[#F59E0B] sm:text-sm"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-msg"
                          className="block text-xs font-bold text-slate-700 dark:text-slate-300"
                        >
                          توضیح کوتاه *
                        </label>
                        <textarea
                          id="contact-msg"
                          rows={4}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="نیاز، زمان تحویل یا سوال خود را کوتاه بنویسید..."
                          className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-4 py-3 text-[15px] leading-7 text-[#0A2540] placeholder:text-slate-400 focus:border-[#0A2540] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-[#0B0F19] dark:text-slate-100 dark:focus:border-[#F59E0B] sm:text-sm"
                        />
                      </div>

                      {error && (
                        <div
                          role="alert"
                          className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200"
                        >
                          {error}
                        </div>
                      )}

                      <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                        <motion.button
                          type="submit"
                          whileHover={{ y: -1 }}
                          whileTap={{ scale: 0.96 }}
                          className="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-[#0A2540] px-7 py-3 text-sm font-extrabold text-white transition-colors hover:bg-[#13385e] dark:bg-[#F59E0B] dark:text-[#070B14] dark:hover:bg-amber-400 sm:w-auto whitespace-nowrap shrink-0"
                        >
                          ثبت درخواست تماس
                        </motion.button>

                        <a
                          href={`tel:${COMPANY_LEGAL.directPhone}`}
                          className="inline-flex min-h-10 items-center justify-center gap-1.5 text-xs font-bold text-slate-600 transition-colors hover:text-[#0A2540] dark:text-slate-400 dark:hover:text-[#F59E0B] sm:justify-start"
                        >
                          <PhoneCall className="h-3.5 w-3.5 text-[#F59E0B]" />
                          <span>
                            یا تماس مستقیم با{' '}
                            <span dir="ltr" className="font-mono tabular-nums">
                              {COMPANY_LEGAL.directPhone}
                            </span>
                          </span>
                        </a>
                      </div>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

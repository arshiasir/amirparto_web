import React, { useState } from 'react';
import { Check, Copy, MapPin, PhoneCall } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  COMPANY_LEGAL,
  MOBILE_MEDIA_ASSETS,
  PageId,
} from '../../data/companyData';
import { EASE_OUT_EXPO } from '../MotionPrimitives';
import { PageBreadcrumb } from '../PageBreadcrumb';
import { SafeImage } from '../SafeImage';

interface MobileContactViewProps {
  onNavigate: (page: PageId) => void;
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

export function MobileContactView({ onNavigate }: MobileContactViewProps) {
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
    <div className="space-y-8 pb-4">
      {/* 1. 3:4 PORTRAIT HERO + HEROIC DIRECT CALL CARD (09120700759) */}
      <section className="relative overflow-hidden bg-[#070B14] px-4 pb-6 pt-5 text-white">
        <div className="absolute inset-0">
          <SafeImage
            src={MOBILE_MEDIA_ASSETS.contactHub}
            alt="دفتر مرکزی و هاب لجستیک سرد امیر پرتو سازگار در خیابان نجم‌السادات اهواز"
            loading="eager"
            fetchPriority="high"
            width={768}
            height={1024}
            className="h-full w-full object-cover opacity-45"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-[#070B14]/84 to-[#070B14]/45"
          />
        </div>

        <div className="relative z-10">
          <PageBreadcrumb currentPage="contact" onNavigate={onNavigate} />
          <p className="text-xs font-semibold text-[#F59E0B]">
            تماس مستقیم با تیم امیر پرتو سازگار · اهواز
          </p>
          <h1 className="mt-1.5 text-[26px] font-black leading-[1.35] text-white">
            بدون واسطه و منشی تلفنی، مستقیم با تیم ما حرف بزنید
          </h1>
          <p className="mt-3 text-[15px] leading-[1.85] text-slate-200">
            برای سفارش‌های فوری امروز، هماهنگی ارسال به دکل‌ها و فروشگاه‌ها یا بازدید
            حضوری از پلاک ۸۰ و ۸۱ نجم‌السادات اهواز مستقیم در دسترس شما هستیم.
          </p>

          {/* Direct Call Card */}
          <div className="mt-5 rounded-2xl border border-white/15 bg-white/[0.08] p-4 backdrop-blur-xl">
            <p className="text-xs font-semibold text-emerald-400">
              خط مستقیم واحد هماهنگی و مدیریت
            </p>
            <a
              href={`tel:${COMPANY_LEGAL.directPhone}`}
              dir="ltr"
              className="mt-3 block rounded-xl border border-white/10 bg-[#070B14]/80 py-4 text-center font-mono text-3xl font-bold tracking-[0.12em] text-white tabular-nums"
            >
              {COMPANY_LEGAL.directPhone}
            </a>

            <div className="mt-3.5 flex flex-col gap-2.5">
              <a
                href={`tel:${COMPANY_LEGAL.directPhone}`}
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#F59E0B] px-5 py-3 text-[15px] font-black text-[#070B14] active:scale-[0.98] transition-transform"
              >
                <PhoneCall className="h-4 w-4" />
                <span>تماس مستقیم همین حالا</span>
              </a>

              <button
                type="button"
                onClick={() => handleCopy('phone', COMPANY_LEGAL.directPhone)}
                className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-200 active:bg-white/10"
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
              </button>
            </div>

            <p className="mt-3.5 text-center text-[11px] text-slate-300 tabular-nums">
              پذیرش حضوری: ۰۷:۳۰ تا ۱۷:۰۰ · پشتیبانی اضطراری ۲۴ ساعته
            </p>
          </div>
        </div>
      </section>

      {/* 2. THREE REAL DOORS IN AHVAZ (Semantic <address>) */}
      <section className="space-y-4 px-4">
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-[#059669] dark:text-emerald-400">
              استقرار فیزیکی در یک بلوک · اهواز
            </p>
            <h2 className="mt-1 text-xl font-black text-[#0A2540] dark:text-white">
              نشانی مراکز ما در خیابان نجم‌السادات
            </h2>
          </div>
        </div>

        <address className="space-y-3 not-italic">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#111827]">
            <span className="font-mono text-xs font-bold text-[#F59E0B]">
              ۰۱ / پلاک ۸۱
            </span>
            <h3 className="mt-1 text-base font-extrabold text-[#0A2540] dark:text-white">
              دفتر مرکزی و انبار مواد غذایی
            </h3>
            <p className="mt-1.5 text-[15px] leading-[1.85] text-slate-700 dark:text-slate-200">
              {COMPANY_LEGAL.hqAddress}. محل جلسات هماهنگی، صدور اسناد رسمی و انبار دریافت
              بار تازه.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#111827]">
            <span className="font-mono text-xs font-bold text-[#059669] dark:text-emerald-400">
              ۰۲ / پلاک ۸۰
            </span>
            <h3 className="mt-1 text-base font-extrabold text-[#0A2540] dark:text-white">
              کارگاه سورتینگ و بسته‌بندی بهداشتی
            </h3>
            <p className="mt-1.5 text-[15px] leading-[1.85] text-slate-700 dark:text-slate-200">
              {COMPANY_LEGAL.workshopAddress} — دقیقاً روبه‌روی دفتر مرکزی؛ خط شستشو،
              دستچین و وکیوم.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#111827]">
            <span className="font-mono text-xs font-bold text-slate-400">
              ۰۳ / انبار مجاور
            </span>
            <h3 className="mt-1 text-base font-extrabold text-[#0A2540] dark:text-white">
              انبار مستقل کالاهای خشک و پشتیبانی
            </h3>
            <p className="mt-1.5 text-[15px] leading-[1.85] text-slate-700 dark:text-slate-200">
              ملک ویلایی جنب پلاک ۸۱ برای نگهداری برنج، روغن، حبوبات، کنسرویجات و اقلام
              بسته‌بندی.
            </p>
          </div>
        </address>

        <div className="rounded-2xl bg-[#070B14] p-4 text-white">
          <div className="flex items-center gap-2 text-xs font-bold text-amber-300">
            <MapPin className="h-4 w-4" />
            <span>راهنمای مسیر سرراست در اهواز</span>
          </div>
          <p className="mt-2 text-[14px] leading-7 text-slate-200">
            از بلوار مقابل نمایشگاه بین‌المللی اهواز وارد خیابان نجم‌السادات شوید؛ پلاک ۸۱
            (دفتر و انبار) و پلاک ۸۰ (کارگاه سورتینگ) دقیقاً روبه‌روی یکدیگر قرار دارند.
          </p>
          <button
            type="button"
            onClick={() =>
              handleCopy(
                'address',
                `${COMPANY_LEGAL.hqAddress} (کارگاه سورتینگ: پلاک ۸۰)`
              )
            }
            className="mt-3.5 flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold text-white active:bg-white/15"
          >
            {copiedKey === 'address' ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                <span>آدرس کامل اهواز کپی شد</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>کپی نشانی پلاک ۸۰ و ۸۱ اهواز</span>
              </>
            )}
          </button>
        </div>
      </section>

      {/* 3. MOBILE TOUCH-OPTIMIZED CALLBACK FORM */}
      <section className="px-4">
        <div className="rounded-3xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#111827]">
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="m-submitted"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                className="space-y-4 py-4"
              >
                <p className="text-xs font-bold text-[#059669] dark:text-emerald-400">
                  پیام شما با موفقیت ثبت شد
                </p>
                <h2 className="text-xl font-black text-[#0A2540] dark:text-white">
                  تیم ما به‌زودی با شما تماس می‌گیرد
                </h2>
                <p className="text-[15px] leading-[1.85] text-slate-700 dark:text-slate-200">
                  درخواست شما درباره «{topic}» برای شماره{' '}
                  <span className="font-mono font-bold text-[#0A2540] dark:text-white">
                    {normalizeDigits(phone)}
                  </span>{' '}
                  ثبت گردید. اگر مورد شما فوری است همین حالا مستقیم تماس بگیرید.
                </p>
                <div className="flex flex-col gap-2.5 pt-2">
                  <a
                    href={`tel:${COMPANY_LEGAL.directPhone}`}
                    className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#F59E0B] px-5 py-3 text-sm font-black text-[#070B14]"
                  >
                    <PhoneCall className="h-4 w-4" />
                    <span>تماس مستقیم با {COMPANY_LEGAL.directPhone}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setPhone('');
                      setMessage('');
                    }}
                    className="flex min-h-11 w-full items-center justify-center rounded-xl border border-slate-300 px-4 py-2 text-xs font-bold text-slate-700 dark:border-slate-700 dark:text-slate-200"
                  >
                    ارسال پیام جدید
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="m-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <p className="text-xs font-semibold text-[#059669] dark:text-emerald-400">
                  فرم کوتاه درخواست تماس
                </p>
                <h2 className="mt-1 text-xl font-black text-[#0A2540] dark:text-white">
                  شماره بگذارید تا با شما تماس بگیریم
                </h2>

                <form onSubmit={handleSubmit} className="mt-5 space-y-5" noValidate>
                  <div>
                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      موضوع تماس را انتخاب کنید
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {CONTACT_TOPICS.map((item) => {
                        const active = topic === item;
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => setTopic(item)}
                            className={`min-h-10 rounded-xl px-3.5 py-2 text-xs font-bold transition-colors ${
                              active
                                ? 'bg-[#0A2540] text-white dark:bg-[#F59E0B] dark:text-[#070B14]'
                                : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                            }`}
                          >
                            {item}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="m-contact-name"
                      className="block text-xs font-bold text-slate-700 dark:text-slate-300"
                    >
                      نام و نام خانوادگی *
                    </label>
                    <input
                      id="m-contact-name"
                      type="text"
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="نام شما یا نام مجموعه"
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-4 py-3 text-[15px] text-[#0A2540] placeholder:text-slate-400 focus:border-[#0A2540] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-[#0B0F19] dark:text-slate-100 dark:focus:border-[#F59E0B]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="m-contact-phone"
                      className="block text-xs font-bold text-slate-700 dark:text-slate-300"
                    >
                      شماره تماس شما *
                    </label>
                    <input
                      id="m-contact-phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      dir="ltr"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="0916..."
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-4 py-3 text-left font-mono text-[15px] text-[#0A2540] placeholder:text-slate-400 focus:border-[#0A2540] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-[#0B0F19] dark:text-slate-100 dark:focus:border-[#F59E0B]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="m-contact-msg"
                      className="block text-xs font-bold text-slate-700 dark:text-slate-300"
                    >
                      توضیح کوتاه *
                    </label>
                    <textarea
                      id="m-contact-msg"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="نیاز، زمان تحویل یا سوال خود را کوتاه بنویسید..."
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-4 py-3 text-[15px] leading-7 text-[#0A2540] placeholder:text-slate-400 focus:border-[#0A2540] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-[#0B0F19] dark:text-slate-100 dark:focus:border-[#F59E0B]"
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

                  <button
                    type="submit"
                    className="flex min-h-12 w-full items-center justify-center rounded-xl bg-[#0A2540] px-6 py-3 text-[15px] font-extrabold text-white active:scale-[0.98] transition-transform dark:bg-[#F59E0B] dark:text-[#070B14]"
                  >
                    ثبت درخواست تماس
                  </button>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}

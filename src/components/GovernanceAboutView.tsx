import React, { useState } from 'react';
import { ArrowLeft, Check, Copy } from 'lucide-react';
import { motion } from 'motion/react';
import {
  BOARD_MEMBERS,
  COMPANY_LEGAL,
  MEDIA_ASSETS,
  PageId,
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
import { BrandLogo } from './BrandLogo';
import { PageBreadcrumb } from './PageBreadcrumb';
import { SafeImage } from './SafeImage';

interface GovernanceAboutViewProps {
  onNavigate: (page: PageId) => void;
}

export function GovernanceAboutView({ onNavigate }: GovernanceAboutViewProps) {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(key);
      window.setTimeout(() => setCopiedField(null), 1800);
    } catch {
      setCopiedField(null);
    }
  };

  const go = (e: React.MouseEvent, page: PageId) => {
    e.preventDefault();
    onNavigate(page);
  };

  const legalRows = [
    {
      key: 'fullName',
      label: 'نام رسمی ثبت‌شده',
      value: COMPANY_LEGAL.fullName,
      copyValue: COMPANY_LEGAL.fullName,
    },
    {
      key: 'reg',
      label: 'شماره ثبت (اهواز)',
      value: COMPANY_LEGAL.registrationNumber,
      copyValue: COMPANY_LEGAL.registrationNumberLatin,
    },
    {
      key: 'nationalId',
      label: 'شناسه ملی',
      value: COMPANY_LEGAL.nationalId,
      copyValue: COMPANY_LEGAL.nationalIdLatin,
    },
    {
      key: 'economicCode',
      label: 'کد اقتصادی (سامانه مودیان)',
      value: COMPANY_LEGAL.economicCode,
      copyValue: COMPANY_LEGAL.economicCodeLatin,
    },
    {
      key: 'established',
      label: 'تاریخ تأسیس رسمی',
      value: COMPANY_LEGAL.establishedDate,
      copyValue: COMPANY_LEGAL.establishedDate,
    },
    {
      key: 'renewal',
      label: 'تمدید رسمی هیئت‌مدیره',
      value: `${COMPANY_LEGAL.boardRenewalDate} (${COMPANY_LEGAL.boardRenewalNote})`,
      copyValue: COMPANY_LEGAL.boardRenewalDate,
    },
    {
      key: 'latestChange',
      label: 'آخرین تغییرات ثبت‌شده',
      value: COMPANY_LEGAL.latestChange,
      copyValue: COMPANY_LEGAL.hqAddress,
    },
  ];

  return (
    <div>
      {/* Parallax Photographic Header */}
      <section className="relative overflow-hidden bg-[#070B14] py-14 text-white sm:py-24">
        <ParallaxHeroMedia>
          <SafeImage
            src={MEDIA_ASSETS.dawnMarketProduce}
            alt="مدیریت مستقیم خرید سحرگاهی مواد غذایی شرکت خدماتی بازرگانی امیر پرتو سازگار اهواز"
            loading="eager"
            fetchPriority="high"
            width={1280}
            height={720}
            className="h-full w-full object-cover opacity-35"
          />
        </ParallaxHeroMedia>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-l from-[#070B14]/95 via-[#070B14]/82 to-[#070B14]/50"
        />
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
          <PageBreadcrumb currentPage="about" onNavigate={onNavigate} />

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
            className="text-xs font-semibold text-[#F59E0B]"
          >
            شفافیت ثبتی و ساختار مدیریتی واقعی
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06, ease: EASE_OUT_EXPO }}
            className="mt-2.5 max-w-3xl font-black leading-snug tracking-tight text-white"
            style={{ fontSize: 'clamp(1.7rem, 4.4vw, 3rem)' }}
          >
            افراد واقعی پشت هر قرارداد و هر تحویل
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12, ease: EASE_OUT_EXPO }}
            className="mt-3.5 max-w-2xl text-[15px] leading-8 text-slate-200 sm:text-base sm:text-slate-300"
          >
            شرکت خدماتی بازرگانی امیر پرتو سازگار (سهامی خاص) از دی‌ماه ۱۴۰۱ با شماره ثبت
            ۵۷۳۵۶ در اهواز فعالیت می‌کند. یک تیم متمرکز با تخصص‌های مکمل حقوق، مهندسی
            کامپیوتر و جامعه‌شناسی که مستقیماً پای کار روزانه ایستاده‌اند.
          </motion.p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20">
        {/* Board of Directors — Staggered Editorial Columns */}
        <section aria-labelledby="board-heading">
          <Reveal>
            <p className="text-xs font-semibold text-[#059669] dark:text-emerald-400">
              ترکیب هیئت‌مدیره · تمدید معتبر ۲ ساله از ۱۴۰۳/۱۰/۲۱
            </p>
            <h2
              id="board-heading"
              className="mt-2 text-2xl font-black leading-snug text-[#0A2540] dark:text-slate-50 sm:text-3xl"
            >
              سرمایه انسانی مدیریتی شرکت
            </h2>
          </Reveal>

          <StaggerContainer className="mt-8 grid grid-cols-1 gap-7 sm:mt-10 sm:gap-8 lg:grid-cols-3">
            {BOARD_MEMBERS.map((member, index) => (
              <StaggerItem key={member.name}>
                <article className="flex h-full flex-col justify-between border-t-2 border-[#0A2540] pt-5 dark:border-[#F59E0B] sm:pt-6">
                  <div>
                    <div className="flex items-center justify-between text-xs tabular-nums">
                      <span className="font-mono font-bold text-[#F59E0B]">
                        0{index + 1}
                      </span>
                      <span className="font-bold text-[#0A2540] dark:text-slate-200">
                        {member.shares}
                      </span>
                    </div>

                    <h3 className="mt-3.5 text-xl font-black text-[#0A2540] dark:text-slate-50 sm:mt-4 sm:text-2xl">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-sm font-bold text-[#059669] dark:text-emerald-400">
                      {member.role}
                    </p>
                    {member.signatureRight && (
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        {member.signatureRight}
                      </p>
                    )}

                    <p className="mt-3.5 text-xs font-semibold text-slate-600 dark:text-slate-400 sm:mt-4">
                      {member.education}
                    </p>

                    <p className="mt-3 text-[15px] leading-8 text-slate-700 dark:text-slate-200 sm:text-sm sm:leading-7 sm:text-slate-600 sm:dark:text-slate-300">
                      {member.responsibility}
                    </p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </section>

        {/* Official Registration Verification Sheet with Spotlight */}
        <Reveal className="mt-16 sm:mt-20">
          <SpotlightCard className="rounded-2xl bg-[#070B14] p-5 text-white sm:rounded-3xl sm:p-10">
            <div className="relative z-10">
              <div className="flex flex-col gap-3 border-b border-white/15 pb-5 sm:flex-row sm:items-end sm:justify-between sm:pb-6">
                <div className="flex items-center gap-3.5">
                  <BrandLogo size="lg" />
                  <div>
                    <p className="text-xs font-semibold text-emerald-400">
                      قابل استعلام در روزنامه رسمی و سامانه مودیان
                    </p>
                    <h2 className="mt-1.5 text-2xl font-black text-white">
                      شناسنامه ثبتی و مالیاتی شرکت
                    </h2>
                  </div>
                </div>
                <p className="text-xs text-slate-400">
                  برای کپی مستقیم اطلاعات فاکتور رسمی روی هر ردیف کلیک کنید
                </p>
              </div>

              <dl className="mt-2 divide-y divide-white/10">
                {legalRows.map((row) => (
                  <div
                    key={row.key}
                    className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <dt className="text-xs font-medium text-slate-400 sm:w-64 shrink-0">
                      {row.label}
                    </dt>
                    <dd className="flex flex-1 flex-col items-start justify-between gap-2.5 sm:flex-row sm:items-center sm:gap-4">
                      <span className="text-[15px] font-bold leading-7 text-white tabular-nums sm:text-sm">
                        {row.value}
                      </span>
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.94 }}
                        onClick={() => handleCopy(row.key, row.copyValue)}
                        aria-label={`کپی ${row.label}`}
                        className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-lg border border-white/15 px-3 text-xs text-slate-200 transition-colors hover:bg-white/10"
                      >
                        {copiedField === row.key ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-400" />
                            <span>کپی شد</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>کپی</span>
                          </>
                        )}
                      </motion.button>
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-7 flex flex-col gap-4 border-t border-white/15 pt-6 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                <div className="space-y-2">
                  <p className="text-xs leading-6 text-slate-300">
                    ما از بازدید حضوری مسئولان خرید و کارشناسان تدارکات در خیابان نجم‌السادات استقبال می‌کنیم.
                  </p>
                  <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs">
                    <a
                      href={PAGE_PATHS['track-record']}
                      onClick={(e) => go(e, 'track-record')}
                      className="inline-flex items-center gap-1 font-semibold text-amber-300 hover:underline"
                    >
                      <span>مشاهده ۲۱ سابقه اجرایی</span>
                      <ArrowLeft className="h-3 w-3" />
                    </a>
                    <a
                      href={PAGE_PATHS.facilities}
                      onClick={(e) => go(e, 'facilities')}
                      className="inline-flex items-center gap-1 font-semibold text-emerald-300 hover:underline"
                    >
                      <span>کارگاه پلاک ۸۰ و ناوگان</span>
                      <ArrowLeft className="h-3 w-3" />
                    </a>
                  </div>
                </div>

                <motion.a
                  href={PAGE_PATHS.contact}
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={(e) => go(e, 'contact')}
                  className="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-[#F59E0B] px-5 py-2.5 text-xs font-extrabold text-[#070B14] transition-colors hover:bg-amber-400 sm:min-h-11 sm:w-auto"
                >
                  هماهنگی بازدید حضوری در اهواز
                </motion.a>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>
      </div>
    </div>
  );
}

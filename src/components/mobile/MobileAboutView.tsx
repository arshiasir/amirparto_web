import React, { useState } from 'react';
import { ArrowLeft, Check, Copy, PhoneCall } from 'lucide-react';
import {
  BOARD_MEMBERS,
  COMPANY_LEGAL,
  MOBILE_MEDIA_ASSETS,
  PageId,
} from '../../data/companyData';
import { PAGE_PATHS } from '../../data/seoData';
import { BrandLogo } from '../BrandLogo';
import { PageBreadcrumb } from '../PageBreadcrumb';
import { SafeImage } from '../SafeImage';

interface MobileAboutViewProps {
  onNavigate: (page: PageId) => void;
}

export function MobileAboutView({ onNavigate }: MobileAboutViewProps) {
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

  const go = (e: React.MouseEvent, page: PageId) => {
    e.preventDefault();
    onNavigate(page);
  };

  return (
    <div className="space-y-9 pb-4">
      {/* 3:4 Portrait Mobile Header */}
      <section className="relative overflow-hidden bg-[#070B14] px-4 pb-6 pt-5 text-white">
        <div className="absolute inset-0">
          <SafeImage
            src={MOBILE_MEDIA_ASSETS.cateringCrew}
            alt="تیم اجرایی و مدیریتی شرکت خدماتی بازرگانی امیر پرتو سازگار در اهواز"
            loading="eager"
            fetchPriority="high"
            width={768}
            height={1024}
            className="h-full w-full object-cover opacity-40"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-[#070B14]/82 to-[#070B14]/45"
          />
        </div>

        <div className="relative z-10">
          <PageBreadcrumb currentPage="about" onNavigate={onNavigate} />
          <p className="text-xs font-semibold text-[#F59E0B]">
            شفافیت ثبتی و ساختار مدیریتی واقعی
          </p>
          <h1 className="mt-1.5 text-[26px] font-black leading-[1.35] text-white">
            افراد واقعی پشت هر قرارداد و هر تحویل
          </h1>
          <p className="mt-3 text-[15px] leading-[1.85] text-slate-200">
            شرکت خدماتی بازرگانی امیر پرتو سازگار (سهامی خاص) از دی‌ماه ۱۴۰۱ با شماره ثبت
            ۵۷۳۵۶ در اهواز فعالیت می‌کند. تیمی متمرکز با تخصص‌های مکمل حقوق، مهندسی
            کامپیوتر و جامعه‌شناسی.
          </p>
        </div>
      </section>

      {/* Board of Directors Mobile Cards */}
      <section className="space-y-4 px-4">
        <div>
          <p className="text-xs font-semibold text-[#059669] dark:text-emerald-400">
            ترکیب هیئت‌مدیره · تمدید معتبر ۲ ساله از ۱۴۰۳/۱۰/۲۱
          </p>
          <h2 className="mt-1 text-xl font-black text-[#0A2540] dark:text-white">
            سرمایه انسانی مدیریتی شرکت
          </h2>
        </div>

        <div className="space-y-4">
          {BOARD_MEMBERS.map((member, index) => (
            <article
              key={member.name}
              className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#111827]"
            >
              <div className="flex items-center justify-between text-xs tabular-nums">
                <span className="font-mono font-bold text-[#F59E0B]">
                  0{index + 1}
                </span>
                <span className="font-bold text-[#0A2540] dark:text-slate-200">
                  {member.shares}
                </span>
              </div>
              <h3 className="mt-2.5 text-xl font-black text-[#0A2540] dark:text-white">
                {member.name}
              </h3>
              <p className="mt-0.5 text-sm font-bold text-[#059669] dark:text-emerald-400">
                {member.role}
              </p>
              {member.signatureRight && (
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {member.signatureRight}
                </p>
              )}
              <p className="mt-3 text-xs font-semibold text-slate-600 dark:text-slate-400">
                {member.education}
              </p>
              <p className="mt-2.5 border-t border-slate-100 pt-2.5 text-[15px] leading-[1.85] text-slate-700 dark:border-slate-800 dark:text-slate-200">
                {member.responsibility}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Official Registration Sheet with 1-Tap Copy */}
      <section className="px-4">
        <div className="rounded-3xl bg-[#070B14] p-5 text-white">
          <div className="flex items-center gap-3">
            <BrandLogo size="md" />
            <div>
              <p className="text-xs font-semibold text-emerald-400">
                قابل استعلام در روزنامه رسمی و سامانه مودیان
              </p>
              <h2 className="mt-1 text-xl font-black text-white">
                شناسنامه ثبتی و مالیاتی شرکت
              </h2>
            </div>
          </div>
          <p className="mt-1.5 text-xs text-slate-400">
            برای کپی مستقیم اطلاعات فاکتور رسمی روی دکمه کپی هر ردیف بزنید.
          </p>

          <dl className="mt-4 divide-y divide-white/10">
            {legalRows.map((row) => (
              <div key={row.key} className="space-y-2 py-3.5">
                <dt className="text-xs text-slate-400">{row.label}</dt>
                <dd className="flex items-start justify-between gap-3">
                  <span className="text-[15px] font-bold leading-7 text-white tabular-nums">
                    {row.value}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(row.key, row.copyValue)}
                    aria-label={`کپی ${row.label}`}
                    className="inline-flex min-h-9 shrink-0 items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-3 text-xs text-slate-200 active:bg-white/15"
                  >
                    {copiedField === row.key ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span>شد</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>کپی</span>
                      </>
                    )}
                  </button>
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-5 flex flex-col gap-2.5 border-t border-white/10 pt-5">
            <a
              href={`tel:${COMPANY_LEGAL.directPhone}`}
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#F59E0B] px-5 py-3 text-sm font-black text-[#070B14]"
            >
              <PhoneCall className="h-4 w-4" />
              <span>هماهنگی بازدید حضوری: {COMPANY_LEGAL.directPhone}</span>
            </a>
            <a
              href={PAGE_PATHS['track-record']}
              onClick={(e) => go(e, 'track-record')}
              className="flex min-h-11 w-full items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-bold text-white"
            >
              <span>مشاهده ۲۱ سابقه اجرایی شرکت</span>
              <ArrowLeft className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

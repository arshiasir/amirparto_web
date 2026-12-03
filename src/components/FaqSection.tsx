import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { COMPANY_LEGAL, PageId } from '../data/companyData';
import { PAGE_PATHS, SEO_FAQS } from '../data/seoData';
import { EASE_OUT_EXPO, Reveal } from './MotionPrimitives';

interface FaqSectionProps {
  onNavigate: (page: PageId) => void;
}

export function FaqSection({ onNavigate }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string>(SEO_FAQS[0].id);

  return (
    <section
      aria-labelledby="home-faq-heading"
      className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 sm:pb-24"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <p className="text-xs font-semibold text-[#059669] dark:text-emerald-400">
            پاسخ شفاف به پرسش‌های پرتکرار کارفرمایان
          </p>
          <h2
            id="home-faq-heading"
            className="mt-2.5 text-2xl font-black leading-tight text-[#0A2540] dark:text-slate-50 sm:text-3xl"
          >
            سوالات متداول درباره تأمین، زنجیره سرد و همکاری در خوزستان
          </h2>
          <p className="mt-3.5 text-[15px] leading-8 text-slate-600 dark:text-slate-300 sm:text-sm">
            اگر پاسخ سوال خود را اینجا نیافتید، می‌توانید مستقیم با شماره{' '}
            <a
              href={`tel:${COMPANY_LEGAL.directPhone}`}
              dir="ltr"
              className="font-mono font-bold text-[#0A2540] underline decoration-[#F59E0B] underline-offset-4 hover:text-[#059669] dark:text-[#F59E0B]"
            >
              {COMPANY_LEGAL.directPhone}
            </a>{' '}
            تماس بگیرید یا به صفحه{' '}
            <a
              href={PAGE_PATHS.contact}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact');
              }}
              className="font-bold text-[#0A2540] underline decoration-slate-300 underline-offset-4 hover:text-[#059669] dark:text-slate-100 dark:hover:text-[#F59E0B]"
            >
              تماس با تیم ما
            </a>{' '}
            مراجعه کنید.
          </p>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-8">
          <div className="divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-800 dark:border-slate-800">
            {SEO_FAQS.map((faq, index) => {
              const isOpen = openId === faq.id;
              const panelId = `faq-panel-${faq.id}`;
              const buttonId = `faq-trigger-${faq.id}`;
              return (
                <article key={faq.id} className="py-5">
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId(isOpen ? '' : faq.id)}
                      className="flex min-h-11 w-full items-start justify-between gap-4 text-right focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F59E0B]"
                    >
                      <div className="space-y-1">
                        <span className="block text-[11px] font-semibold text-[#059669] dark:text-emerald-400">
                          {String(index + 1).padStart(2, '0')} / {faq.category}
                        </span>
                        <span className="block text-[15px] font-extrabold leading-7 text-[#0A2540] dark:text-slate-100 sm:text-base">
                          {faq.question}
                        </span>
                      </div>
                      <motion.span
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                        aria-hidden="true"
                        className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-500 dark:border-slate-700 dark:text-slate-400"
                      >
                        <ChevronDown className="h-4 w-4" />
                      </motion.span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.26, ease: EASE_OUT_EXPO }}
                        className="overflow-hidden"
                      >
                        <p className="pt-3.5 text-[15px] leading-8 text-slate-700 dark:text-slate-200 sm:text-sm sm:text-slate-600 sm:dark:text-slate-300">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </article>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

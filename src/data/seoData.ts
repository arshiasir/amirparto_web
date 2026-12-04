import {
  BOARD_MEMBERS,
  COMPANY_LEGAL,
  FACILITIES_AND_FLEET,
  MEDIA_ASSETS,
  OPERATIONAL_TIMELINE,
  PageId,
  PROJECT_RECORDS,
  SERVICE_CATEGORIES,
} from './companyData';

export interface RouteSeoConfig {
  id: PageId;
  path: string;
  breadcrumbLabel: string;
  title: string;
  description: string;
  ogImage: string;
  ogImageAlt: string;
  keywords: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

const BASE_PATH = import.meta.env.BASE_URL.replace(/\/+$/, '');
const withBasePath = (path: string) =>
  path === '/' ? `${BASE_PATH}/` : `${BASE_PATH}${path}`;

export const PAGE_PATHS: Record<PageId, string> = {
  home: withBasePath('/'),
  'track-record': withBasePath('/track-record'),
  facilities: withBasePath('/facilities'),
  about: withBasePath('/about'),
  contact: withBasePath('/contact'),
};

export const ROUTE_SEO: Record<PageId, RouteSeoConfig> = {
  home: {
    id: 'home',
    path: PAGE_PATHS.home,
    breadcrumbLabel: 'خانه',
    title: 'امیر پرتو سازگار | تأمین مواد غذایی و لجستیک سرد اهواز',
    description:
      'شرکت امیر پرتو سازگار اهواز (ثبت ۵۷۳۵۶)؛ تأمین بی‌واسطه مواد غذایی، سورتینگ پلاک ۸۰، ناوگان یخچالی ملکی و نیروی کترینگ برای دکل‌ها و فروشگاه‌های خوزستان.',
    ogImage: MEDIA_ASSETS.heroCompleteSupply,
    ogImageAlt: 'هاب تدارکات مواد غذایی و ناوگان یخچالی امیر پرتو سازگار در اهواز',
    keywords: [
      'امیر پرتو سازگار',
      'تأمین مواد غذایی اهواز',
      'لجستیک سرد خوزستان',
      'تأمین دکل‌های نفتی خوزستان',
      'سورتینگ و بسته‌بندی تره‌بار اهواز',
      'کترینگ و نیروی انسانی کمپ نفتی',
      'مناقصات سامانه ستاد خوزستان',
      'حمل یخچالی اهواز',
    ],
  },
  'track-record': {
    id: 'track-record',
    path: PAGE_PATHS['track-record'],
    breadcrumbLabel: 'سوابق اجرایی',
    title: 'سوابق اجرایی و قراردادها | امیر پرتو سازگار اهواز',
    description:
      'مشاهده ۲۱ سابقه اجرایی واقعی امیر پرتو سازگار در تأمین هایپراستار اهواز، دکل‌های ۲۰۱ تا ۲۰۸ اکتشافات نفت، کریت کمپ و ۵ مناقصه دولتی سامانه ستاد خوزستان.',
    ogImage: MEDIA_ASSETS.desertRigSupply,
    ogImageAlt: 'کامیونت یخچالی امیر پرتو سازگار در مسیر تأمین دکل‌های حفاری خوزستان',
    keywords: [
      'سوابق اجرایی امیر پرتو سازگار',
      'تأمین مواد غذایی دکل حفاری خوزستان',
      'تأمین هایپراستار اهواز',
      'مناقصات غذایی سامانه ستاد اهواز',
      'پیمانکار تدارکات نفت خوزستان',
    ],
  },
  facilities: {
    id: 'facilities',
    path: PAGE_PATHS.facilities,
    breadcrumbLabel: 'امکانات و ناوگان',
    title: 'کارگاه سورتینگ پلاک ۸۰ و ناوگان یخچالی | امیر پرتو سازگار',
    description:
      'آشنایی با هاب نجم‌السادات اهواز (پلاک ۸۰ و ۸۱)، انبار کالاهای خشک، کامیونت ۵ تن ایسوزو یخچالی، وانت پراید یخچالی و ۸ گروه خدمات غذایی و نیروی انسانی.',
    ogImage: MEDIA_ASSETS.workshopSortingHygiene,
    ogImageAlt: 'کارگاه مکانیزه سورتینگ و بسته‌بندی بهداشتی پلاک ۸۰ خیابان نجم‌السادات اهواز',
    keywords: [
      'کارگاه سورتینگ اهواز',
      'بسته‌بندی بهداشتی تره‌بار اهواز',
      'کامیونت ایسوزو یخچالی اهواز',
      'وانت یخچالی اهواز',
      'تأمین کادر آشپزی دکل نفتی',
      'خیابان نجم‌السادات اهواز پلاک ۸۰',
    ],
  },
  about: {
    id: 'about',
    path: PAGE_PATHS.about,
    breadcrumbLabel: 'درباره و ثبت',
    title: 'مشخصات ثبتی و هیئت‌مدیره | شرکت امیر پرتو سازگار اهواز',
    description:
      'اطلاعات رسمی ثبتی شرکت خدماتی بازرگانی امیر پرتو سازگار (سهامی خاص) به شماره ثبت ۵۷۳۵۶ اهواز، شناسه ملی ۱۴۰۱۳۰۷۴۵۳۲ و معرفی اعضای هیئت‌مدیره.',
    ogImage: MEDIA_ASSETS.dawnMarketProduce,
    ogImageAlt: 'مدیریت مستقیم خرید سحرگاهی مواد غذایی شرکت امیر پرتو سازگار در اهواز',
    keywords: [
      'شماره ثبت ۵۷۳۵۶ اهواز',
      'شناسه ملی ۱۴۰۱۳۰۷۴۵۳۲',
      'امیر خانی امیر پرتو سازگار',
      'شرکت خدماتی بازرگانی اهواز',
      'فاکتور رسمی سامانه مودیان خوزستان',
    ],
  },
  contact: {
    id: 'contact',
    path: PAGE_PATHS.contact,
    breadcrumbLabel: 'تماس با ما',
    title: 'تماس مستقیم و آدرس اهواز | امیر پرتو سازگار (09120700759)',
    description:
      'تماس مستقیم با تیم امیر پرتو سازگار اهواز به شماره 09120700759 و نشانی دفتر مرکزی و کارگاه سورتینگ در خیابان نجم‌السادات، روبه‌روی نمایشگاه بین‌المللی، پلاک ۸۰ و ۸۱.',
    ogImage: MEDIA_ASSETS.heroColdLogistics,
    ogImageAlt: 'تماس و بازدید حضوری از هاب لجستیک سرد امیر پرتو سازگار در خیابان نجم‌السادات اهواز',
    keywords: [
      'تماس با امیر پرتو سازگار',
      'آدرس امیر پرتو سازگار اهواز',
      '09120700759',
      'خیابان نجم‌السادات اهواز پلاک ۸۱',
      'روبه‌روی نمایشگاه بین‌المللی اهواز',
    ],
  },
};

export const SEO_FAQS: FaqItem[] = [
  {
    id: 'small-orders',
    category: 'سفارش‌های خرد و فوری',
    question: 'آیا برای همکاری با امیر پرتو سازگار حتماً باید قرارداد کلان یا حجم خرید بالا داشته باشیم؟',
    answer:
      'خیر. ساختار عملیاتی ما در خیابان نجم‌السادات اهواز به‌گونه‌ای چیده شده که در کنار قراردادهای مستمر دکل‌ها و هایپرمارکت‌ها، سفارش‌های خرد، تک‌مرحله‌ای و کسری‌های فوری آشپزخانه‌ها و فروشگاه‌ها نیز همان روز با وانت پراید یخچالی ملکی تحویل داده می‌شود.',
  },
  {
    id: 'cold-chain',
    category: 'زنجیره سرد خوزستان',
    question: 'حفظ سلامت و تازگی گوشت، مرغ گرم و تره‌بار در گرمای تابستان خوزستان چگونه تضمین می‌شود؟',
    answer:
      'تمامی اقلام تره‌بار در کارگاه پلاک ۸۰ شستشو، سورت و وکیوم می‌شوند و بلافاصله با ناوگان یخچالی ۱۰۰٪ ملکی شرکت (کامیونت ۵ تن ایسوزو یخچالی برای مسیرهای بین‌شهری و بیابانی دکل‌ها و وانت پراید یخچالی برای درون‌شهری اهواز) بدون وابستگی به باربری متفرقه حمل می‌گردند.',
  },
  {
    id: 'official-invoice',
    category: 'فاکتور رسمی و سامانه ستاد',
    question: 'آیا شرکت امیر پرتو سازگار فاکتور رسمی سامانه مودیان صادر می‌کند و در سامانه ستاد فعال است؟',
    answer:
      'بله. شرکت خدماتی بازرگانی امیر پرتو سازگار (سهامی خاص) با شماره ثبت ۵۷۳۵۶ اهواز و شناسه ملی و کد اقتصادی ۱۴۰۱۳۰۷۴۵۳۲، تمامی سفارش‌ها و قراردادهای سازمانی، فروشگاهی و دولتی را با صورت‌حساب رسمی سامانه مودیان و در چارچوب سامانه تدارکات الکترونیکی دولت (ستاد) اجرا می‌کند.',
  },
  {
    id: 'manpower-catering',
    category: 'نیروی انسانی و کترینگ',
    question: 'علاوه بر تأمین مواد غذایی، چه خدمات نیروی انسانی برای دکل‌های نفتی و کمپ‌ها ارائه می‌دهید؟',
    answer:
      'ما تیم کامل آشپزی و کترینگ صنعتی (سرآشپز، آشپز ایرانی و فرنگی، کمک‌آشپز و کباب‌پز)، کادر پذیرایی و نظافت، پرسنل لاندری، انباردار مکانیزه و نگهبان ۲۴ ساعته را با بیمه تأمین اجتماعی، قرارداد حقوقی شفاف و امکان پیاده‌سازی حساب مشترک کارفرما و پیمانکار تأمین می‌کنیم.',
  },
  {
    id: 'coverage-area',
    category: 'محدوده پوشش جغرافیایی',
    question: 'محدوده ارسال و پشتیبانی تدارکاتی امیر پرتو سازگار کدام شهرها و محورهای خوزستان را پوشش می‌دهد؟',
    answer:
      'مرکز عملیات ما در اهواز (روبه‌روی نمایشگاه بین‌المللی، خیابان نجم‌السادات، پلاک‌های ۸۰ و ۸۱) مستقر است و علاوه بر پوشش روزانه اهواز، محورهای دزفول، شیبان، رامهرمز، بندر ماهشهر و سایت‌های حفاری و کمپ‌های عملیاتی جنوب و جنوب‌غرب کشور را پشتیبانی می‌کنیم.',
  },
  {
    id: 'site-visit',
    category: 'بازدید حضوری و تماس',
    question: 'چگونه می‌توانیم از کارگاه سورتینگ پلاک ۸۰ و انبار بازدید کنیم یا مستقیم با تیم شما تماس بگیریم؟',
    answer:
      'مسئولان خرید و کارشناسان تدارکات می‌توانند با تماس مستقیم به شماره 09120700759 جهت استعلام سریع یا هماهنگی بازدید حضوری از دفتر مرکزی و انبار (پلاک ۸۱) و کارگاه سورتینگ بهداشتی (پلاک ۸۰) در خیابان نجم‌السادات اهواز اقدام کنند.',
  },
];

export function buildStructuredDataGraph(page: PageId, origin: string) {
  const originRoot = origin.replace(/\/$/, '');
  const baseUrl = `${originRoot}${BASE_PATH}`;
  const route = ROUTE_SEO[page];
  const currentUrl = `${originRoot}${route.path}`;
  const ogImageUrl = `${originRoot}${route.ogImage}`;

  const graph: Record<string, unknown>[] = [
    {
      '@type': ['LocalBusiness', 'WholesaleStore'],
      '@id': `${baseUrl}/#organization`,
      name: COMPANY_LEGAL.fullName,
      alternateName: [
        COMPANY_LEGAL.shortName,
        'Amir Parto Sazgar Trading & Services Co.',
      ],
      description: ROUTE_SEO.home.description,
      url: baseUrl,
      logo: `${baseUrl}/favicon-512x512.png`,
      image: [
        `${originRoot}${MEDIA_ASSETS.heroCompleteSupply}`,
        `${originRoot}${MEDIA_ASSETS.workshopSortingHygiene}`,
        `${originRoot}${MEDIA_ASSETS.desertRigSupply}`,
      ],
      telephone: COMPANY_LEGAL.directPhone,
      taxID: COMPANY_LEGAL.economicCodeLatin,
      vatID: COMPANY_LEGAL.nationalIdLatin,
      identifier: [
        {
          '@type': 'PropertyValue',
          name: 'شماره ثبت شرکت‌های اهواز',
          value: COMPANY_LEGAL.registrationNumberLatin,
        },
        {
          '@type': 'PropertyValue',
          name: 'شناسه ملی',
          value: COMPANY_LEGAL.nationalIdLatin,
        },
      ],
      foundingDate: '2023-01-11',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'روبه‌روی نمایشگاه بین‌المللی، خیابان نجم‌السادات، پلاک ۸۰ و ۸۱',
        addressLocality: 'اهواز',
        addressRegion: 'خوزستان',
        addressCountry: 'IR',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 31.3452,
        longitude: 48.6989,
      },
      areaServed: [
        { '@type': 'City', name: 'اهواز' },
        { '@type': 'City', name: 'دزفول' },
        { '@type': 'City', name: 'شیبان' },
        { '@type': 'City', name: 'رامهرمز' },
        { '@type': 'City', name: 'بندر ماهشهر' },
        { '@type': 'AdministrativeArea', name: 'استان خوزستان' },
      ],
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: [
            'Saturday',
            'Sunday',
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
          ],
          opens: '07:30',
          closes: '17:00',
        },
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: COMPANY_LEGAL.directPhone,
        contactType: 'sales',
        areaServed: 'IR-10',
        availableLanguage: ['fa'],
      },
      founder: {
        '@type': 'Person',
        name: BOARD_MEMBERS[0].name,
        jobTitle: BOARD_MEMBERS[0].role,
      },
      employee: BOARD_MEMBERS.map((member) => ({
        '@type': 'Person',
        name: member.name,
        jobTitle: member.role,
        description: member.education,
      })),
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'سبد تأمین مواد غذایی، لجستیک سرد و نیروی انسانی امیر پرتو سازگار',
        itemListElement: SERVICE_CATEGORIES.map((service, index) => ({
          '@type': 'Offer',
          position: index + 1,
          itemOffered: {
            '@type': 'Service',
            name: service.title,
            description: `${service.items.join('، ')}. ${service.smallOrderNote}`,
            areaServed: 'استان خوزستان',
            provider: { '@id': `${baseUrl}/#organization` },
          },
        })),
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${baseUrl}/#website`,
      url: baseUrl,
      name: COMPANY_LEGAL.fullName,
      alternateName: COMPANY_LEGAL.shortName,
      inLanguage: 'fa-IR',
      publisher: { '@id': `${baseUrl}/#organization` },
    },
    {
      '@type': page === 'contact' ? 'ContactPage' : page === 'about' ? 'AboutPage' : 'WebPage',
      '@id': `${currentUrl}#webpage`,
      url: currentUrl,
      name: route.title,
      description: route.description,
      inLanguage: 'fa-IR',
      isPartOf: { '@id': `${baseUrl}/#website` },
      about: { '@id': `${baseUrl}/#organization` },
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: ogImageUrl,
        caption: route.ogImageAlt,
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${currentUrl}#breadcrumb`,
      itemListElement:
        page === 'home'
          ? [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'خانه',
                item: `${baseUrl}/`,
              },
            ]
          : [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'خانه',
                item: `${baseUrl}/`,
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: route.breadcrumbLabel,
                item: currentUrl,
              },
            ],
    },
  ];

  if (page === 'home') {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${baseUrl}/#faq`,
      mainEntity: SEO_FAQS.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

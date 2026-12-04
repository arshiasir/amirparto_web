import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

const SITE_ORIGIN = 'https://amirparto.ir';

const SPA_ROUTE_SEO: Record<
  string,
  {
    title: string;
    description: string;
    keywords: string;
    ogImage: string;
    ogImageAlt: string;
  }
> = {
  'track-record': {
    title: 'سوابق اجرایی و قراردادها | امیر پرتو سازگار اهواز',
    description:
      'مشاهده ۲۱ سابقه اجرایی واقعی امیر پرتو سازگار در تأمین هایپراستار اهواز، دکل‌های ۲۰۱ تا ۲۰۸ اکتشافات نفت، کریت کمپ و ۵ مناقصه دولتی سامانه ستاد خوزستان.',
    keywords:
      'سوابق اجرایی امیر پرتو سازگار, تأمین مواد غذایی دکل حفاری خوزستان, تأمین هایپراستار اهواز, مناقصات غذایی سامانه ستاد اهواز, پیمانکار تدارکات نفت خوزستان',
    ogImage: `${SITE_ORIGIN}/src/assets/images/desert_rig_supply_1795772225292.jpg`,
    ogImageAlt: 'کامیونت یخچالی امیر پرتو سازگار در مسیر تأمین دکل‌های حفاری خوزستان',
  },
  facilities: {
    title: 'کارگاه سورتینگ پلاک ۸۰ و ناوگان یخچالی | امیر پرتو سازگار',
    description:
      'آشنایی با هاب نجم‌السادات اهواز (پلاک ۸۰ و ۸۱)، انبار کالاهای خشک، کامیونت ۵ تن ایسوزو یخچالی، وانت پراید یخچالی و ۸ گروه خدمات غذایی و نیروی انسانی.',
    keywords:
      'کارگاه سورتینگ اهواز, بسته‌بندی بهداشتی تره‌بار اهواز, کامیونت ایسوزو یخچالی اهواز, وانت یخچالی اهواز, تأمین کادر آشپزی دکل نفتی, خیابان نجم‌السادات اهواز پلاک ۸۰',
    ogImage: `${SITE_ORIGIN}/src/assets/images/workshop_sorting_hygiene_1795772223078.jpg`,
    ogImageAlt: 'کارگاه مکانیزه سورتینگ و بسته‌بندی بهداشتی پلاک ۸۰ خیابان نجم‌السادات اهواز',
  },
  about: {
    title: 'مشخصات ثبتی و هیئت‌مدیره | شرکت امیر پرتو سازگار اهواز',
    description:
      'اطلاعات رسمی ثبتی شرکت خدماتی بازرگانی امیر پرتو سازگار (سهامی خاص) به شماره ثبت ۵۷۳۵۶ اهواز، شناسه ملی ۱۴۰۱۳۰۷۴۵۳۲ و معرفی اعضای هیئت‌مدیره.',
    keywords:
      'شماره ثبت ۵۷۳۵۶ اهواز, شناسه ملی ۱۴۰۱۳۰۷۴۵۳۲, امیر خانی امیر پرتو سازگار, شرکت خدماتی بازرگانی اهواز, فاکتور رسمی سامانه مودیان خوزستان',
    ogImage: `${SITE_ORIGIN}/src/assets/images/dawn_market_produce_1795772224506.jpg`,
    ogImageAlt: 'مدیریت مستقیم خرید سحرگاهی مواد غذایی شرکت امیر پرتو سازگار در اهواز',
  },
  contact: {
    title: 'تماس مستقیم و آدرس اهواز | امیر پرتو سازگار (09120700759)',
    description:
      'تماس مستقیم با تیم امیر پرتو سازگار اهواز به شماره 09120700759 و نشانی دفتر مرکزی و کارگاه سورتینگ در خیابان نجم‌السادات، روبه‌روی نمایشگاه بین‌المللی، پلاک ۸۰ و ۸۱.',
    keywords:
      'تماس با امیر پرتو سازگار, آدرس امیر پرتو سازگار اهواز, 09120700759, خیابان نجم‌السادات اهواز پلاک ۸۱, روبه‌روی نمایشگاه بین‌المللی اهواز',
    ogImage: `${SITE_ORIGIN}/src/assets/images/hero_cold_logistics_1795772222972.jpg`,
    ogImageAlt: 'تماس و بازدید حضوری از هاب لجستیک سرد امیر پرتو سازگار در خیابان نجم‌السادات اهواز',
  },
};

function renderRouteHtml(baseHtml: string, route: string): string {
  const seo = SPA_ROUTE_SEO[route];
  if (!seo) return baseHtml;
  const url = `${SITE_ORIGIN}/${route}`;

  return baseHtml
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${seo.title}</title>`)
    .replace(
      /<meta\s+name="description"[\s\S]*?\/>/,
      `<meta name="description" content="${seo.description}" />`
    )
    .replace(
      /<meta\s+name="keywords"[\s\S]*?\/>/,
      `<meta name="keywords" content="${seo.keywords}" />`
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
      `<link rel="canonical" href="${url}" />`
    )
    .replace(
      /<link\s+rel="alternate"\s+hreflang="fa-IR"\s+href="[^"]*"\s*\/>/,
      `<link rel="alternate" hreflang="fa-IR" href="${url}" />`
    )
    .replace(
      /<link\s+rel="alternate"\s+hreflang="x-default"\s+href="[^"]*"\s*\/>/,
      `<link rel="alternate" hreflang="x-default" href="${url}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:url" content="${url}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:title" content="${seo.title}" />`
    )
    .replace(
      /<meta\s+property="og:description"[\s\S]*?\/>/,
      `<meta property="og:description" content="${seo.description}" />`
    )
    .replace(
      /<meta\s+property="og:image"[\s\S]*?\/>/,
      `<meta property="og:image" content="${seo.ogImage}" />`
    )
    .replace(
      /<meta\s+property="og:image:secure_url"[\s\S]*?\/>/,
      `<meta property="og:image:secure_url" content="${seo.ogImage}" />`
    )
    .replace(
      /<meta\s+property="og:image:alt"[\s\S]*?\/>/,
      `<meta property="og:image:alt" content="${seo.ogImageAlt}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:title" content="${seo.title}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"[\s\S]*?\/>/,
      `<meta name="twitter:description" content="${seo.description}" />`
    )
    .replace(
      /<meta\s+name="twitter:image"[\s\S]*?\/>/,
      `<meta name="twitter:image" content="${seo.ogImage}" />`
    )
    .replace(
      /<meta\s+name="twitter:image:alt"[\s\S]*?\/>/,
      `<meta name="twitter:image:alt" content="${seo.ogImageAlt}" />`
    );
}

export default defineConfig(() => {
  const rawBase = process.env.VITE_BASE_PATH || '/';
  const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;

  return {
    base,
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds, and creates SPA fallback files for GitHub Pages.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }

          const indexHtmlPath = path.resolve(distDir, 'index.html');
          if (fs.existsSync(indexHtmlPath)) {
            const baseHtml = fs.readFileSync(indexHtmlPath, 'utf-8');
            fs.copyFileSync(indexHtmlPath, path.resolve(distDir, '404.html'));
            for (const route of Object.keys(SPA_ROUTE_SEO)) {
              const routeDir = path.resolve(distDir, route);
              fs.mkdirSync(routeDir, {recursive: true});
              fs.writeFileSync(
                path.resolve(routeDir, 'index.html'),
                renderRouteHtml(baseHtml, route),
                'utf-8'
              );
            }
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});

import { ChevronLeft } from 'lucide-react';
import { PageId } from '../data/companyData';
import { PAGE_PATHS, ROUTE_SEO } from '../data/seoData';

interface PageBreadcrumbProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

export function PageBreadcrumb({ currentPage, onNavigate }: PageBreadcrumbProps) {
  const current = ROUTE_SEO[currentPage];

  return (
    <nav aria-label="مسیر صفحه" className="mb-5">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs text-slate-400">
        <li>
          <a
            href={PAGE_PATHS.home}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
            className="transition-colors hover:text-[#F59E0B]"
          >
            خانه
          </a>
        </li>
        <li aria-hidden="true">
          <ChevronLeft className="h-3.5 w-3.5 text-slate-500" />
        </li>
        <li aria-current="page" className="font-semibold text-slate-200">
          {current.breadcrumbLabel}
        </li>
      </ol>
    </nav>
  );
}

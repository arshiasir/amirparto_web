import { BRAND_LOGO_URL, COMPANY_LEGAL } from '../data/companyData';

interface BrandLogoProps {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<BrandLogoProps['size']>, string> = {
  xs: 'h-6 w-6 rounded-md p-1',
  sm: 'h-8 w-8 rounded-lg p-1.5',
  md: 'h-9 w-9 rounded-xl p-1.5',
  lg: 'h-12 w-12 rounded-2xl p-2',
};

export function BrandLogo({ size = 'md', className = '' }: BrandLogoProps) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center bg-white shadow-sm ring-1 ring-slate-200/80 ${SIZE_CLASSES[size]} ${className}`}
    >
      <img
        src={BRAND_LOGO_URL}
        alt={`لوگو ${COMPANY_LEGAL.shortName}`}
        width={512}
        height={453}
        decoding="async"
        className="h-full w-full object-contain"
      />
    </span>
  );
}

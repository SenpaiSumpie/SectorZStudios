import { SpectrumBar } from '@/components/brand/SpectrumBar';
import type { Band } from '@/components/brand/spectrum';

/** The bar that opens every inner page. The footer's bar closes it, as in the logo. */
export function PageBar({ band }: { band?: Band }) {
  return <SpectrumBar band={band} className="page-bar" />;
}

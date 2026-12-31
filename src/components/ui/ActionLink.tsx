import Link from 'next/link';
import { cn } from '@/lib/utils';

export function ActionLink({ href, children, variant = 'primary', className }: {
  href: string;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  className?: string;
}) {
  const classes = cn('action-link', `action-link--${variant}`, className);
  return href.startsWith('/')
    ? <Link href={href} className={classes}><span>{children}</span></Link>
    : <a href={href} className={classes}><span>{children}</span><span aria-hidden="true">↗</span></a>;
}

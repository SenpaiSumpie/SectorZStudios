import Link from 'next/link';
import { cn } from '@/lib/utils';

export function ActionLink({ href, children, variant = 'primary', className }: {
  href: string;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  className?: string;
}) {
  const content = <>{children}<span aria-hidden="true" className="action-arrow">↗</span></>;
  const classes = cn('action-link', `action-link--${variant}`, className);
  return href.startsWith('/')
    ? <Link href={href} className={classes}>{content}</Link>
    : <a href={href} className={classes}>{content}</a>;
}

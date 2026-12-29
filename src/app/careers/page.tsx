import { ActionLink } from '@/components/ui/ActionLink';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'About working at Sector Z', robots: { index: false, follow: true } };
export default function CareersPage() {
  return <section className="site-shell page-section status-page">
    <p className="eyebrow">SECTOR Z STUDIOS</p>
    <h1 className="page-heading">A solo<br /><em>independent studio.</em></h1>
    <p className="page-lead">Sector Z Studios is currently one developer, focused on bringing Reverie of Fear to release.</p>
    <ActionLink href="/games/reverie-of-fear">Explore Reverie of Fear</ActionLink>
  </section>;
}

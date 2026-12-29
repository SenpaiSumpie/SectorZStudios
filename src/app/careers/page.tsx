import { PageBar } from '@/components/PageBar';
import { ActionLink } from '@/components/ui/ActionLink';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'About working at Sector Z', robots: { index: false, follow: true } };
export default function CareersPage() {
  return (
    <>
      <PageBar />
      <section className="site-shell page-top status-page">
        <h1 className="heading">A solo studio</h1>
        <p className="lead">Sector Z Studios is currently one developer, focused on bringing Reverie of Fear to release.</p>
        <ActionLink href="/games/reverie-of-fear">See Reverie of Fear</ActionLink>
      </section>
    </>
  );
}

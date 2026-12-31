import { ActionLink } from '@/components/ui/ActionLink';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'About working at Sector Z', robots: { index: false, follow: true } };
export default function CareersPage() {
  return (
    <>
      <section className="site-shell page-top status-page">
        <h1 className="heading">No open roles</h1>
        <p className="lead">There are no roles to apply for at Sector Z Studios right now.</p>
        <ActionLink href="/games">See the games</ActionLink>
      </section>
    </>
  );
}

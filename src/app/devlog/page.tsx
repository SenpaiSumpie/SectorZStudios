import { ActionLink } from '@/components/ui/ActionLink';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Development Updates', robots: { index: false, follow: true } };
export default function DevlogPage() {
  return (
    <>
      <section className="site-shell page-top status-page">
        <h1 className="heading">Development updates</h1>
        <p className="lead">There are no published updates here yet. Take a look at the games in the meantime.</p>
        <ActionLink href="/games">See the games</ActionLink>
      </section>
    </>
  );
}

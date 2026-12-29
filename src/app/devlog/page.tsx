import { PageBar } from '@/components/PageBar';
import { ActionLink } from '@/components/ui/ActionLink';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Development Updates', robots: { index: false, follow: true } };
export default function DevlogPage() {
  return (
    <>
      <PageBar />
      <section className="site-shell page-top status-page">
        <h1 className="heading">Development updates</h1>
        <p className="lead">There are no published updates here yet. Explore Reverie of Fear to learn about the game.</p>
        <ActionLink href="/games/reverie-of-fear">See Reverie of Fear</ActionLink>
      </section>
    </>
  );
}

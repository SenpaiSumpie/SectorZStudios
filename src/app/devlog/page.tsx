import { ActionLink } from '@/components/ui/ActionLink';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Development Updates', robots: { index: false, follow: true } };
export default function DevlogPage() {
  return <section className="site-shell page-section status-page">
    <p className="eyebrow">FROM THE STUDIO</p>
    <h1 className="page-heading">Development<br /><em>updates.</em></h1>
    <p className="page-lead">There are no published updates here yet. Explore Reverie of Fear to learn about the game.</p>
    <ActionLink href="/games/reverie-of-fear">Explore Reverie of Fear</ActionLink>
  </section>;
}

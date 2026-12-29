import { ActionLink } from '@/components/ui/ActionLink';
export default function NotFound() {
  return <section className="site-shell page-section status-page">
    <p className="eyebrow">404 / NOT FOUND</p>
    <h1 className="page-heading">A wrong<br /><em>turn.</em></h1>
    <p className="page-lead">This page isn&apos;t here. Head back to the studio to find Reverie of Fear.</p>
    <ActionLink href="/">Back to Sector Z</ActionLink>
  </section>;
}

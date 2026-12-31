import { ActionLink } from '@/components/ui/ActionLink';
export default function NotFound() {
  return (
    <>
      <section className="site-shell page-top status-page">
        <h1 className="heading">Page not found</h1>
        <p className="lead">This page isn&apos;t here. Head back to the studio to find our games.</p>
        <ActionLink href="/">Back to Sector Z Studios</ActionLink>
      </section>
    </>
  );
}

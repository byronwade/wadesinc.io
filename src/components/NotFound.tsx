import { AppLink as Link } from "@/components/AppLink";

export function NotFound() {
  return (
    <section className="hero">
      <div className="page-inner">
        <h1 className="page-title">Page not found</h1>
        <p className="lede">That address is not part of this site.</p>
        <div className="hero-actions">
          <Link className="commit" href="/">
            Return home
          </Link>
        </div>
      </div>
    </section>
  );
}

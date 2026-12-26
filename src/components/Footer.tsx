import { AppLink as Link } from "@/components/AppLink";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <p className="footer-meta">{site.name}</p>
          <p className="footer-meta">
            California corporation · {site.year}
          </p>
        </div>
        <p className="footer-meta footer-links">
          <Link href="/papers">Papers</Link>
          <Link href="/letter">Letter</Link>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
      </div>
    </footer>
  );
}

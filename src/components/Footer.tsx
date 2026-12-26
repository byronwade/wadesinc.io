import { AppLink as Link } from "@/components/AppLink";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <p className="footer-meta">
          {site.name} · {site.year}
        </p>
        <p className="footer-meta">
          <Link href="/papers">Papers</Link>
          {" · "}
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
      </div>
    </footer>
  );
}

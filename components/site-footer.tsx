import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <p className="eyebrow">FreshMinds</p>
          <p className="footer-copy">
            Built for Indian students who need paid work, real proof of skill, and a place where zero
            full-time experience is not an automatic rejection.
          </p>
        </div>
        <div className="footer-links">
          <Link href="/jobs">Browse jobs</Link>
          <Link href="/teach">Teach a skill</Link>
          <Link href="/talent">Browse students</Link>
          <Link href="/hire">Hire students</Link>
        </div>
      </div>
    </footer>
  );
}


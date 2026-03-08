import Link from "next/link";

const navItems = [
  { href: "/jobs", label: "Jobs" },
  { href: "/teach", label: "Teach" },
  { href: "/talent", label: "Talent" },
  { href: "/hire", label: "Hire students" },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="shell topbar">
        <Link className="brand" href="/">
          <span className="brand-mark">FM</span>
          <span>
            FreshMinds
            <small>Students-only freelance marketplace</small>
          </span>
        </Link>
        <nav className="nav">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <Link className="button secondary small-button" href="/hire">
          Post a brief
        </Link>
      </div>
    </header>
  );
}


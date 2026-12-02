"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import PortfolioControls from "./portfolio-controls";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Work" },
  { href: "/experience", label: "Experience" },
  { href: "/about", label: "About" },
  { href: "/tools", label: "Tools" },
  { href: "/contact", label: "Contact" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  // On "/", controls live inside the floating Isak gear button & rail without cluttering the hero.
  // We still mount PortfolioControls headlessly (hidden trigger mode) so its dialogs/drawers listen globally!
  if (isHome) {
    return <PortfolioControls headless />;
  }

  return (
    <header className="site-topbar">
      <Link href="/" className="site-brand text-base">
        Abhishek Kachhap<span>.</span>
      </Link>
      <nav className="site-subnav" aria-label="Main navigation">
        {navLinks.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            aria-current={pathname === href ? "page" : undefined}
          >
            {label}
          </Link>
        ))}
        <a href="/Resume.pdf" target="_blank" rel="noopener noreferrer">
          Résumé ↗
        </a>
      </nav>
      <PortfolioControls />
    </header>
  );
}

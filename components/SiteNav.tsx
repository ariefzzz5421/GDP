"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import ThemeToggle from "@/components/ThemeToggle";
import {
  BarChart3,
  Banknote,
  Gem,
  BookOpen,
  GitCompareArrows,
  Globe2,
  History,
  LayoutDashboard,
  Menu,
  Smartphone,
  TrendingUp,
  X,
} from "lucide-react";

const links = [
  { href: "/", label: "Observatory", icon: LayoutDashboard },
  { href: "/history", label: "History", icon: History },
  { href: "/compare", label: "Compare", icon: GitCompareArrows },
  { href: "/rankings", label: "Rankings", icon: BarChart3 },
  { href: "/earth", label: "Earth", icon: Globe2 },
  { href: "/platforms", label: "Platforms", icon: Smartphone },
  { href: "/projection", label: "Projection", icon: TrendingUp },
  { href: "/currency", label: "Currency", icon: Banknote },
  { href: "/networth", label: "Networth", icon: Gem },
  { href: "/methodology", label: "Methodology", icon: BookOpen },
];

/* Header stays clean: brand + Menu button. Every route, the language
   switcher, and the theme toggle live inside the sidebar drawer. */
export default function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = oldOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        className="mobile-nav-toggle sidebar-menu-toggle"
        aria-label={open ? "Close page navigation" : "Open page navigation"}
        aria-controls="mobile-route-drawer"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
      >
        {open ? <X size={20} /> : <Menu size={20} />}
        <span>Menu</span>
      </button>

      {open && (
        <div className="mobile-nav-overlay">
          <button
            type="button"
            className="mobile-nav-backdrop"
            aria-label="Close page navigation"
            onClick={() => setOpen(false)}
          />
          <nav id="mobile-route-drawer" className="mobile-route-drawer" aria-label="Page navigation">
            <div className="mobile-nav-heading">
              <strong>EXPLORE GDP</strong>
              <button type="button" aria-label="Close menu" onClick={() => setOpen(false)}>
                <X size={20} />
              </button>
            </div>
            <div className="mobile-nav-links">
              {links.map(({ href, label, icon: Icon }) => (
                <Link
                  key={href}
                  href={href}
                  aria-current={pathname === href ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  <Icon size={20} strokeWidth={1.8} />
                  <span>{label}</span>
                  {pathname === href && <span className="mobile-nav-active">CURRENT</span>}
                </Link>
              ))}
            </div>
            <LanguageSwitcher variant="drawer" />
            <div className="sidebar-theme-row">
              <span>Theme</span>
              <ThemeToggle />
            </div>
            <p className="sidebar-nav-note">
              <i /> OPEN DATA. OPEN PERSPECTIVES.
            </p>
          </nav>
        </div>
      )}
    </>
  );
}

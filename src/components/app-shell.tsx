"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  BrandMark,
  CategoriesIcon,
  HistoryIcon,
  InsightsIcon,
  SettingsIcon,
  TodayIcon,
} from "@/components/icons";
import { ThemeToggle } from "@/components/theme-toggle";

const items = [
  { href: "/", label: "Today", Icon: TodayIcon },
  { href: "/history", label: "History", Icon: HistoryIcon },
  { href: "/insights", label: "Insights", Icon: InsightsIcon },
  { href: "/categories", label: "Categories", Icon: CategoriesIcon },
  { href: "/settings", label: "Settings", Icon: SettingsIcon },
] as const;

export function AppShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const [online, setOnline] = useState(true);

  useEffect(() => {
    const sync = () => setOnline(navigator.onLine);
    sync();
    addEventListener("online", sync);
    addEventListener("offline", sync);
    return () => {
      removeEventListener("online", sync);
      removeEventListener("offline", sync);
    };
  }, []);

  return (
    <div className="app">
      <div className="shell">
        <aside className="side">
          <div className="sidehead">
            <div className="brand">
              <BrandMark />
              <span>Spenze</span>
            </div>
            <ThemeToggle />
          </div>
          <nav className="sidenav">
            {items.map(({ href, label, Icon }) => (
              <Link className={path === href ? "active" : undefined} key={href} href={href}>
                <Icon size={18} />
                <span>{label}</span>
              </Link>
            ))}
          </nav>
          <div className="sidefoot">Expenses stay in this browser.</div>
        </aside>
        <main className="main">
          <header className="topbar">
            <div className="brand">
              <BrandMark />
              <span>Spenze</span>
            </div>
            <ThemeToggle />
          </header>
          <div className="page-enter" key={path}>
            {children}
          </div>
        </main>
      </div>
      <nav className="bottom">
        {items.map(({ href, label, Icon }) => (
          <Link className={`navitem ${path === href ? "active" : ""}`} key={href} href={href}>
            <span className="navicon">
              <Icon size={22} />
            </span>
            {label}
          </Link>
        ))}
      </nav>
      {!online && <div className="offline">You’re offline — data stays on this device</div>}
    </div>
  );
}

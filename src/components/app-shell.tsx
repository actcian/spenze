"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const items = [
  ["/", "⌂", "Today"],
  ["/history", "◷", "History"],
  ["/insights", "⌁", "Insights"],
  ["/categories", "◇", "Categories"],
  ["/settings", "⚙", "Settings"],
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
          <div className="brand">◎ SpendTrace</div>
          <nav className="sidenav">
            {items.map(([href, icon, label]) => (
              <Link className={path === href ? "active" : undefined} key={href} href={href}>
                {icon}　{label}
              </Link>
            ))}
          </nav>
          <div className="sidefoot">Expenses stay in this browser.</div>
        </aside>
        <main className="main">
          <header className="topbar">
            <div className="brand">◎ SpendTrace</div>
          </header>
          {children}
        </main>
      </div>
      <nav className="bottom">
        {items.map(([href, icon, label]) => (
          <Link className={`navitem ${path === href ? "active" : ""}`} key={href} href={href}>
            <span>{icon}</span>
            {label}
          </Link>
        ))}
      </nav>
      {!online && <div className="offline">You’re offline — data stays on this device</div>}
    </div>
  );
}

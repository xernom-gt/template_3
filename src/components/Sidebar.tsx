"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, LayoutDashboard, Users } from "lucide-react";

const nav = [
  { label: "Dashboard",           href: "/",        icon: LayoutDashboard },
  { label: "Katalog Buku",        href: "/katalog", icon: BookOpen },
  { label: "Manajemen Anggota",   href: "/anggota", icon: Users },
];

export function Sidebar() {
  const path = usePathname();
  return (
    <aside
      className="flex flex-col w-64 shrink-0 h-full"
      style={{
        background: "var(--bg-2)",
        borderRight: "1px solid var(--gold-border)",
      }}
    >
      {/* Logo */}
      <div
        className="flex items-center gap-3 px-6 py-7"
        style={{ borderBottom: "1px solid var(--gold-border)" }}
      >
        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
          style={{
            background: "linear-gradient(135deg, var(--gold) 0%, #8a6520 100%)",
            boxShadow: "0 2px 12px rgba(201,168,76,0.3)",
          }}
        >
          <BookOpen className="w-5 h-5 text-black" strokeWidth={2} />
        </div>
        <div>
          <p
            className="font-serif font-bold text-sm leading-tight italic"
            style={{ color: "var(--gold)" }}
          >
            Pustaka Sentosa
          </p>
          <p className="text-[10px] leading-tight mt-0.5" style={{ color: "var(--text-faint)" }}>
            Admin Dashboard
          </p>
        </div>
      </div>

      {/* Nav label */}
      <p
        className="px-6 pt-6 pb-2 text-[9px] font-semibold uppercase tracking-[0.2em]"
        style={{ color: "var(--text-faint)" }}
      >
        Navigasi
      </p>

      {/* Nav links */}
      <nav className="flex-1 px-3 space-y-1">
        {nav.map(({ label, href, icon: Icon }) => {
          const active = path === href;
          return (
            <Link
              key={href}
              href={href}
              className="group relative flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-150"
              style={{
                background: active ? "var(--gold-glow)" : "transparent",
                color: active ? "var(--gold)" : "var(--text-muted)",
                border: active ? "1px solid var(--gold-border)" : "1px solid transparent",
              }}
            >
              {/* Active left accent */}
              {active && (
                <span
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-r-full"
                  style={{ background: "var(--gold)" }}
                />
              )}
              <Icon
                className="w-4 h-4 shrink-0 transition-colors"
                style={{ color: active ? "var(--gold)" : "var(--text-faint)" }}
              />
              <span className={active ? "gold-shimmer" : ""}>{label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div
        className="px-6 py-5 text-[10px] text-center"
        style={{ color: "var(--text-faint)", borderTop: "1px solid var(--gold-border)" }}
      >
        &copy; {new Date().getFullYear()} Pustaka Sentosa
      </div>
    </aside>
  );
}

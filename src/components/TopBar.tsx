import { Crown } from "lucide-react";

export function TopBar() {
  return (
    <header
      className="h-16 shrink-0 flex items-center justify-between px-8 z-10"
      style={{
        background: "var(--bg-2)",
        borderBottom: "1px solid var(--gold-border)",
      }}
    >
      {/* Breadcrumb / title hint */}
      <div className="flex items-center gap-2">
        <span
          className="w-1 h-4 rounded-full inline-block"
          style={{ background: "var(--gold)" }}
        />
        <span className="text-sm" style={{ color: "var(--text-muted)" }}>
          Perpustakaan Daerah
        </span>
      </div>

      {/* Admin chip */}
      <div
        className="flex items-center gap-3 px-4 py-2 rounded-xl"
        style={{
          background: "var(--surface)",
          border: "1px solid var(--gold-border)",
        }}
      >
        {/* Avatar */}
        <div
          className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
          style={{
            background: "linear-gradient(135deg, var(--gold) 0%, #7a5c1e 100%)",
            color: "#0F0D0A",
          }}
        >
          AS
        </div>
        <div>
          <p className="text-xs font-semibold leading-tight" style={{ color: "var(--text)" }}>
            Admin Sentosa
          </p>
          <p className="text-[9px] leading-tight" style={{ color: "var(--gold-dim)" }}>
            Superadmin
          </p>
        </div>
        <Crown className="w-3.5 h-3.5 ml-1" style={{ color: "var(--gold)" }} />
      </div>
    </header>
  );
}

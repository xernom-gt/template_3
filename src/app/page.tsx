"use client";
import { BookOpen, BookCheck, Users, UserCheck } from "lucide-react";
import { initialBooks, initialMembers } from "@/lib/data";

// ─── Category distribution bar chart (pure CSS) ───────────────────────────────
function CategoryChart({ books }: { books: typeof initialBooks }) {
  const cats = ["Sastra", "Filsafat", "Sains", "Sejarah"] as const;
  const total = books.length || 1;
  const counts = cats.map(c => ({ cat: c, n: books.filter(b => b.kategori === c).length }));
  const max = Math.max(...counts.map(x => x.n), 1);

  return (
    <div className="space-y-3">
      {counts.map(({ cat, n }) => (
        <div key={cat} className="flex items-center gap-3">
          <span className="w-20 text-xs text-right shrink-0" style={{ color: "var(--text-muted)" }}>
            {cat}
          </span>
          <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: "var(--surface-2)" }}>
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{
                width: `${(n / max) * 100}%`,
                background: "linear-gradient(90deg, var(--gold) 0%, #7a5c1e 100%)",
              }}
            />
          </div>
          <span className="w-6 text-xs font-mono" style={{ color: "var(--gold)" }}>{n}</span>
        </div>
      ))}
    </div>
  );
}

// ─── Stat card ────────────────────────────────────────────────────────────────
function StatCard({
  label, value, icon: Icon, accent
}: { label: string; value: string | number; icon: React.ElementType; accent?: boolean }) {
  return (
    <div
      className="flex items-center gap-5 p-6 rounded-2xl"
      style={{
        background: "var(--surface)",
        border: `1px solid ${accent ? "rgba(201,168,76,0.35)" : "var(--gold-border)"}`,
        boxShadow: accent ? "0 0 30px rgba(201,168,76,0.06)" : "none",
      }}
    >
      <div
        className="w-14 h-14 rounded-xl flex items-center justify-center shrink-0"
        style={{
          background: accent
            ? "linear-gradient(135deg, rgba(201,168,76,0.25) 0%, rgba(201,168,76,0.08) 100%)"
            : "var(--surface-2)",
          border: "1px solid var(--gold-border)",
        }}
      >
        <Icon className="w-6 h-6" style={{ color: "var(--gold)" }} />
      </div>
      <div>
        <p className="text-xs uppercase tracking-widest" style={{ color: "var(--text-faint)" }}>
          {label}
        </p>
        <p
          className="font-serif italic text-4xl font-bold mt-1 leading-none"
          style={{ color: accent ? "var(--gold)" : "var(--text)" }}
        >
          {value}
        </p>
      </div>
    </div>
  );
}

// ─── Activity ─────────────────────────────────────────────────────────────────
const activity = [
  { id: 1, log: "Koleksi baru «Sains & Peradaban» ditambahkan ke katalog.",      time: "08:12", tag: "Katalog" },
  { id: 2, log: "Anggota Reza Firmansyah mendaftar — menunggu verifikasi.",       time: "09:05", tag: "Anggota" },
  { id: 3, log: "Hendra Gunawan resmi diaktifkan sebagai anggota perpustakaan.",  time: "09:47", tag: "Anggota" },
  { id: 4, log: "Stok «Zero to One» diperbarui: 3 eksemplar dikembalikan.",       time: "11:30", tag: "Katalog" },
  { id: 5, log: "Dewi Nurhaliza mendaftar sebagai anggota pelajar.",              time: "13:15", tag: "Anggota" },
  { id: 6, log: "Agus Trihandoko ditolak karena dokumen tidak valid.",            time: "14:00", tag: "Anggota" },
];

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function DashboardPage() {
  const totalBuku   = initialBooks.length;
  const tersedia    = initialBooks.filter(b => b.status === "Tersedia").length;
  const pending     = initialMembers.filter(m => m.status === "Pending").length;
  const aktif       = initialMembers.filter(m => m.status === "Aktif").length;

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Page title */}
      <div>
        <h1
          className="font-serif italic text-4xl font-bold"
          style={{ color: "var(--gold)" }}
        >
          Dashboard
        </h1>
        <p className="mt-1 text-sm" style={{ color: "var(--text-muted)" }}>
          Ringkasan operasional Pustaka Sentosa hari ini.
        </p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-5">
        <StatCard label="Total Koleksi"    value={totalBuku} icon={BookOpen}  />
        <StatCard label="Buku Tersedia"    value={tersedia}  icon={BookCheck} accent />
        <StatCard label="Anggota Pending"  value={pending}   icon={Users}     />
        <StatCard label="Anggota Aktif"    value={aktif}     icon={UserCheck} />
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Activity feed */}
        <div
          className="xl:col-span-2 rounded-2xl overflow-hidden"
          style={{ background: "var(--surface)", border: "1px solid var(--gold-border)" }}
        >
          <div
            className="px-6 py-5 flex justify-between items-center"
            style={{ borderBottom: "1px solid var(--gold-border)" }}
          >
            <h2 className="font-serif italic text-2xl" style={{ color: "var(--text)" }}>
              Log Aktivitas
            </h2>
            <span className="text-xs" style={{ color: "var(--text-faint)" }}>Hari ini</span>
          </div>
          <ul className="divide-y" style={{ borderColor: "var(--gold-border)" }}>
            {activity.map(({ id, log, time, tag }) => (
              <li
                key={id}
                className="flex items-start gap-4 px-6 py-4 transition-colors"
                style={{ borderColor: "var(--gold-border)" }}
                onMouseEnter={e => (e.currentTarget.style.background = "var(--gold-glow)")}
                onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
              >
                <span
                  className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                  style={{ background: "var(--gold)", boxShadow: "0 0 6px rgba(201,168,76,0.6)" }}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm leading-snug" style={{ color: "var(--text)" }}>{log}</p>
                  <span
                    className="inline-block mt-1 text-[10px] px-2 py-0.5 rounded-full font-semibold uppercase tracking-wider"
                    style={{
                      background: "rgba(201,168,76,0.1)",
                      color: "var(--gold-dim)",
                      border: "1px solid var(--gold-border)",
                    }}
                  >
                    {tag}
                  </span>
                </div>
                <span className="text-xs font-mono shrink-0 mt-1" style={{ color: "var(--text-faint)" }}>
                  {time}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Category chart */}
        <div
          className="rounded-2xl p-6"
          style={{ background: "var(--surface)", border: "1px solid var(--gold-border)" }}
        >
          <h2 className="font-serif italic text-2xl mb-6" style={{ color: "var(--text)" }}>
            Sebaran Koleksi
          </h2>
          <CategoryChart books={initialBooks} />

          {/* Totals */}
          <div className="mt-8 pt-5" style={{ borderTop: "1px solid var(--gold-border)" }}>
            <div className="flex justify-between text-xs" style={{ color: "var(--text-muted)" }}>
              <span>Total judul</span>
              <span className="font-mono font-bold" style={{ color: "var(--gold)" }}>
                {initialBooks.length}
              </span>
            </div>
            <div className="flex justify-between text-xs mt-2" style={{ color: "var(--text-muted)" }}>
              <span>Stok habis</span>
              <span className="font-mono font-bold" style={{ color: "var(--red-text)" }}>
                {initialBooks.filter(b => b.status === "Habis").length}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

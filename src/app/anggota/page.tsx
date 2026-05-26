"use client";

import { useState, useMemo } from "react";
import { Search, CheckCircle2, XCircle, X } from "lucide-react";
import { type Member, type MemberStatus, initialMembers } from "@/lib/data";

// ─── Detail Drawer ─────────────────────────────────────────────────────────────
function Drawer({
  member, onClose, onApprove, onReject,
}: {
  member: Member;
  onClose: () => void;
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
}) {
  const statusStyle: Record<MemberStatus, { bg: string; color: string; border: string }> = {
    Aktif:   { bg: "rgba(201,168,76,0.12)", color: "var(--gold)",     border: "rgba(201,168,76,0.3)" },
    Pending: { bg: "rgba(184,126,0,0.15)",  color: "#e6a820",         border: "rgba(184,126,0,0.4)" },
    Ditolak: { bg: "rgba(122,31,31,0.25)",  color: "var(--red-text)", border: "rgba(122,31,31,0.45)" },
  };
  const ss = statusStyle[member.status];

  const rows: [string, string][] = [
    ["No. Anggota",    member.noAnggota],
    ["NIK",            member.nik],
    ["Kategori",       member.kategori],
    ["Pekerjaan",      member.pekerjaan],
    ["WhatsApp",       member.whatsapp],
    ["Email",          member.email],
    ["Alamat",         member.alamat],
    ["Tanggal Daftar", member.tglDaftar],
  ];

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="absolute inset-0"
        style={{ background: "rgba(0,0,0,0.65)", backdropFilter: "blur(4px)" }}
        onClick={onClose}
      />
      <aside
        className="drawer-enter relative w-full max-w-md h-full flex flex-col shadow-2xl"
        style={{
          background: "var(--bg-2)",
          borderLeft: "1px solid rgba(201,168,76,0.25)",
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-6 py-5 shrink-0"
          style={{ borderBottom: "1px solid var(--gold-border)" }}
        >
          <h2 className="font-serif italic text-2xl" style={{ color: "var(--gold)" }}>
            Profil Anggota
          </h2>
          <button onClick={onClose} className="transition-opacity hover:opacity-60">
            <X className="w-5 h-5" style={{ color: "var(--text-muted)" }} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Avatar + name */}
          <div className="flex flex-col items-center text-center pt-2">
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center text-3xl font-serif font-bold mb-4"
              style={{
                background: "linear-gradient(135deg, var(--gold) 0%, #7a5c1e 100%)",
                color: "#0F0D0A",
                boxShadow: "0 4px 24px rgba(201,168,76,0.25)",
              }}
            >
              {member.nama.charAt(0)}
            </div>
            <h3 className="font-serif italic text-2xl font-bold" style={{ color: "var(--text)" }}>
              {member.nama}
            </h3>
            <span
              className="mt-2 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest"
              style={{ background: ss.bg, color: ss.color, border: `1px solid ${ss.border}` }}
            >
              {member.status}
            </span>
          </div>

          {/* Detail rows */}
          <div className="space-y-2.5">
            {rows.map(([label, val]) => (
              <div
                key={label}
                className="flex flex-col gap-0.5 px-4 py-3 rounded-xl"
                style={{ background: "var(--surface)", border: "1px solid var(--gold-border)" }}
              >
                <span
                  className="text-[9px] uppercase tracking-[0.15em] font-semibold"
                  style={{ color: "var(--text-faint)" }}
                >
                  {label}
                </span>
                <span className="text-sm font-medium" style={{ color: "var(--text)" }}>
                  {val}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Action footer (only pending) */}
        {member.status === "Pending" && (
          <div
            className="px-6 py-5 flex gap-3 shrink-0"
            style={{ borderTop: "1px solid var(--gold-border)" }}
          >
            <button
              onClick={() => { onReject(member.id); onClose(); }}
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold transition-opacity hover:opacity-80"
              style={{
                background: "rgba(122,31,31,0.25)",
                color: "var(--red-text)",
                border: "1px solid rgba(122,31,31,0.4)",
              }}
            >
              <XCircle className="w-4 h-4" /> Tolak
            </button>
            <button
              onClick={() => { onApprove(member.id); onClose(); }}
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-opacity hover:opacity-85"
              style={{ background: "var(--gold)", color: "#0F0D0A" }}
            >
              <CheckCircle2 className="w-4 h-4" /> Setujui
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
const TABS: MemberStatus[] = ["Pending", "Aktif", "Ditolak"];

export default function AnggotaPage() {
  const [members, setMembers]   = useState<Member[]>(initialMembers);
  const [tab, setTab]           = useState<MemberStatus>("Pending");
  const [search, setSearch]     = useState("");
  const [drawer, setDrawer]     = useState<Member | null>(null);

  function approve(id: string) { setMembers(p => p.map(m => m.id === id ? { ...m, status: "Aktif"   } : m)); }
  function reject(id: string)  { setMembers(p => p.map(m => m.id === id ? { ...m, status: "Ditolak" } : m)); }

  const counts = useMemo<Record<MemberStatus, number>>(() => ({
    Pending: members.filter(m => m.status === "Pending").length,
    Aktif:   members.filter(m => m.status === "Aktif").length,
    Ditolak: members.filter(m => m.status === "Ditolak").length,
  }), [members]);

  const displayed = useMemo(() => {
    const q = search.toLowerCase();
    return members.filter(m =>
      m.status === tab &&
      (!q || m.nama.toLowerCase().includes(q) || m.email.toLowerCase().includes(q) || m.noAnggota.toLowerCase().includes(q))
    );
  }, [members, tab, search]);

  const thStyle = {
    color: "var(--gold)",
    background: "var(--surface-2)",
    borderBottom: "1px solid var(--gold-border)",
    fontSize: "11px",
    letterSpacing: "0.08em",
    textTransform: "uppercase" as const,
    fontWeight: 600,
  };

  const statusChip: Record<MemberStatus, { bg: string; color: string; border: string }> = {
    Aktif:   { bg: "rgba(201,168,76,0.1)",  color: "var(--gold)",     border: "rgba(201,168,76,0.25)" },
    Pending: { bg: "rgba(184,126,0,0.12)",  color: "#e6a820",         border: "rgba(184,126,0,0.35)" },
    Ditolak: { bg: "rgba(122,31,31,0.2)",   color: "var(--red-text)", border: "rgba(122,31,31,0.4)" },
  };

  return (
    <>
      {drawer && (
        <Drawer member={drawer} onClose={() => setDrawer(null)} onApprove={approve} onReject={reject} />
      )}

      <div className="max-w-6xl mx-auto space-y-6">
        {/* Heading */}
        <div>
          <h1 className="font-serif italic text-4xl font-bold" style={{ color: "var(--gold)" }}>
            Manajemen Anggota
          </h1>
          <p className="mt-1 text-sm" style={{ color: "var(--text-muted)" }}>
            Verifikasi dan kelola keanggotaan perpustakaan.
          </p>
        </div>

        {/* Table card */}
        <div
          className="rounded-2xl overflow-hidden"
          style={{ background: "var(--surface)", border: "1px solid var(--gold-border)" }}
        >
          {/* Tab + search bar */}
          <div
            className="px-6 py-4 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between"
            style={{ borderBottom: "1px solid var(--gold-border)" }}
          >
            {/* Tabs */}
            <div className="flex gap-1">
              {TABS.map(t => {
                const active = tab === t;
                return (
                  <button
                    key={t}
                    onClick={() => setTab(t)}
                    className="relative flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all"
                    style={
                      active
                        ? { background: "var(--gold-glow)", color: "var(--gold)", border: "1px solid var(--gold-border)" }
                        : { background: "transparent", color: "var(--text-muted)", border: "1px solid transparent" }
                    }
                  >
                    {t}
                    {counts[t] > 0 && (
                      <span
                        className="flex items-center justify-center w-5 h-5 rounded-full text-[10px] font-bold"
                        style={
                          active
                            ? { background: "var(--gold)", color: "#0F0D0A" }
                            : { background: "var(--surface-2)", color: "var(--text-faint)", border: "1px solid var(--gold-border)" }
                        }
                      >
                        {counts[t]}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Search */}
            <div className="relative w-full md:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "var(--text-faint)" }} />
              <input
                type="text"
                placeholder="Cari nama, email, no. anggota…"
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-lg text-sm outline-none"
                style={{ background: "var(--surface-2)", border: "1px solid var(--gold-border)", color: "var(--text)" }}
              />
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr>
                  {["Nama", "No. Anggota", "Kategori", "WhatsApp", "Email", "Tgl Daftar", "Aksi"].map(h => (
                    <th key={h} className="py-3 px-4 text-left first:pl-6 last:pr-6 last:text-right" style={thStyle}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {displayed.map(m => {
                  const cs = statusChip[m.status];
                  return (
                    <tr
                      key={m.id}
                      className="group transition-colors cursor-pointer"
                      style={{ borderBottom: "1px solid var(--gold-border)" }}
                      onMouseEnter={e => (e.currentTarget.style.background = "var(--gold-glow)")}
                      onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
                      onClick={() => setDrawer(m)}
                    >
                      <td className="py-4 px-4 pl-6">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold font-serif shrink-0"
                            style={{ background: "rgba(201,168,76,0.15)", color: "var(--gold)", border: "1px solid var(--gold-border)" }}
                          >
                            {m.nama.charAt(0)}
                          </div>
                          <p className="font-semibold" style={{ color: "var(--text)" }}>{m.nama}</p>
                        </div>
                      </td>
                      <td className="py-4 px-4 font-mono text-xs" style={{ color: "var(--gold-dim)" }}>
                        {m.noAnggota}
                      </td>
                      <td className="py-4 px-4">
                        <span
                          className="text-xs font-semibold px-2.5 py-1 rounded-full"
                          style={{ background: cs.bg, color: cs.color, border: `1px solid ${cs.border}` }}
                        >
                          {m.kategori}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-xs" style={{ color: "var(--text-muted)" }}>{m.whatsapp}</td>
                      <td className="py-4 px-4 text-xs" style={{ color: "var(--text-muted)" }}>{m.email}</td>
                      <td className="py-4 px-4 text-xs font-mono" style={{ color: "var(--text-faint)" }}>{m.tglDaftar}</td>
                      <td className="py-4 px-4 pr-6" onClick={e => e.stopPropagation()}>
                        {m.status === "Pending" && (
                          <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button
                              onClick={() => approve(m.id)}
                              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-opacity hover:opacity-80"
                              style={{ background: "var(--gold)", color: "#0F0D0A" }}
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" /> Approve
                            </button>
                            <button
                              onClick={() => reject(m.id)}
                              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-opacity hover:opacity-80"
                              style={{
                                background: "rgba(122,31,31,0.2)",
                                color: "var(--red-text)",
                                border: "1px solid rgba(122,31,31,0.4)",
                              }}
                            >
                              <XCircle className="w-3.5 h-3.5" /> Tolak
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
                {displayed.length === 0 && (
                  <tr>
                    <td colSpan={7} className="py-16 text-center text-sm" style={{ color: "var(--text-faint)" }}>
                      Tidak ada anggota dalam kategori ini.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}

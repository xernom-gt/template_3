"use client";

import { useState, useMemo } from "react";
import { Plus, Search, Edit2, Trash2, X } from "lucide-react";
import { type Book, type BookKategori, BOOK_KATEGORIS, initialBooks } from "@/lib/data";

// ─── Shared input style ───────────────────────────────────────────────────────
const inp =
  "w-full px-3 py-2.5 rounded-lg text-sm outline-none transition-all";
const inpStyle = {
  background: "var(--surface-2)",
  border: "1px solid var(--gold-border)",
  color: "var(--text)",
};

// ─── StatusBadge ──────────────────────────────────────────────────────────────
function StatusBadge({ s }: { s: Book["status"] }) {
  if (s === "Tersedia")
    return (
      <span
        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold"
        style={{ background: "rgba(201,168,76,0.12)", color: "var(--gold)", border: "1px solid rgba(201,168,76,0.25)" }}
      >
        <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ background: "var(--gold)" }} />
        Tersedia
      </span>
    );
  return (
    <span
      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold"
      style={{ background: "rgba(122,31,31,0.25)", color: "var(--red-text)", border: "1px solid rgba(122,31,31,0.4)" }}
    >
      <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ background: "var(--red-text)" }} />
      Habis
    </span>
  );
}

// ─── Book Modal ───────────────────────────────────────────────────────────────
function BookModal({ book, onClose, onSave }: { book: Book | null; onClose: () => void; onSave: (b: Book) => void }) {
  const init = book
    ? { judul: book.judul, pengarang: book.pengarang, kategori: book.kategori, tahun: book.tahun, stok: book.stok, deskripsi: book.deskripsi, cover: book.cover }
    : { judul: "", pengarang: "", kategori: "Sastra" as BookKategori, tahun: "", stok: 1, deskripsi: "", cover: "" };

  const [form, setForm] = useState(init);
  const set = (k: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm(p => ({ ...p, [k]: k === "stok" ? Number(e.target.value) : e.target.value }));

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSave({ id: book?.id ?? Date.now().toString(), ...form, stok: Number(form.stok), status: Number(form.stok) > 0 ? "Tersedia" : "Habis" });
  }

  const labelCls = "block text-[10px] font-semibold uppercase tracking-widest mb-1.5";
  const labelStyle = { color: "var(--text-faint)" };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.75)" }}>
      <div
        className="w-full max-w-xl rounded-2xl flex flex-col max-h-[90vh] shadow-2xl"
        style={{ background: "var(--bg-2)", border: "1px solid rgba(201,168,76,0.3)" }}
      >
        {/* Header */}
        <div
          className="flex justify-between items-center px-6 py-5 shrink-0"
          style={{ borderBottom: "1px solid var(--gold-border)" }}
        >
          <h2 className="font-serif italic text-2xl" style={{ color: "var(--gold)" }}>
            {book ? "Edit Koleksi" : "Tambah Koleksi"}
          </h2>
          <button onClick={onClose} className="transition-opacity hover:opacity-60">
            <X className="w-5 h-5" style={{ color: "var(--text-muted)" }} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className={labelCls} style={labelStyle}>Judul *</label>
              <input required className={inp} style={inpStyle} value={form.judul} onChange={set("judul")} placeholder="Judul lengkap" />
            </div>
            <div>
              <label className={labelCls} style={labelStyle}>Pengarang *</label>
              <input required className={inp} style={inpStyle} value={form.pengarang} onChange={set("pengarang")} placeholder="Nama penulis" />
            </div>
            <div>
              <label className={labelCls} style={labelStyle}>Kategori *</label>
              <select required className={inp} style={inpStyle} value={form.kategori} onChange={set("kategori")}>
                {BOOK_KATEGORIS.map(k => <option key={k} value={k}>{k}</option>)}
              </select>
            </div>
            <div>
              <label className={labelCls} style={labelStyle}>Tahun *</label>
              <input required className={inp} style={inpStyle} value={form.tahun} onChange={set("tahun")} placeholder="cth. 2024" />
            </div>
            <div>
              <label className={labelCls} style={labelStyle}>Stok *</label>
              <input required type="number" min={0} className={inp} style={inpStyle} value={form.stok} onChange={set("stok")} />
            </div>
            <div className="col-span-2">
              <label className={labelCls} style={labelStyle}>URL Cover</label>
              <input className={inp} style={inpStyle} value={form.cover} onChange={set("cover")} placeholder="https://..." />
            </div>
            <div className="col-span-2">
              <label className={labelCls} style={labelStyle}>Deskripsi *</label>
              <textarea required rows={3} className={`${inp} resize-none`} style={inpStyle} value={form.deskripsi} onChange={set("deskripsi")} placeholder="Sinopsis singkat..." />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-3" style={{ borderTop: "1px solid var(--gold-border)" }}>
            <button
              type="button" onClick={onClose}
              className="px-5 py-2.5 rounded-lg text-sm font-semibold transition-opacity hover:opacity-70"
              style={{ background: "var(--surface-2)", color: "var(--text-muted)", border: "1px solid var(--gold-border)" }}
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-lg text-sm font-bold transition-opacity hover:opacity-85"
              style={{ background: "var(--gold)", color: "#0F0D0A" }}
            >
              Simpan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ─── Delete Dialog ─────────────────────────────────────────────────────────────
function DeleteDialog({ onClose, onConfirm }: { onClose: () => void; onConfirm: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.75)" }}>
      <div
        className="w-full max-w-sm rounded-2xl p-8 text-center shadow-2xl"
        style={{ background: "var(--bg-2)", border: "1px solid rgba(122,31,31,0.5)" }}
      >
        <div
          className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-5"
          style={{ background: "rgba(122,31,31,0.25)", border: "1px solid rgba(122,31,31,0.5)" }}
        >
          <Trash2 className="w-6 h-6" style={{ color: "var(--red-text)" }} />
        </div>
        <h3 className="font-serif italic text-2xl mb-2" style={{ color: "var(--text)" }}>Hapus Koleksi?</h3>
        <p className="text-sm mb-7" style={{ color: "var(--text-muted)" }}>
          Data buku ini akan dihapus secara permanen dari sistem katalog.
        </p>
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 rounded-lg text-sm font-semibold transition-opacity hover:opacity-70"
            style={{ background: "var(--surface-2)", color: "var(--text-muted)", border: "1px solid var(--gold-border)" }}
          >
            Batal
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 py-2.5 rounded-lg text-sm font-bold transition-opacity hover:opacity-85"
            style={{ background: "var(--gold)", color: "#0F0D0A" }}
          >
            Hapus
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
const ALL = "Semua" as const;
type FilterTab = typeof ALL | BookKategori;

export default function KatalogPage() {
  const [books, setBooks]       = useState<Book[]>(initialBooks);
  const [search, setSearch]     = useState("");
  const [filter, setFilter]     = useState<FilterTab>(ALL);
  const [modal, setModal]       = useState<Book | null | "new">(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const displayed = useMemo(() => {
    const q = search.toLowerCase();
    return books.filter(b => {
      const matchSearch = !q || b.judul.toLowerCase().includes(q) || b.pengarang.toLowerCase().includes(q);
      const matchFilter = filter === ALL || b.kategori === filter;
      return matchSearch && matchFilter;
    });
  }, [books, search, filter]);

  function handleSave(b: Book) {
    setBooks(prev => prev.find(x => x.id === b.id) ? prev.map(x => x.id === b.id ? b : x) : [b, ...prev]);
    setModal(null);
  }
  function handleDelete() {
    setBooks(prev => prev.filter(b => b.id !== deleteId));
    setDeleteId(null);
  }

  const tabs: FilterTab[] = [ALL, ...BOOK_KATEGORIS];

  const thStyle = {
    color: "var(--gold)",
    background: "var(--surface-2)",
    borderBottom: "1px solid var(--gold-border)",
    fontSize: "11px",
    letterSpacing: "0.08em",
    textTransform: "uppercase" as const,
    fontWeight: 600,
  };

  return (
    <>
      {modal !== null && (
        <BookModal book={modal === "new" ? null : modal} onClose={() => setModal(null)} onSave={handleSave} />
      )}
      {deleteId && <DeleteDialog onClose={() => setDeleteId(null)} onConfirm={handleDelete} />}

      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="font-serif italic text-4xl font-bold" style={{ color: "var(--gold)" }}>
              Katalog Buku
            </h1>
            <p className="mt-1 text-sm" style={{ color: "var(--text-muted)" }}>
              {books.length} judul tersimpan dalam koleksi perpustakaan.
            </p>
          </div>
          <button
            onClick={() => setModal("new")}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm transition-opacity hover:opacity-85 shrink-0"
            style={{ background: "var(--gold)", color: "#0F0D0A" }}
          >
            <Plus className="w-4 h-4" /> Tambah Buku
          </button>
        </div>

        {/* Table card */}
        <div
          className="rounded-2xl overflow-hidden"
          style={{ background: "var(--surface)", border: "1px solid var(--gold-border)" }}
        >
          {/* Filters row */}
          <div
            className="px-6 py-4 flex flex-col md:flex-row gap-4 justify-between items-start md:items-center"
            style={{ borderBottom: "1px solid var(--gold-border)" }}
          >
            {/* Tabs */}
            <div className="flex gap-1 flex-wrap">
              {tabs.map(t => (
                <button
                  key={t}
                  onClick={() => setFilter(t)}
                  className="px-4 py-1.5 rounded-full text-xs font-semibold transition-all"
                  style={
                    filter === t
                      ? { background: "var(--gold)", color: "#0F0D0A" }
                      : { background: "var(--surface-2)", color: "var(--text-muted)", border: "1px solid var(--gold-border)" }
                  }
                >
                  {t}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="relative w-full md:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "var(--text-faint)" }} />
              <input
                type="text"
                placeholder="Cari judul atau pengarang…"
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
                  {["No", "Cover", "Judul & Pengarang", "Kategori", "Stok", "Status", "Aksi"].map(h => (
                    <th key={h} className="py-3 px-4 text-left first:pl-6 last:pr-6 last:text-right" style={thStyle}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {displayed.map((b, i) => (
                  <tr
                    key={b.id}
                    className="group transition-colors"
                    style={{ borderBottom: "1px solid var(--gold-border)" }}
                    onMouseEnter={e => (e.currentTarget.style.background = "var(--gold-glow)")}
                    onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
                  >
                    <td className="py-4 px-4 pl-6 font-mono text-xs" style={{ color: "var(--text-faint)" }}>
                      {String(i + 1).padStart(2, "0")}
                    </td>
                    <td className="py-4 px-4">
                      <div
                        className="w-9 h-12 rounded-md overflow-hidden shrink-0"
                        style={{ border: "1px solid var(--gold-border)", background: "var(--surface-2)" }}
                      >
                        {b.cover
                          ? <img src={b.cover} alt={b.judul} className="w-full h-full object-cover" />
                          : <div className="w-full h-full" style={{ background: "linear-gradient(135deg, var(--surface-2) 0%, var(--gold-glow) 100%)" }} />
                        }
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <p className="font-semibold leading-snug line-clamp-1" style={{ color: "var(--text)" }}>{b.judul}</p>
                      <p className="text-xs mt-0.5" style={{ color: "var(--text-faint)" }}>{b.pengarang}</p>
                    </td>
                    <td className="py-4 px-4 text-xs" style={{ color: "var(--text-muted)" }}>{b.kategori}</td>
                    <td className="py-4 px-4 font-mono font-bold" style={{ color: "var(--text)" }}>{b.stok}</td>
                    <td className="py-4 px-4"><StatusBadge s={b.status} /></td>
                    <td className="py-4 px-4 pr-6">
                      <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => setModal(b)}
                          className="p-2 rounded-lg transition-colors"
                          style={{ color: "var(--gold-dim)" }}
                          onMouseEnter={e => (e.currentTarget.style.background = "var(--gold-glow)")}
                          onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setDeleteId(b.id)}
                          className="p-2 rounded-lg transition-colors"
                          style={{ color: "var(--red-text)" }}
                          onMouseEnter={e => (e.currentTarget.style.background = "rgba(122,31,31,0.2)")}
                          onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {displayed.length === 0 && (
                  <tr>
                    <td colSpan={7} className="py-16 text-center text-sm" style={{ color: "var(--text-faint)" }}>
                      Tidak ada koleksi yang sesuai pencarian.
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

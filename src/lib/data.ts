// ─── Shared types & mock data ─────────────────────────────────────────────────

export type BookStatus   = "Tersedia" | "Habis";
export type BookKategori = "Sastra" | "Filsafat" | "Sains" | "Sejarah";

export type Book = {
  id: string;
  judul: string;
  pengarang: string;
  kategori: BookKategori;
  tahun: string;
  stok: number;
  status: BookStatus;
  deskripsi: string;
  cover: string;
};

export const BOOK_KATEGORIS: BookKategori[] = ["Sastra", "Filsafat", "Sains", "Sejarah"];

export const initialBooks: Book[] = [
  {
    id: "bk01",
    judul: "Milk and Honey",
    pengarang: "Rupi Kaur",
    kategori: "Sastra",
    tahun: "2014",
    stok: 4,
    status: "Tersedia",
    deskripsi: "Koleksi puisi yang merayakan kelangsungan hidup melalui kekerasan, kehilangan, trauma, dan penyembuhan—dibagi dalam empat bab yang masing-masing menceritakan rasa sakit yang berbeda.",
    cover: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=120&h=170&fit=crop",
  },
  {
    id: "bk02",
    judul: "Zero to One",
    pengarang: "Peter Thiel",
    kategori: "Sains",
    tahun: "2014",
    stok: 0,
    status: "Habis",
    deskripsi: "Catatan tentang startup, atau cara membangun masa depan — pelajaran dari Silicon Valley yang diterapkan pada bisnis dan inovasi global.",
    cover: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=120&h=170&fit=crop",
  },
  {
    id: "bk03",
    judul: "Nusantara Klasik: Hikayat Luhur Bangsa",
    pengarang: "Adipati Wirawan",
    kategori: "Sejarah",
    tahun: "2019",
    stok: 3,
    status: "Tersedia",
    deskripsi: "Rekonstruksi narasi sejarah kerajaan-kerajaan agung Nusantara yang tersembunyi di balik naskah kuno dan prasasti langka.",
    cover: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=120&h=170&fit=crop",
  },
  {
    id: "bk04",
    judul: "Bumi Manusia",
    pengarang: "Pramoedya Ananta Toer",
    kategori: "Sastra",
    tahun: "1980",
    stok: 5,
    status: "Tersedia",
    deskripsi: "Mahakarya sastra Indonesia — kisah Minke dan Annelies di tengah gejolak kolonialisme Belanda yang membentuk kesadaran nasional.",
    cover: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=120&h=170&fit=crop",
  },
  {
    id: "bk05",
    judul: "Filsafat Kehidupan Modern",
    pengarang: "Dr. Hendra Kusuma",
    kategori: "Filsafat",
    tahun: "2021",
    stok: 2,
    status: "Tersedia",
    deskripsi: "Pergumulan filsafat kontemporer dengan persoalan eksistensi manusia di era digital — antara makna, kecepatan, dan kekosongan.",
    cover: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=120&h=170&fit=crop",
  },
  {
    id: "bk06",
    judul: "Sejarah Keramik & Budaya Nusantara",
    pengarang: "Prof. Sri Utami",
    kategori: "Sejarah",
    tahun: "2017",
    stok: 0,
    status: "Habis",
    deskripsi: "Kajian mendalam tentang tradisi keramik Nusantara sebagai cermin peradaban — dari Majapahit hingga Kesultanan Mataram.",
    cover: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=120&h=170&fit=crop",
  },
  {
    id: "bk07",
    judul: "Ego is the Enemy",
    pengarang: "Ryan Holiday",
    kategori: "Filsafat",
    tahun: "2016",
    stok: 6,
    status: "Tersedia",
    deskripsi: "Ego adalah musuh terbesar kita — panduan stoik untuk menundukkan kesombongan dan membangun disiplin sejati.",
    cover: "https://images.unsplash.com/photo-1554475901-4538ddfbccc2?w=120&h=170&fit=crop",
  },
  {
    id: "bk08",
    judul: "Sains & Peradaban",
    pengarang: "Dr. Rizal Fauzi",
    kategori: "Sains",
    tahun: "2020",
    stok: 1,
    status: "Tersedia",
    deskripsi: "Bagaimana revolusi ilmiah membentuk peradaban manusia — dari heliosentrisme Copernicus hingga fisika kuantum abad ke-21.",
    cover: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=170&fit=crop",
  },
];

// ─── Members ──────────────────────────────────────────────────────────────────
export type MemberStatus   = "Pending" | "Aktif" | "Ditolak";
export type MemberKategori = "Pelajar" | "Mahasiswa" | "Umum" | "ASN" | "Profesional";

export type Member = {
  id: string;
  nama: string;
  noAnggota: string;
  kategori: MemberKategori;
  whatsapp: string;
  email: string;
  tglDaftar: string;
  status: MemberStatus;
  alamat: string;
  nik: string;
  pekerjaan: string;
};

export const initialMembers: Member[] = [
  {
    id: "m01",
    nama: "Reza Firmansyah",
    noAnggota: "PDS-2026-0041",
    kategori: "Mahasiswa",
    whatsapp: "0812-3344-5566",
    email: "reza.firmansyah@uin.ac.id",
    tglDaftar: "2026-05-20",
    status: "Pending",
    alamat: "Jl. Raya Sentosa No. 14, Kota Sentosa, Jawa Barat",
    nik: "3202010101030001",
    pekerjaan: "Mahasiswa — Universitas Islam Nusantara",
  },
  {
    id: "m02",
    nama: "Dewi Nurhaliza",
    noAnggota: "PDS-2026-0042",
    kategori: "Pelajar",
    whatsapp: "0821-6677-8899",
    email: "dewi.nurhaliza@sman2sentosa.sch.id",
    tglDaftar: "2026-05-23",
    status: "Pending",
    alamat: "Perum. Bukit Indah Blok C-7, Kota Sentosa, Jawa Barat",
    nik: "3202010202090002",
    pekerjaan: "Pelajar — SMAN 2 Kota Sentosa",
  },
  {
    id: "m03",
    nama: "Hendra Gunawan",
    noAnggota: "PDS-2026-0031",
    kategori: "ASN",
    whatsapp: "0856-4455-6677",
    email: "hendra.gunawan@pemkot.sentosa.go.id",
    tglDaftar: "2026-04-10",
    status: "Aktif",
    alamat: "Jl. Perwira No. 88, Kota Sentosa, Jawa Barat",
    nik: "3202010303780003",
    pekerjaan: "PNS — Dinas Pendidikan Kota Sentosa",
  },
  {
    id: "m04",
    nama: "Siti Aisyah Putri",
    noAnggota: "PDS-2026-0032",
    kategori: "Profesional",
    whatsapp: "0877-2233-4411",
    email: "siti.aisyah@notaris-sentosa.com",
    tglDaftar: "2026-04-18",
    status: "Aktif",
    alamat: "Jl. Veteran No. 22, Kota Sentosa, Jawa Barat",
    nik: "3202010404850004",
    pekerjaan: "Notaris & PPAT — Kantor Notaris Putri",
  },
  {
    id: "m05",
    nama: "Agus Trihandoko",
    noAnggota: "PDS-2026-0018",
    kategori: "Umum",
    whatsapp: "0895-1122-3340",
    email: "agus.trihandoko@gmail.com",
    tglDaftar: "2026-03-02",
    status: "Ditolak",
    alamat: "Kp. Cikaret RT 04/02, Kota Sentosa, Jawa Barat",
    nik: "3202010505820005",
    pekerjaan: "Wiraswasta",
  },
];

import { ProjectItem } from "@/types/project";

const GITHUB_BASE = "https://github.com/Nalaaa17";

export const PROJECTS: ProjectItem[] = [
  // WEB QUESTS (6 items)
  {
    id: "web-bati",
    title: "Bati",
    type: "web",
    tag: "WEB-ROM",
    year: "2026",
    role: "Full-Stack Web Developer",
    status: "On Progres",
    shortDesc:
      "Aplikasi kasir (Point of Sale) berbasis web gratis untuk UMKM Indonesia—rapi, cepat, dan berjalan penuh di perangkat sendiri (Rp 0 selamanya).",
    previewImage: "/images/projects/bati.png",
    gear: ["Web App", "PWA", "Local Storage"],
    buffs: [
      "Langsung pakai di browser & installable sebagai PWA (tetap jalan saat offline)",
      "Tunai & QRIS, stok per kategori (FnB, Jasa, Barang), promo, member, struk WhatsApp, rekap shift & export Excel (.xlsx)",
      "Privasi penuh: seluruh data transaksi tersimpan lokal di perangkat pengguna",
    ],
    liveUrl: "https://bati-dusky.vercel.app/",
    repoUrl: `${GITHUB_BASE}/bati`,
  },
  {
    id: "web-rising-sun",
    title: "Konveksi Rising Sun",
    type: "web",
    tag: "WEB-ROM",
    year: "2026",
    role: "Full-Stack Web Developer",
    status: "On Progres",
    shortDesc:
      "Website resmi profil usaha dan katalog layanan Konveksi Rising Sun untuk pemesanan konveksi.",
    previewImage: "/images/projects/risingsun.png",
    gear: ["Next.js", "TypeScript", "Tailwind CSS"],
    buffs: [
      "Halaman katalog produk & layanan konveksi",
      "Desain responsif untuk desktop dan mobile",
      "Akses cepat informasi kontak dan pemesanan",
    ],
    liveUrl: "https://www.konveksirisingsun.my.id",
    repoUrl: `${GITHUB_BASE}/risingsunweb`,
  },
  {
    id: "web-drafter",
    title: "Drafter",
    type: "web",
    tag: "WEB-ROM",
    year: "2026",
    role: "Full-Stack Developer",
    status: "On Progres",
    shortDesc:
      "Web overlay sistem pick & ban turnamen MOBA real-time yang terintegrasi dengan OBS Studio.",
    previewImage: "/images/projects/drafter.png",
    gear: ["Next.js", "TypeScript", "Tailwind CSS"],
    buffs: [
      "Real-time pick & ban phase synchronization",
      "OBS Studio browser source overlay ready",
      "Responsive broadcast layout untuk turnamen MOBA",
    ],
    liveUrl: "https://drafter-lake.vercel.app/",
    repoUrl: `${GITHUB_BASE}/Drafter`,
  },
  {
    id: "web-notenala",
    title: "NoteNala",
    type: "web",
    tag: "WEB-ROM",
    year: "2026",
    role: "Full-Stack Developer",
    status: "Deactive",
    shortDesc:
      "Aplikasi task management & produktivitas dengan pengingat otomatis (email & Web Push) serta AI chatbot.",
    previewImage: "/images/projects/notenala.png",
    gear: ["Next.js", "TypeScript", "Supabase"],
    buffs: [
      "Automated email & Web Push reminders",
      "Integrated AI chatbot assistant",
      "Supabase auth & real-time task sync",
    ],
    liveUrl: "https://nala.my.id",
    repoUrl: `${GITHUB_BASE}/notenala`,
  },
  {
    id: "web-sisfocom",
    title: "Sisfocom",
    type: "web",
    tag: "WEB-ROM",
    year: "2026",
    role: "Backend & Web Developer",
    status: "Deactive",
    shortDesc:
      "Aplikasi web absensi Sisfocom 2.0 untuk pengelolaan kehadiran berbasis web.",
    previewImage: "/images/projects/sisfocom.png",
    gear: ["Laravel", "Blade", "PHP"],
    buffs: [
      "Sistem pencatatan & rekapitulasi absensi berbasis web",
      "Server-rendered templates dengan Laravel Blade",
      "Manajemen data kehadiran terstruktur",
    ],
    liveUrl: "https://sisfocup.site",
    repoUrl: `${GITHUB_BASE}/sisfocom`,
  },
  {
    id: "web-jagomun-2025",
    title: "JAGOMUN 2025",
    type: "web",
    tag: "WEB-ROM",
    year: "2025",
    role: "Web Developer",
    status: "archived",
    shortDesc:
      "Platform registrasi peserta dan dashboard admin untuk kompetisi JAGOMUN 2025 di Universitas Jember.",
    previewImage: "/images/projects/jagomun.png",
    gear: ["Laravel", "PHP", "MySQL"],
    buffs: [
      "Portal registrasi delegasi kompetisi JAGOMUN 2025",
      "Dashboard admin untuk verifikasi peserta",
      "Penyimpanan data relasional dengan MySQL",
    ],
    repoUrl: `${GITHUB_BASE}/jagomun`,
  },

  // MOBILE APKS (3 items)
  {
    id: "apk-monetra",
    title: "Monetra",
    type: "mobile",
    tag: "APK-PAK",
    year: "2026",
    role: "Mobile Flutter Developer",
    status: "source-only",
    shortDesc:
      "Aplikasi pencatat keuangan pribadi offline-first untuk memantau pemasukan dan pengeluaran.",
    gear: ["Flutter", "Dart", "Local Storage"],
    buffs: [
      "Arsitektur offline-first dengan penyimpanan lokal",
      "Pelacakan arus kas pemasukan & pengeluaran harian",
      "Antarmuka mobile ringan dan responsif",
    ],
    repoUrl: `${GITHUB_BASE}/Monetra`,
    apkDownloadUrl:
      "https://drive.google.com/drive/folders/1cBJhgetTyX8zPWllZO8lOZQJ3_Sgx77K?usp=sharing",
    screens: [
      {
        title: "CASHFLOW OVERVIEW",
        imageUrl: "/images/projects/monetra.png",
        description:
          "Ringkasan saldo, total pemasukan, dan pengeluaran pribadi secara offline.",
      },
      {
        title: "QUICK TRANSACTION",
        description:
          "Catat transaksi harian dengan kategori yang tersimpan langsung di perangkat.",
      },
      {
        title: "LOCAL HISTORY",
        description:
          "Riwayat pencatatan keuangan tersimpan aman di Local Storage tanpa koneksi internet.",
      },
    ],
  },
  {
    id: "apk-fittrace",
    title: "FitTrace",
    type: "mobile",
    tag: "APK-PAK",
    year: "2026",
    role: "Mobile Flutter Developer",
    status: "source-only",
    shortDesc:
      "Aplikasi pelacak aktivitas lari dan kebugaran dengan penyimpanan data lokal.",
    gear: ["Flutter", "Dart", "Local Storage"],
    buffs: [
      "Pelacakan aktivitas lari dan sesi kebugaran",
      "Penyimpanan riwayat latihan di perangkat lokal",
      "Dibangun native-smooth dengan Flutter & Dart",
    ],
    repoUrl: `${GITHUB_BASE}/FitTrace`,
    apkDownloadUrl:
      "https://drive.google.com/drive/folders/11dqzxn6FTopRbjvbe419ccVM4vE0yKqW?usp=sharing",
    screens: [
      {
        title: "RUN TRACKER",
        imageUrl: "/images/projects/fittrace.png",
        description:
          "Pantau sesi lari dan progres aktivitas kebugaran harian.",
      },
      {
        title: "ACTIVITY LOG",
        description:
          "Catatan riwayat olahraga tersimpan rapi di Local Storage.",
      },
      {
        title: "FITNESS STATS",
        description:
          "Ringkasan konsistensi latihan mingguan untuk menjaga target kebugaran.",
      },
    ],
  },
  {
    id: "apk-bitelog",
    title: "BiteLog",
    type: "mobile",
    tag: "APK-PAK",
    year: "2026",
    role: "Mobile & AI Developer",
    status: "source-only",
    shortDesc:
      "Aplikasi pelacak kalori offline-first yang terintegrasi dengan Google Gemini 2.5 Flash API.",
    gear: ["Flutter", "Dart", "Gemini API"],
    buffs: [
      "Pelacak kalori offline-first di perangkat mobile",
      "Integrasi Google Gemini 2.5 Flash API untuk analisis nutrisi",
      "Pencatatan asupan makanan harian yang cepat",
    ],
    repoUrl: `${GITHUB_BASE}/BiteLog`,
    apkDownloadUrl:
      "https://drive.google.com/drive/folders/1B_sbnQQC6quMEJ-NzvTYoqNF3GZKsNB7?usp=sharing",
    screens: [
      {
        title: "DAILY CALORIES",
        imageUrl: "/images/projects/bitelog.png",
        description:
          "Monitor target kalori harian secara offline-first dengan antarmuka ringkas.",
      },
      {
        title: "GEMINI 2.5 FLASH",
        description:
          "Estimasi nutrisi & kalori makanan otomatis menggunakan Google Gemini 2.5 Flash API.",
      },
      {
        title: "MEAL LOGBOOK",
        description:
          "Riwayat asupan makanan harian tersimpan lokal untuk evaluasi nutrisi.",
      },
    ],
  },
];

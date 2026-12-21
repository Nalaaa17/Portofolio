import { ProjectItem } from "@/types/project";

export const PROJECTS: ProjectItem[] = [
  {
    id: "quest-ai-workspace",
    title: "NEXUS AI STUDIO",
    type: "web",
    tag: "WEB-ROM",
    year: "2026",
    role: "Full-Stack Architect",
    shortDesc:
      "Platform kolaborasi dokumen & workflow AI real-time dengan streaming response dan prompt versioning.",
    gear: ["Next.js", "TypeScript", "Supabase", "Tailwind", "Python"],
    buffs: [
      "Real-time collaborative editor via WebSockets",
      "Streaming AI pipeline dengan token metering",
      "Role-based access control & audit logs",
    ],
    liveUrl: "https://nexus-ai-demo.nalaa.dev",
    repoUrl: "https://github.com/nalaa-dev/nexus-ai-studio",
  },
  {
    id: "quest-commerce-engine",
    title: "ARCADE STOREFRONT",
    type: "web",
    tag: "WEB-ROM",
    year: "2025",
    role: "Lead Full-Stack Dev",
    shortDesc:
      "Headless e-commerce dashboard dengan manajemen inventori multi-gudang dan checkout Midtrans.",
    gear: ["Laravel", "Next.js", "PostgreSQL", "Redis", "Docker"],
    buffs: [
      "Sub-100ms product catalog caching dengan Redis",
      "Automated invoice & webhook payment verification",
      "Analytics dashboard dengan export laporan CSV/PDF",
    ],
    liveUrl: "https://arcade-store.nalaa.dev",
    repoUrl: "https://github.com/nalaa-dev/arcade-storefront",
  },
  {
    id: "quest-devops-radar",
    title: "PULSE TELEMETRY",
    type: "web",
    tag: "WEB-ROM",
    year: "2025",
    role: "Frontend & API Engineer",
    shortDesc:
      "Monitor uptime server dan log error real-time dengan alerting otomatis ke Discord & Telegram.",
    gear: ["React", "TypeScript", "Node.js", "WebSockets", "Tailwind"],
    buffs: [
      "Live latency chart & incident timeline",
      "Zero-config webhook alerts untuk tim DevOps",
      "Dark-mode HUD layout responsif",
    ],
    liveUrl: "https://pulse.nalaa.dev",
    repoUrl: "https://github.com/nalaa-dev/pulse-telemetry",
  },
  {
    id: "apk-pocket-ledger",
    title: "PIXEL LEDGER APK",
    type: "mobile",
    tag: "APK-PAK",
    year: "2026",
    role: "Mobile Flutter Developer",
    shortDesc:
      "Aplikasi pencatat keuangan offline-first dengan smart receipt scanner dan sinkronisasi cloud.",
    gear: ["Flutter", "Dart", "SQLite", "Firebase", "ML Kit"],
    buffs: [
      "100% Offline-First dengan background sync otomatis",
      "OCR scan struk belanja instan di perangkat",
      "Budget quest tracker & reminder harian",
    ],
    repoUrl: "https://github.com/nalaa-dev/pixel-ledger-apk",
    apkDownloadUrl: "https://github.com/nalaa-dev/pixel-ledger-apk/releases",
    screens: [
      {
        title: "DASHBOARD WALLET",
        description:
          "Ringkasan saldo bulanan, cashflow mingguan, dan progress target tabungan.",
      },
      {
        title: "OCR RECEIPT SCAN",
        description:
          "Pindai struk belanja otomatis menggunakan kamera untuk input transaksi cepat.",
      },
      {
        title: "EXPENSE ANALYTICS",
        description:
          "Visualisasi kategori pengeluaran dengan filter periode dan ekspor laporan.",
      },
    ],
  },
  {
    id: "apk-habit-rpg",
    title: "HABIT QUEST RPG",
    type: "mobile",
    tag: "APK-PAK",
    year: "2025",
    role: "Solo Mobile Creator",
    shortDesc:
      "Productivity tracker bergaya RPG 16-bit: selesaikan tugas harian untuk naik level dan buka gear.",
    gear: ["Flutter", "Dart", "Riverpod", "Hive", "Lottie"],
    buffs: [
      "Sistem XP, Streak Combo, dan Daily Boss Challenge",
      "Penyimpanan lokal ultra-cepat dengan Hive DB",
      "Custom retro SFX & haptic feedback",
    ],
    repoUrl: "https://github.com/nalaa-dev/habit-quest-rpg",
    apkDownloadUrl: "https://github.com/nalaa-dev/habit-quest-rpg/releases",
    screens: [
      {
        title: "HERO STATUS",
        description:
          "Profil karakter dengan bar HP, XP, streak aktif, dan badge pencapaian.",
      },
      {
        title: "DAILY QUESTS",
        description:
          "Daftar kebiasaan harian dengan reward XP dan efek suara 8-bit saat selesai.",
      },
      {
        title: "GEAR INVENTORY",
        description:
          "Koleksi item pixel yang terbuka dari konsistensi menyelesaikan target.",
      },
    ],
  },
  {
    id: "apk-field-survey",
    title: "GEO SURVEY PRO",
    type: "mobile",
    tag: "APK-PAK",
    year: "2024",
    role: "Mobile & Sync Engineer",
    shortDesc:
      "Aplikasi survei lapangan dengan GPS tagging, peta offline, dan sinkronisasi antrean saat sinyal pulih.",
    gear: ["Flutter", "Dart", "Mapbox", "Supabase", "Isar"],
    buffs: [
      "Offline map tiles & GPS coordinate pinning",
      "Queue-based photo & form upload manager",
      "Export GeoJSON langsung dari perangkat",
    ],
    repoUrl: "https://github.com/nalaa-dev/geo-survey-pro",
    apkDownloadUrl: "https://github.com/nalaa-dev/geo-survey-pro/releases",
    screens: [
      {
        title: "OFFLINE MAP",
        description:
          "Penandaan titik lokasi survei lengkap dengan layer peta offline.",
      },
      {
        title: "FIELD FORM",
        description:
          "Formulir dinamis dengan lampiran foto terkompresi dan timestamp GPS.",
      },
      {
        title: "SYNC QUEUE",
        description:
          "Antrean unggahan otomatis saat perangkat kembali terhubung ke internet.",
      },
    ],
  },
];

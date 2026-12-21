# Product Requirements Document (PRD)
## NALAA.DEV // Pixel Game Portfolio

- **Versi:** 1.0
- **Owner:** Maulana Syahbana (Nalaa)
- **Target Stack:** Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, Web Audio API
- **Tema Utama:** Retro 8-Bit / 16-Bit Pixel Game dengan palet warna **Midnight Purple**

---

## 1. Latar Belakang & Tujuan Produk
Website portofolio ini bertujuan untuk menampilkan proyek **Full-Stack Web** dan **Flutter Mobile (APK)** secara interaktif dan berkesan. Alih-alih menggunakan layout portofolio statis biasa, setiap proyek dikemas sebagai **"Game Cartridge"** yang dapat dipilih dan "dimainkan" langsung di dalam bingkai **Monitor CRT Retro** (untuk proyek Web) atau **Konsol Handheld bergaya Game Boy** (untuk proyek Mobile APK).

### Tujuan Utama (Goals)
1. **Memorable First Impression:** Memberikan pengalaman unik bagi *recruiter*, klien, dan sesama developer sejak detik pertama membuka halaman.
2. **Interactive Project Showcase:** Pengunjung tidak hanya membaca deskripsi proyek, tetapi bisa mencoba simulasi fitur, menggeser *screenshot* lewat D-Pad, dan melihat *tech stack* ala *RPG Item Stats*.
3. **High Performance & Accessibility:** Tetap ringan, responsif di *desktop* maupun *mobile*, serta memiliki kontrol audio (*mute/unmute*) yang ramah pengguna.

---

## 2. Target Pengguna (User Personas)
1. **Tech Recruiter / HR:** Ingin melihat keahlian teknis, *tech stack*, proyek nyata, serta akses cepat ke GitHub, LinkedIn, dan Email.
2. **Freelance Client / Founder:** Ingin melihat kualitas visual & fungsionalitas aplikasi Web maupun Mobile APK yang pernah dibuat.
3. **Fellow Developers:** Ingin mengeksplorasi detail arsitektur, *source code*, dan interaktivitas UI.

---

## 3. Ruang Lingkup Fitur (Functional Requirements)

### 3.1 Top Retro HUD Navbar
- **Status:** Sticky di bagian atas layar.
- **Elemen:**
  - Badge Avatar Pixel + Nama Pemain (`P1: NALAA`) + Level (`LV.21 DEV`).
  - Navigasi cepat: `START`, `CARTRIDGES`, `STATS`, `CONTACT` (dengan strip navigasi khusus di tampilan mobile).
  - **Tombol SFX Toggle (`SFX: ON / OFF`):** Mengaktifkan atau mematikan efek suara 8-bit secara global.

### 3.2 Hero Section ("Start Screen")
- **Status Pill:** Indikator berkedip `PRESS START // INSERT CARTRIDGE TO PLAY`.
- **Judul Utama:** `NALAA.DEV // PIXEL PORTFOLIO` dengan efek *neon glow*.
- **Interactive RPG Dialogue Box:**
  - Menampilkan perkenalan diri dengan efek animasi *typewriter*.
  - Dilengkapi tombol `[ REPLAY ]` untuk mengulang animasi teks.
- **CTA Buttons:**
  - `SELECT CARTRIDGE` (scroll ke bagian proyek).
  - `PLAYER STATS` (scroll ke bagian skill).

### 3.3 Project Showcase ("Select Cartridge")
- **Filter Tabs (RPG Menu):**
  - `ALL` — Menampilkan semua proyek.
  - `WEB QUESTS` — Menyaring proyek bertipe `web` (`WEB-ROM`).
  - `MOBILE APKS` — Menyaring proyek bertipe `mobile` (`APK-PAK`).
- **Cartridge Card:**
  - Desain fisik menyerupai kaset game retro (memiliki *grip bars* di bagian atas, stiker label di tengah, ikon pixel SVG, tahun rilis, deskripsi singkat, dan maksimal 3 tag *tech stack*).
  - Efek *hover* terangkat (*translateY*) dengan *glow* ungu neon + suara *hover blip*.
  - Klik pada kartu `WEB-ROM` membuka **CRT Monitor Modal**; klik pada kartu `APK-PAK` membuka **Handheld Console Modal**.

### 3.4 Interactive CRT Retro Monitor Modal (Khusus Web Projects)
- **Bingkai:** Monitor tabung (CRT) berwarna *midnight purple* dengan indikator lampu power cyan dan efek *scanline* + *glare* tipis di layar.
- **Mode Tab di Dalam Layar:**
  - **`LIVE PREVIEW`:** Menampilkan demo interaktif (bisa berupa `<iframe>` live app, video demo, atau *interactive mini-sandbox* seperti di prototipe).
  - **`RPG ITEM STATS`:** Menampilkan *Assigned Role*, *Equipped Gear* (Tech Stack), dan *Key Buffs* (Fitur Utama).
- **Tombol Aksi Bawah:** `VISIT LIVE`, `SOURCE CODE`, dan `EJECT` (tutup modal).
- **Keyboard Support:** Tombol `ESC` untuk menutup modal.

### 3.5 Interactive Handheld Console Modal (Khusus Mobile APKs)
- **Bingkai:** Konsol genggam (Game Boy Color style) berwarna *midnight purple*.
- **Layar Backlit:**
  - Menampilkan *slide* fitur/screenshot aplikasi dengan indikator titik (*pagination dots*) di bagian bawah layar.
  - Dapat beralih ke mode **`RPG ITEM STATS`** untuk melihat *tech stack* dan fitur utama.
- **Kontrol Interaktif:**
  - **D-Pad (Kiri/Kanan/Atas/Bawah):** Menggeser *slide* layar aplikasi (mendukung klik mouse/touch maupun tombol panah keyboard `ArrowLeft` / `ArrowRight`).
  - **Tombol `A` / `SELECT` (atau tombol keyboard `A`):** Toggle tampilan antara *Screen Preview* dan *RPG Item Stats*.
  - **Tombol `B` / `ESC`:** Menutup modal (*Eject*).
  - **Tombol `START` / `DOWNLOAD APK`:** Memicu unduhan file `.apk` atau menuju halaman *release*.
  - **Tombol `VIEW REPO`:** Membuka repositori GitHub proyek.

### 3.6 Player Stats & Equipped Gear
- **8-Bit Segmented Skill Bars:** Menampilkan tingkat penguasaan teknologi (Next.js/React, Flutter/Dart, Laravel/PHP, Python/AI, Supabase/Firebase) dalam bentuk bar tersegmentasi (12 blok per bar).
- **Equipped Gear:** Daftar badge *tech stack* utama.
- **Passive Buffs:** Daftar keunggulan arsitektur/pengembangan (Offline-First, Real-Time WebSockets, AI Integration).

### 3.7 Save Point (Contact Footer)
- Ajakan kolaborasi bergaya *Save Point* (`CONTINUE? // CONTACT`).
- Tombol aksi cepat ke **GitHub**, **LinkedIn**, dan **Email** (dilengkapi fitur *one-click copy to clipboard* + notifikasi *Retro Toast*).

### 3.8 Sistem Audio 8-Bit (Web Audio API)
- Menggunakan sintesis audio ringan via **Web Audio API** (tanpa perlu mengunduh file `.mp3` eksternal) untuk:
  - `hover`: Blip nada tinggi singkat.
  - `click`: Bunyi tombol menu.
  - `dpad`: Bunyi klik mekanis D-Pad.
  - `confirm`: Arpeggio 3 nada saat membuka cartridge/aksi utama.
  - `eject`: Nada turun (*sawtooth*) saat menutup modal.

---

## 4. Struktur Data Proyek (TypeScript Interface)

```ts
export type ProjectType = 'web' | 'mobile';

export interface MobileScreenSlide {
  title: string;
  imageUrl?: string; // Opsional jika memakai gambar/video asli
  description?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  type: ProjectType;
  tag: 'WEB-ROM' | 'APK-PAK';
  year: string;
  role: string;
  shortDesc: string;
  gear: string[];
  buffs: string[];
  liveUrl?: string;
  repoUrl?: string;
  apkDownloadUrl?: string;
  screens?: MobileScreenSlide[]; // Khusus tipe 'mobile'
}
```

---

## 5. Non-Functional Requirements
- **Responsivitas:** Layout harus nyaman digunakan pada layar mobile (`360px+`), tablet (`768px+`), dan desktop (`1280px+`).
- **Performa:** Skor Lighthouse Performance $\ge 90$. Gunakan format `.webp` untuk gambar pixel dan `image-rendering: pixelated` agar aset tidak buram.
- **Aksesibilitas:** Semua tombol interaktif (termasuk D-Pad dan tombol modal) harus memiliki `aria-label` dan dapat diakses melalui keyboard.
- **Deployment:** Siap di-deploy ke **Vercel** secara otomatis melalui integrasi GitHub.
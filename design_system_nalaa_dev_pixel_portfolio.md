# Design System & UI Specification
## NALAA.DEV // Pixel Game Portfolio

Dokumen ini menjadi acuan visual, warna, tipografi, efek retro, dan komponen UI agar implementasi kode (Next.js + Tailwind CSS) konsisten dengan prototipe **Midnight Purple Pixel Game**.

---

## 1. Palet Warna (Midnight Purple Arcade)

Konfigurasi warna ini dapat langsung dimasukkan ke `tailwind.config.ts` atau variabel CSS di `globals.css`.

| Token Nama | Kode Hex | Penggunaan Utama |
| :--- | :--- | :--- |
| `void` | `#0B0614` | Latar belakang utama halaman & layar dalam konsol |
| `surface` | `#160C28` | Bodi kartu, dialog box, panel stats, dan container |
| `surfaceLight` | `#21123B` | Highlight permukaan sekunder & gradasi atas cartridge |
| `pixelBorder` | `#3B1E66` | Garis tepi 8-bit standar, pembatas section, dan grip cartridge |
| `lavender` | `#B77BFF` | Aksen utama, efek *hover glow*, judul neon, dan highlight border |
| `cyanArcade` | `#00F5D4` | Tombol aksi utama (`CTA`), status aktif, tag `WEB-ROM`, indikator power |
| `magentaRetro` | `#FF4D8D` | Tombol aksi sekunder/eject (`A`/`B` Game Boy), tag `APK-PAK`, aksen peringatan |
| `lilac` | `#F3E8FF` | Warna teks utama agar kontras tinggi namun tidak menyilaukan mata |

---

## 2. Tipografi (Google Fonts)

Menggunakan 3 font pixel dengan pembagian peran yang tegas agar estetika retro tetap mudah dibaca:

1. **Heading, HUD, & Tombol (`font-pixel`)**
   - **Font:** `Press Start 2P`
   - **Ukuran:** `8px` – `10px` (badge/tag/nav), `12px` – `16px` (judul kartu & modal), `20px` – `36px` (Hero Title).
   - **Catatan:** Hindari memakai font ini untuk paragraf panjang.
2. **Body Text & Deskripsi (`font-body`)**
   - **Font:** `Pixelify Sans` (weights: `400, 500, 600, 700`)
   - **Ukuran:** `14px` – `18px` (`text-sm` hingga `text-lg`).
   - **Penggunaan:** Deskripsi proyek, daftar fitur (*buffs*), dan teks footer.
3. **RPG Dialogue Box (`font-vt`)**
   - **Font:** `VT323`
   - **Ukuran:** `24px` – `26px` dengan `leading-snug`.
   - **Penggunaan:** Teks *typewriter* di Hero Section agar terasa seperti terminal/dialog RPG klasik.

---

## 3. Teknik Styling Pixel Art (CSS Patterns)

### 3.1 Crisp Pixel Rendering
Selalu terapkan pada `body` dan semua elemen gambar/ikon pixel:
```css
image-rendering: pixelated;
```
Untuk ikon SVG pixel, tambahkan atribut/CSS:
```css
shape-rendering: crispEdges;
```

### 3.2 Stepped Pixel Border (Tanpa Border-Radius)
Gunakan `box-shadow` bertumpuk 4 arah untuk menghasilkan sudut kotak-kotak (*stepped corners*) khas 8-bit:
```css
.pixel-box {
  background-color: #160C28;
  box-shadow:
    0 -4px 0 0 #3B1E66,
    0 4px 0 0 #3B1E66,
    -4px 0 0 0 #3B1E66,
    4px 0 0 0 #3B1E66,
    0 8px 0 0 rgba(0, 0, 0, 0.65);
}
```

### 3.3 Efek CRT Scanlines & Glare
Diterapkan sebagai *overlay* `pointer-events: none` di dalam layar CRT dan secara tipis di seluruh halaman:
```css
.crt-scanlines {
  background: repeating-linear-gradient(
    0deg,
    rgba(0, 0, 0, 0.22) 0px,
    rgba(0, 0, 0, 0.22) 1px,
    transparent 1px,
    transparent 3px
  );
  pointer-events: none;
}
```

---

## 4. Spesifikasi Komponen Utama

### 4.1 Arcade Pixel Buttons
Memiliki 3 varian warna:
- **Primary (`cyanArcade`):** Background `#00F5D4`, teks `#0B0614`, shadow bawah `#043832`.
- **Secondary (`purple`):** Background `#261445`, teks `#F3E8FF`, border shadow `#B77BFF`.
- **Danger / Eject (`magentaRetro`):** Background `#FF4D8D`, teks `#FFFFFF`, shadow bawah `#4D0A23`.
- **Interaksi:**
  - `hover`: Naik `-2px` + *outer neon glow*.
  - `active`: Turun `+3px` dengan shadow bawah memendek (efek tombol fisik tertekan).
  - Transisi menggunakan `steps(2)` agar terasa *snappy* khas game retro.

### 4.2 Cartridge Card (Project Grid)
- **Struktur:**
  1. **Top Grip:** Pola garis horizontal berulang (`repeating-linear-gradient`) mengapit tag tipe (`WEB-ROM` / `APK-PAK`).
  2. **Sticker Label:** Kotak `#0B0614` di dalam bodi kartu berisi ikon SVG `48x48px`, tahun rilis, judul, deskripsi 2 baris, dan maksimal 3 *mini badges*.
  3. **Bottom Connector:** 3 kotak pixel kecil di kiri + teks aksi (`BOOT CRT >` / `PLAY HANDHELD >`) di kanan.
- **Hover State:** Terangkat `-8px` dengan transisi `0.14s steps(3)` dan *glow* ungu `rgba(183, 123, 255, 0.4)`.

### 4.3 CRT Monitor Modal (Web Showcase)
- **Dimensi:** `max-w-4xl`, responsif penuh di mobile.
- **Bezel:** Warna `#1E1038` dengan border `4px solid #4C2885` dan lampu indikator power bulat `#00F5D4` berkedip (`animate-pulse`).
- **Layar Dalam:** Background `#090412` dengan `inset` shadow gelap + `crt-scanlines`.

### 4.4 Handheld Console Modal (Mobile APK Showcase)
- **Dimensi:** `max-w-md` (proporsi vertikal konsol genggam).
- **Bodi:** Gradasi `#2B154E` ke `#1A0C33`, sudut bawah melengkung khas Game Boy (`rounded-b-[2.5rem]`).
- **Kontrol Bawah:**
  - Kiri: **D-Pad** grid `3x3` (`w-28 h-28`) dengan 4 tombol arah aktif.
  - Kanan: Tombol bulat **`B`** dan **`A`** (`w-12 h-12 rounded-full`) dimiringkan `-12deg` berwarna `#FF4D8D`.
  - Tengah bawah: Tombol pil miring `SELECT` dan `START`.

---

## 5. Animasi & Motion Guidelines
Gunakan fungsi *timing* **`steps()`** alih-alih kurva `ease-in-out` yang terlalu halus agar semua gerakan terasa autentik seperti *frame rate* konsol retro:
- **Modal Pop-In:** `scale(0.92) -> scale(1)` dalam `0.16s steps(4)`.
- **Toast Notification:** `translateY(24px) -> translateY(0)` dalam `0.16s steps(4)`.
- **Blinking Cursor:** `0.8s infinite` dengan perpindahan opasitas langsung (`0%–49%: 1`, `50%–100%: 0`).
- **Starfield Background:** Canvas ringan dengan ~65 bintang pixel (`2px–3px`) bergerak lambat ke bawah dalam palet `#00F5D4`, `#B77BFF`, dan `#4C2885`.

---

## 6. Rekomendasi Struktur Folder (Next.js App Router)

```text
src/
├── app/
│   ├── layout.tsx          # Load Google Fonts (Press Start 2P, Pixelify Sans, VT323)
│   ├── globals.css         # Pixel borders, CRT scanlines, scrollbar, animations
│   └── page.tsx            # Halaman utama (menggabungkan semua section)
├── components/
│   ├── StarfieldCanvas.tsx # Background bintang pixel
│   ├── NavbarHUD.tsx       # Top HUD + SFX Toggle
│   ├── HeroStartScreen.tsx # Judul neon + Typewriter RPG Dialogue
│   ├── CartridgeGrid.tsx   # Filter tabs + daftar CartridgeCard
│   ├── CRTMonitorModal.tsx # Modal interaktif untuk Web Projects
│   ├── HandheldModal.tsx   # Modal Game Boy interaktif untuk Mobile APKs
│   ├── PlayerStats.tsx     # 8-bit segmented skill bars & Equipped Gear
│   ├── SavePointFooter.tsx # Contact section + Copy Email
│   └── RetroToast.tsx      # Notifikasi toast bergaya arcade
├── data/
│   └── projects.ts         # Data proyek Web & Mobile APK (ProjectItem[])
└── lib/
    └── sfx.ts              # Web Audio API 8-bit synthesizer hook/helper
```
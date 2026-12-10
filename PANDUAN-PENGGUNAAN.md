# Panduan Penggunaan Template Portofolio

Dokumen ini menjelaskan cara memakai, mengisi, mengustomisasi, dan men-deploy template portofolio ini — dari nol sampai online. Ditulis untuk **pengguna non-teknis** (mengisi konten lewat form) sekaligus **tim/developer** (mengustomisasi kode).

---

## 1. Ringkasan

Template ini punya **dua bagian**:

| Bagian | URL / File | Fungsi |
| --- | --- | --- |
| **Portofolio** | `index.html` | Website portofolio yang dilihat pengunjung. |
| **Generator** | `buat-template.html` | Form pengisian data ("buat-template") untuk mengisi semua konten + upload gambar. |

Alur besarnya:

```text
Isi form generator  ->  Export ke Project  ->  public/portfolio-data.json + gambar  ->  Website portofolio otomatis menampilkan data baru
```

Prinsip utamanya: **konten dipisahkan dari tampilan**. Semua isi (nama, foto, pendidikan, pengalaman, dll.) disimpan sebagai data, sehingga tidak perlu mengubah kode React untuk mengganti konten.

---

## 2. Kebutuhan Sistem

- **Node.js** versi 18 atau lebih baru + **npm** — [unduh di nodejs.org](https://nodejs.org).
- **Google Chrome** atau **Microsoft Edge** (versi terbaru) — dibutuhkan untuk fitur *Export ke Project* (menyimpan file langsung ke folder).
- Editor kode (opsional, mis. VS Code) bila ingin mengustomisasi tampilan.

---

## 3. Struktur Proyek

```text
template-portofolio6/
├── index.html               # Halaman portofolio utama (hasil akhir)
├── public/
│   ├── portfolio-data.json  # ⭐ DATA UTAMA portofolio (dapat diubah/di-export)
│   ├── favicon.svg          # Favicon bertema ember orange
│   └── assets/              # Aset media terstruktur
│       ├── profile/         #   -> foto profil
│       ├── gallery/         #   -> foto galeri "Tentang Saya"
│       └── certificates/    #   -> foto sertifikat
├── src/
│   ├── types/portfolio.ts   # ⭐ Skema data canonical TypeScript
│   ├── data/
│   │   ├── portfolioData.ts # Data default berbahasa Indonesia
│   │   └── loadPortfolio.ts # Pembaca JSON runtime & penyimpan preview localStorage
│   ├── styles/
│   │   ├── theme.css        # 🎨 Token warna dark (#0a0a0a & #ED5724) & keyframes
│   │   └── index.css        # Tipografi monospaced & utility styles
│   ├── animations/
│   │   ├── textScramble.ts  # Efek text scramble acak (*&@#%$-_:/;!?+=<>)
│   │   └── magnetic.ts      # Efek hover magnetis tombol
│   ├── three/
│   │   └── ParticleField.tsx# Canvas Three.js partikel interaktif
│   ├── components/
│   │   ├── ui/              # Preloader, PageTransition, Cursor, SectionHead, Modal
│   │   ├── layout/          # Navbar (blur & mobile drawer) & Footer (grid pulse)
│   │   └── sections/        # Hero, Stats, Work, About, Timeline, Services, Pricing, Certs
│   ├── generator/
│   │   └── GeneratorPage.tsx# Form generator /buat-template berdesain serasi
│   ├── App.tsx              # Router & pengatur transisi curtain halaman
│   └── main.tsx             # Entry point React 19
├── AGENTS.md                # Peraturan & standar arsitektur untuk tim & AI
├── SKILL.md                 # Standar implementasi, pola kode, & animasi
├── PRD.md                   # Product Requirements Document
└── PANDUAN-PENGGUNAAN.md    # Panduan komprehensif bagi pengguna & pengembang
```

**File terpenting untuk konten:** `public/portfolio-data.json`.

---

## 4. Cara Menjalankan

Jalankan perintah di folder proyek:

| Perintah | Fungsi |
| --- | --- |
| `npm install` | Memasang semua kebutuhan (sekali saja di awal). |
| `npm run dev` | Menjalankan server pengembangan (hot reload). |
| `npm run build` | Membuat versi siap-deploy ke folder `dist/`. |
| `npm run preview` | Meninjau hasil `dist/` secara lokal. |
| `npm run lint` | Memeriksa kualitas kode. |

Saat `npm run dev` berjalan, buka:

- **Portofolio:** `http://localhost:5173/`
- **Form generator:** `http://localhost:5173/buat-template.html`

> Nomor port bisa berbeda; lihat pesan di terminal.

---

## 5. Cara Mengisi Data (2 Cara)

### 📋 Persiapan Data (Siapkan Sebelum Mengisi)

Siapkan dulu seluruh data berikut (mis. catat di Notes/Word), supaya proses pengisian form cepat dan tidak bolak-balik. Tanda ✅ = wajib diisi.

**1) Brand / Situs (header & footer)**

| Data | Wajib | Contoh |
| --- | :---: | --- |
| Nama brand (kata depan) | ✅ | `PORTOFOLIO` |
| Akhiran brand (warna aksen) | ✅ | `.MU` |
| Inisial logo (maks 3 huruf) | ✅ | `YP` |
| Deskripsi singkat footer | ✅ | `Portofolio profesional dan kreatif...` |
| Catatan footer (opsional) | – | `untuk Pengembang Kreatif Indonesia` |
| Tahun copyright | ✅ | `2026` |
| Nama copyright | ✅ | `bikin.portofoliomu` |

**2) Data Pribadi**

| Data | Wajib | Contoh / format |
| --- | :---: | --- |
| Nama lengkap | ✅ | `Alex Pratama` |
| Profesi (badge di hero) | ✅ | `KREATIF & PROFESIONAL DIGITAL` |
| Kalimat pembuka (headline) | – | 1 kalimat singkat |
| Nomor WhatsApp | ✅ | `+6281234567890` (format internasional) |
| Email | ✅ | `nama@example.com` |
| Tanggal lahir | ✅ | `1998-05-14` (YYYY-MM-DD) |
| Foto profil | ✅ | 1 gambar (lihat tabel foto) |

**3) Tentang Saya (About)**

- ✅ Deskripsi diri: 1–2 paragraf.
- ✅ Foto galeri: 1–10 gambar (masing-masing sebaiknya punya keterangan singkat).

**4) Pendidikan** — boleh lebih dari satu. Setiap entri: `periode`, `nama institusi`, `keterangan` (opsional).

**5) Pengalaman Profesional** — boleh lebih dari satu. Setiap entri: `nama perusahaan`, `jabatan`, `periode`, dan `beberapa poin pencapaian` (tiap poin jadi satu baris/bullet).

**6) Keahlian (Skills)** — beberapa grup; setiap grup punya `nama grup` + `daftar skill` (pisahkan dengan koma).

**7) Kemampuan Bahasa** — beberapa bahasa; setiap entri: `nama bahasa` + `tingkat` (opsional, mis. "Fasih").

**8) Sertifikat & Lisensi** — boleh lebih dari satu. Setiap entri: `judul`, `penerbit` (opsional), `tahun` (opsional), dan `foto sertifikat` ✅.

**9) Media Sosial** — `Instagram`, `LinkedIn`, `TikTok`, `Facebook` (isi `-` bila tidak ada).

#### Persiapan Foto

| Jenis foto | Format | Rasio & ukuran disarankan | Ukuran file |
| --- | --- | --- | --- |
| Foto profil | JPG / PNG / WebP | Persegi (1:1), min 500×500 px | < 1 MB |
| Foto galeri | JPG / PNG / WebP | 4:3 atau 3:2, min 800 px sisi terpanjang | < 1,5 MB |
| Foto sertifikat | JPG / PNG / WebP | 3:2 atau 4:3, teks harus jelas terbaca | < 2 MB |

> Beri nama file yang rapi sebelum di-upload (mis. `profil.jpg`, `galeri-1.jpg`, `sertifikat-1.jpg`). Semua gambar akan otomatis ditata ke folder `public/assets/...` saat Export ke Project.

#### Template Isian Cepat (salin & isi)

```text
== BRAND ==
Nama brand        :
Akhiran brand     :
Inisial logo      :
Deskripsi footer  :
Catatan footer    :
Tahun copyright   :
Nama copyright    :

== PRIBADI ==
Nama lengkap      :
Profesi           :
Headline          :
WhatsApp          :
Email             :
Tanggal lahir     :
File foto profil  :

== TENTANG SAYA ==
Deskripsi (1-2 paragraf) :
File foto galeri (1-10)  :

== PENDIDIKAN (bisa banyak) ==
- Periode | Institusi | Keterangan

== PENGALAMAN (bisa banyak) ==
- Perusahaan | Jabatan | Periode
  * Poin pencapaian 1
  * Poin pencapaian 2

== SKILLS (bisa banyak grup) ==
- Nama grup : skill1, skill2, skill3

== BAHASA ==
- Bahasa | Tingkat

== SERTIFIKAT (bisa banyak) ==
- Judul | Penerbit | Tahun | File foto

== MEDIA SOSIAL ==
Instagram :
LinkedIn  :
TikTok    :
Facebook  :
```

### Cara A — Lewat Form Generator (disarankan untuk non-teknis)

1. Jalankan `npm run dev` lalu buka `http://localhost:5173/buat-template.html`
   (atau buka file `dist/buat-template.html` hasil build di Chrome/Edge).
2. Isi form dari atas ke bawah (lihat daftar bagian di bawah).
3. Upload gambar pada kolom yang tersedia (foto profil, galeri, sertifikat).
4. Klik **Export ke Project** → pilih **folder utama proyek** (folder yang berisi `public/`, `src/`, `package.json`).
5. Selesai — `public/portfolio-data.json` dan gambar di `public/assets/` otomatis diperbarui.

**Bagian-bagian form:**

| No | Bagian | Isi |
| --- | --- | --- |
| 0 | Informasi Situs & Brand | Nama brand, inisial logo, teks footer, copyright |
| 1 | Informasi Pribadi & Judul Hero | Nama, profesi, tagline, WhatsApp, email, tanggal lahir, foto profil |
| 2 | Tentang Saya & Galeri Foto | Deskripsi diri + foto galeri (maks 10) |
| 3 | Pendidikan | Riwayat studi (bisa tambah/hapus) |
| 4 | Pengalaman Profesional | Riwayat kerja + poin pencapaian |
| 5 | Keahlian (Skills) | Grup keahlian + daftar skill |
| 6 | Kemampuan Bahasa | Bahasa + tingkat |
| 7 | Foto Sertifikat & Lisensi | Judul, penerbit, tahun, foto sertifikat |
| 8 | Link Media Sosial | Instagram, LinkedIn, TikTok, Facebook (isi `-` jika tidak ada) |

> ⚠️ **Jangan pernah** memasukkan data sensitif seperti NIK, nomor rekening, PIN, password, atau OTP.

### Cara B — Edit JSON Secara Manual (untuk developer)

1. Buka `public/portfolio-data.json`.
2. Ubah nilainya sesuai kebutuhan (format mengikuti skema di bagian 6).
3. Simpan — website langsung memuat data terbaru saat di-refresh.

Cara ini cocok bila hanya mengganti teks tanpa upload gambar baru.

---

## 6. Referensi Struktur Data (Skema)

Semua data disimpan dalam satu objek JSON di `public/portfolio-data.json`. Skema ini juga didefinisikan di `src/types/portfolio.ts`.

```json
{
  "site": {
    "brandName": "PORTOFOLIO",
    "brandSuffix": ".MU",
    "brandInitials": "YP",
    "tagline": "Portofolio profesional dan kreatif...",
    "footerNote": "untuk Pengembang Kreatif Indonesia",
    "copyrightYear": "2026",
    "copyrightName": "bikin.portofoliomu"
  },
  "personal": {
    "name": "Nama Lengkap",
    "profession": "Profesi / Badge",
    "headline": "Tagline hero",
    "whatsapp": "+6281234567890",
    "email": "nama@example.com",
    "birthDate": "1998-05-14",
    "profileImage": "/assets/profile/profile.jpg"
  },
  "about": "Deskripsi tentang saya...",
  "gallery": [
    { "id": "g1", "src": "/assets/gallery/photo-01.jpg", "alt": "Deskripsi foto" }
  ],
  "education": [
    { "id": "edu1", "period": "2019 - 2023", "institution": "Universitas", "description": "Jurusan..." }
  ],
  "experience": [
    {
      "id": "exp1",
      "company": "Nama Perusahaan",
      "role": "Jabatan",
      "period": "2023 - Sekarang",
      "description": ["Pencapaian 1", "Pencapaian 2"]
    }
  ],
  "skills": [
    { "id": "sk1", "name": "Nama Grup", "items": ["Skill A", "Skill B"] }
  ],
  "languages": [
    { "id": "lang1", "name": "Bahasa Inggris", "level": "Fasih" }
  ],
  "certificates": [
    {
      "id": "cert1",
      "title": "Judul Sertifikat",
      "issuer": "Penerbit",
      "year": "2023",
      "image": "/assets/certificates/cert-01.jpg"
    }
  ],
  "socials": {
    "instagram": "https://instagram.com/...",
    "linkedin": "https://linkedin.com/in/...",
    "tiktok": "https://tiktok.com/@...",
    "facebook": "-"
  }
}
```

### Tabel Field Penting

| Field | Tipe | Keterangan |
| --- | --- | --- |
| `site.brandName` | teks | Kata depan brand (mis. `PORTOFOLIO`). |
| `site.brandSuffix` | teks | Akhiran brand berwarna aksen (mis. `.MU`). |
| `site.brandInitials` | teks | Inisial di kotak logo (maks 3 huruf). |
| `personal.profileImage` | path | Foto profil, mis. `/assets/profile/profile.jpg`. |
| `gallery[].src` | path | Foto galeri (bisa diklik untuk diperbesar). |
| `certificates[].image` | path | Foto sertifikat (bisa diklik untuk diperbesar). |
| `experience[].description` | array teks | Setiap item jadi satu poin (*bullet*). |
| `skills[].items` | array teks | Daftar skill dalam satu grup. |
| `socials.*` | URL / `-` | Isi `-` bila tidak ada; otomatis disembunyikan. |

> **Aturan path gambar:** selalu berupa path web relatif (mis. `/assets/profile/profile.jpg`), **bukan** path komputer seperti `C:\Users\...`.

---

## 7. Gambar & Aset

### Format & ukuran

- Format yang didukung: **JPEG, PNG, WebP**.
- Maksimum **10 MB per file**.
- Rekomendasi: foto profil **< 1 MB**, sertifikat **< 2 MB** agar website cepat.

### Di mana gambar disimpan?

Saat memakai tombol **Export ke Project**, gambar otomatis disimpan ke folder yang benar:

| Yang di-upload | Lokasi simpan | Path yang ditulis ke JSON |
| --- | --- | --- |
| Foto profil | `public/assets/profile/` | `/assets/profile/profile.jpg` |
| Foto galeri (ke-1) | `public/assets/gallery/` | `/assets/gallery/photo-01.jpg` |
| Foto galeri (ke-2) | `public/assets/gallery/` | `/assets/gallery/photo-02.jpg` |
| Foto sertifikat (ke-1) | `public/assets/certificates/` | `/assets/certificates/cert-01.jpg` |

Ekstensi file mengikuti jenis file yang di-upload (`.jpg`, `.png`, atau `.webp`).

> Folder `public/assets/...` akan dibuat **otomatis** oleh proses export bila belum ada. Anda tidak perlu membuatnya manual.

---

## 8. Kustomisasi Tampilan

### 8.1 Mengganti Nama Brand & Footer

Cukup ubah lewat form bagian **(0) Informasi Situs & Brand**, atau edit objek `site` di `public/portfolio-data.json`:

| Field | Yang berubah di website |
| --- | --- |
| `brandName` + `brandSuffix` | Teks brand di **navbar** dan **footer** (akhiran berwarna hijau). |
| `brandInitials` | Huruf di kotak logo navbar/footer. |
| `tagline` | Deskripsi singkat di footer. |
| `footerNote` | Teks baris "Dibuat dengan ..." di footer. **Kosongkan untuk menyembunyikannya.** |
| `copyrightYear` | Tahun pada baris `© ...` (kosongkan = tahun otomatis). |
| `copyrightName` | Nama brand pada baris `© ...`. |

### 8.2 Mengganti Warna & Tema

Palet warna terpusat di **`src/styles/theme.css`** (variabel CSS root):

```css
:root {
  --bg: #0a0a0a;                       /* Hitam pekat obsidian */
  --fg: #ED5724;                       /* Oranye elektrik (aksen utama) */
  --fg-dim: rgba(237, 87, 36, 0.5);   /* Aksen redup */
  --fg-faint: rgba(237, 87, 36, 0.08); /* Aksen transparan untuk track / garis */
  --text: #f0ece4;                     /* Putih gading / bone white */
  --text-dim: rgba(240, 236, 228, 0.45); /* Teks keterangan editorial */
  --border: rgba(240, 236, 228, 0.08); /* Garis batas halus */
  --mono: 'Space Mono', 'Courier New', monospace;
  --sans: 'JetBrains Mono', 'Space Mono', monospace;
}
```

> **Tips Kustomisasi Cepat:**
> Cukup ubah nilai `--fg` (misalnya menjadi hijau `#00d084` atau cyan `#0693e3`) di `theme.css`. Seluruh tombol, efek pulsa grid, scanline, orb, preloader, dan transisi curtain halaman akan otomatis mengikuti warna baru tersebut!

### 8.3 Mengubah Teks Statis & Urutan Section

- **Judul/label section** (mis. "PROYEK PILIHAN", "TENTANG SAYA", "LAYANAN & SPESIALISASI") ada di masing-masing file komponen di `src/components/sections/`.
- **Urutan & komposisi section** diatur di `src/App.tsx`.
- **Navigasi navbar & footer** ada di `src/components/layout/Navbar.tsx` dan `Footer.tsx`.

### 8.4 Efek & Animasi Khusus

- **Text Scramble (`*&@#%$-_:/;!?+=<>`):** Diatur oleh `src/animations/textScramble.ts` saat pointer menyentuh tombol atau judul.
- **Traveling Light Pulses & Scanline:** Keyframe CSS didefinisikan secara efisien di `src/styles/theme.css`.
- **Mouse Following Orb:** Mengikuti koordinat kursor pengguna secara natural pada Hero.
- **Curtain Page Transition (`.ptr`):** Tiga panel bergerak (Oranye - Hitam - Oranye) saat berpindah antara Portofolio dan Generator `/buat-template`.
- **Three.js Particle Field:** Terletak di `src/three/ParticleField.tsx`, bereaksi halus terhadap posisi kursor dan otomatis mati pada mode *reduced motion*.

---

## 9. Duplikasi Template untuk Klien Baru

Template ini dipakai berulang untuk beberapa portofolio (bukan multi-tenant). Cara membuat instance baru:

1. **Salin** seluruh folder proyek (tanpa `node_modules/` dan `dist/`) ke folder baru, mis. `portofolio-budi/`.
2. Jalankan `npm install`.
3. Isi data:
   - **Cara cepat:** buka form generator → **Export ke Project** ke folder baru tersebut, atau
   - **Manual:** ganti isi `public/portfolio-data.json` dan taruh gambar di `public/assets/...`.
4. (Opsional) Sesuaikan warna/tema (lihat bagian 8.2).
5. Build & deploy (bagian 10).

---

## 10. Build & Deploy

### Build produksi

```bash
npm run build
```

Hasilnya ada di folder **`dist/`**. Karena proyek sudah dikonfigurasi memakai path relatif (`base: "./"`), folder `dist/` bisa:

- dibuka langsung dari mana saja, dan
- dihosting di root domain **atau** subfolder, tanpa konfigurasi tambahan.

### Meninjau hasil build secara lokal

```bash
npm run preview
```

### Deploy ke hosting

Unggah **seluruh isi folder `dist/`** ke hosting statis mana pun, misalnya:

- Netlify, Vercel, Cloudflare Pages (drag & drop folder `dist/`)
- GitHub Pages
- Hosting cPanel (upload isi `dist/` ke `public_html/`)

> Halaman portofolio (`index.html`) dan generator (`buat-template.html`) ikut ter-build. Untuk keamanan, disarankan **hanya meng-deploy `index.html`** ke publik dan **menyimpan `buat-template.html` untuk internal** saja.

---

## 11. Preview (Live Preview)

Generator menyediakan dua jenis pratinjau yang ter-update otomatis saat Anda mengisi form:

1. **Preview Ringkas** — panel kecil di sisi kanan (muncul pada layar lebar). Menampilkan gambaran portofolio dalam skala diperkecil tanpa menutupi form.
2. **Live Preview (penuh)** — klik tombol **Live Preview** di header atau footer CTA untuk melihat tampilan penuh (bisa ditutup dengan tombol "Tutup Preview").

Preview memakai komponen yang **sama persis** dengan website akhir, jadi apa yang Anda lihat di preview itulah hasilnya.

---

## 12. Troubleshooting / FAQ

**Tombol "Export ke Project" tidak berjalan / muncul peringatan browser.**
Fitur ini butuh browser berbasis Chromium: gunakan **Google Chrome** atau **Microsoft Edge** terbaru. Di browser lain (Firefox/Safari), gunakan tombol **Download JSON** lalu salin file ke folder `public/`.

**Sudah Export, tapi website belum berubah.**
- Pastikan saat export Anda memilih **folder utama proyek** (folder yang berisi `public/`, `src/`, dan `package.json`) — bukan folder `public` atau `dist`.
- Browser **tidak bisa** membaca `portfolio-data.json` saat file dibuka lewat `file://` (klik dua kali HTML). Jalankan lewat server: `npm run dev`, `npm run preview`, atau hosting statis, lalu refresh halaman.

**Gambar tampil sebagai foto acak (placeholder Unsplash/picsum).**
Gambar belum tersedia di `public/assets/`. Upload lewat form lalu **Export ke Project** kembali.

**Ada section yang kosong (mis. belum ada sertifikat).**
Itu wajar — section menampilkan pesan "Belum ada ..." dan tidak akan error. Tambahkan datanya bila sudah siap.

**Ingin menghapus semua isi satu section.**
Hapus semua item di section tersebut (tombol Hapus) atau jadikan arraynya `[]` di JSON.

**Error saat `npm run build`.**
Jalankan `npm run build` dan baca pesan error di terminal. Umumnya karena teks JSON yang tidak valid (mis. koma atau tanda kutip salah) di `public/portfolio-data.json`.

**Animasi terasa berlebihan / ingin lebih kalem.**
Kurangi/matikan ikon melayang di `src/components/ui/SectionAmbientFloat.tsx` dan `HeroFloatingParticles.tsx`.

**Ingin mengetes dari HP / dibagikan lewat link (Cloudflare Tunnel).**
1. Jalankan `npm run dev`.
2. Di terminal lain: `cloudflared tunnel --url http://localhost:5173` (file `cloudflared.exe` sudah ada di folder proyek).
3. Buka link `https://xxxx.trycloudflare.com` yang muncul di terminal.

Vite sudah diatur mengizinkan host `*.trycloudflare.com` (di `vite.config.ts`). Jika muncul pesan *"Blocked request … is not allowed"*, tambahkan domain yang muncul ke `server.allowedHosts` di `vite.config.ts`, lalu restart `npm run dev`.

---

## 13. Checklist Cepat (Membuat Portofolio Baru)

```text
[ ] 1. Salin folder proyek -> npm install
[ ] 2. npm run dev
[ ] 3. Buka form: http://localhost:5173/buat-template.html
[ ] 4. Isi bagian 0 (brand/footer) sampai bagian 8 (sosial media)
[ ] 5. Upload foto profil, galeri, dan sertifikat
[ ] 6. Cek "Preview Ringkas" / "Live Preview"
[ ] 7. Klik "Export ke Project" -> pilih folder utama proyek
[ ] 8. npm run build
[ ] 9. Deploy isi folder dist/ (hanya index.html untuk publik)
```

---

## 14. Istilah Singkat

| Istilah | Arti |
| --- | --- |
| **Generator / buat-template** | Form pengisian data portofolio. |
| **Portfolio data** | Objek JSON berisi seluruh konten (`public/portfolio-data.json`). |
| **Export ke Project** | Menyimpan JSON + gambar langsung ke folder proyek. |
| **Section** | Blok konten di halaman (Hero, Tentang, Pendidikan, dst.). |
| **Asset** | File gambar (foto profil, galeri, sertifikat). |

Selamat menggunakan template! 🎉




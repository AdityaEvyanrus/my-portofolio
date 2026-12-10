import type { PortfolioData } from "../types/portfolio";

export const initialPortfolioData: PortfolioData = {
  personal: {
    name: "Aditya Evyanrus",
    role: "Mahasiswa Ilmu Komunikasi, Universitas Riau",
    badge: "ILMU KOMUNIKASI · KREATIF & AI · RIAU",
    heroHeadline1: "HAI, SAYA",
    heroHeadline2: "",
    heroHeadlineAccent: "ADITYA EVYANRUS",
    quote: "“Hal yang dilakukan itu mudah, tapi melakukannya setiap hari itu yang sulit.”",
    ctaGalleryText: "Lihat Galeri",
    ctaContactText: "Hubungi Saya →",
    scrollText: "GULIR",
    whatsapp: "085266784059",
    email: "adityaevyanrus@gmail.com",
    birthDate: "2006-03-14",
    profileImage: "/assets/profile/profile.jpg",
    location: "Riau",
    shortBio: "",
  },
  stats: [
    { value: 5, suffix: "+", label: "Pengalaman & Usaha" },
    { value: 20, suffix: " Thn", label: "Umur Saat Ini" },
    { value: 7, suffix: "", label: "Keahlian Utama" },
    { value: 2, suffix: " Bahasa", label: "Kompetensi Bahasa" },
  ],
  about: {
    badge: "SIAPA SAYA",
    title1: "TENTANG",
    title2: "SAYA",
    tagline: "SIAPA SAYA & FILOSOFI",
    visionSubtitle: "Visi & Pendekatan Kerja",
    visionTitle: "Menggabungkan Kreativitas Komunikasi, Visual, dan Ekosistem AI",
    birthDateLabel: "TANGGAL LAHIR",
    whatsappLabel: "HUBUNGI VIA WA",
    galleryTitle: "GALERI AKTIVITAS & DOKUMENTASI",
    description:
      "Saya Aditya Evyanrus, mahasiswa Ilmu Komunikasi Universitas Riau. Saya aktif di industri kreatif, mulai dari fotografi dan publikasi hingga produksi video animasi berbasis kode. Saya juga tertarik membangun ekosistem kerja berbasis AI untuk membantu pekerjaan sehari-hari.",
    cards: [
      {
        num: "01",
        title: "Produksi Video Animasi Berbasis Kode",
        desc: "Memproduksi 10–20+ video animasi berbasis kode secara efisien tanpa biaya menggunakan Claude Code, Antigravity, Codex, dan OpenCode.",
      },
      {
        num: "02",
        title: "Ekosistem & Otomasi AI Agent",
        desc: "Membangun alur kerja AI multitasking dan otomasi dokumen menggunakan Hermes, model DeepSeek Flash, 9router, serta MCP (Model Context Protocol).",
      },
      {
        num: "03",
        title: "Fotografi, Publikasi & Manajemen Acara",
        desc: "Aktif mendokumentasikan acara kampus, memimpin divisi PDD, serta mengelola publikasi dan manajemen acara kreatif.",
      },
    ],
  },
  gallery: [
    {
      id: "gal-1",
      src: "/assets/gallery/aditya-evyanrus-2d.mp4",
      alt: "Video Perkenalan Animasi 2D Flat Vector Aditya Evyanrus",
      caption:
        "Video perkenalan vertikal bergaya animasi 2D flat vector dengan karakter ilustrasi ekspresif, tipografi kinetik bersorot kata kunci, transisi adegan berbasis HTML/CSS/SVG di browser, dan narasi suara.",
      mediaType: "video",
    },
    {
      id: "gal-2",
      src: "/assets/gallery/aditya-evyanrus-3d.mp4",
      alt: "Video Perkenalan Animasi 3D Karakter Blocky Aditya Evyanrus",
      caption:
        "Video perkenalan vertikal bergaya animasi 3D karakter blocky dengan pencahayaan golden-hour, sinkronisasi bibir, transisi kamera sinematik antar adegan, subtitle bold, narasi suara, dan efek suara WebAudio.",
      mediaType: "video",
    },
    {
      id: "gal-3",
      src: "/assets/gallery/perkenalan-aditya-evyanrus-1.mp4",
      alt: "Video Perkenalan Pseudo-Syntax Code Aditya Evyanrus",
      caption:
        "Video perkenalan vertikal berkonsep pengetikan kode pseudo-syntax secara real-time di latar gelap dengan efek neon glowing, sudut kamera makro miring (3D perspective), depth-of-field blur, dan narasi audio stereo.",
      mediaType: "video",
    },
  ],
  projects: [],
  education: [
    {
      id: "edu-1",
      period: "2024 — Sekarang",
      institution: "UNIVERSITAS RIAU",
      degree: "Jurusan Ilmu Komunikasi",
      description:
        "Mahasiswa aktif Ilmu Komunikasi yang berfokus pada industri kreatif, fotografi, publikasi, manajemen acara, dan produksi video animasi berbasis kode.",
    },
    {
      id: "edu-2",
      period: "2021 — 2024",
      institution: "SMAN 1 BUNGA RAYA",
      degree: "Jurusan IPA",
      description: "Pendidikan menengah atas peminatan Ilmu Pengetahuan Alam.",
    },
    {
      id: "edu-3",
      period: "2018 — 2021",
      institution: "SMPN 1 BUNGA RAYA",
      degree: "Sekolah Menengah Pertama",
      description: "Pendidikan tingkat menengah pertama.",
    },
  ],
  experience: [
    {
      id: "exp-1",
      company: "Start-up @bikin.portofoliomu",
      role: "Pendiri",
      period: "[Isi Tahun]",
      description: [
        "Membangun start-up jasa pembuatan portofolio dan berhasil mencapai lebih dari 100 ribu tayangan Reels Instagram dalam satu bulan.",
      ],
    },
    {
      id: "exp-2",
      company: "The Gateway to Culture (@g2c.arts)",
      role: "Fotografer",
      period: "25–27 November 2025",
      description: [
        "Mendokumentasikan rangkaian acara kampus The Gateway to Culture.",
      ],
    },
    {
      id: "exp-3",
      company: "Volunteer Gerakan Mengajar Desa (@mengajardesa)",
      role: "Ketua Divisi Publikasi, Dekorasi, dan Dokumentasi (PDD)",
      period: "2025",
      description: [
        "Memimpin divisi PDD dalam kegiatan volunteer Gerakan Mengajar Desa.",
      ],
    },
    {
      id: "exp-4",
      company: "Restoran Gacoan",
      role: "Station Server",
      period: "6 Bulan",
      description: [
        "Melayani lebih dari 1.000 pelanggan setiap hari sebagai Station Server.",
      ],
    },
    {
      id: "exp-5",
      company: "OSIS SMAN 1 Bunga Raya",
      role: "Ketua Divisi Bidang Acara",
      period: "2021 — 2022",
      description: [
        "Memimpin pelaksanaan proyek ulang tahun sekolah, perlombaan 17 Agustus, dan peringatan Hardiknas.",
      ],
    },
  ],
  services: [
    {
      id: "srv-1",
      num: "01",
      title: "VIDEO ANIMASI BERBASIS KODE",
      desc: "Pembuatan 10–20+ video animasi berbasis kode tanpa biaya menggunakan Claude Code, Antigravity, Codex, dan OpenCode.",
    },
    {
      id: "srv-2",
      num: "02",
      title: "OTOMASI & EKOSISTEM AI AGENT",
      desc: "Pengoperasian AI Agent (Hermes, model DeepSeek Flash), multitasking workflow AI (9router), dan pembangunan ekosistem berbasis MCP.",
    },
    {
      id: "srv-3",
      num: "03",
      title: "FOTOGRAFI & DOKUMENTASI",
      desc: "Dokumentasi visual dan fotografi untuk acara kampus, kegiatan volunteer, maupun kebutuhan konten kreatif.",
    },
    {
      id: "srv-4",
      num: "04",
      title: "PUBLIKASI & MANAJEMEN ACARA",
      desc: "Perencanaan konsep acara, publikasi media sosial, koordinasi PDD, dan eksekusi proyek kreatif.",
    },
  ],
  skills: [
    {
      id: "sk-1",
      name: "Pembuatan Video Animasi Berbasis Kode (10–20+ video, tanpa biaya)",
      items: ["Claude Code", "Antigravity", "Codex", "OpenCode"],
    },
    {
      id: "sk-2",
      name: "Pengoperasian AI Agent untuk Otomasi Kerja",
      items: ["Hermes", "Model DeepSeek Flash", "Otomasi Dokumen", "Pelatihan Skill AI"],
    },
    {
      id: "sk-3",
      name: "Multitasking Workflow AI",
      items: ["9router", "Workflow Orchestration"],
    },
    {
      id: "sk-4",
      name: "Pembangunan Ekosistem Berbasis AI",
      items: ["MCP (Model Context Protocol)", "Integrasi Ekosistem AI"],
    },
    {
      id: "sk-5",
      name: "Fotografi dan Dokumentasi",
      items: ["Fotografi Acara", "Dokumentasi Visual"],
    },
    {
      id: "sk-6",
      name: "Publikasi dan Manajemen Acara",
      items: ["Publikasi Media", "Manajemen Acara", "Koordinasi PDD"],
    },
    {
      id: "sk-7",
      name: "Pengoperasian Microsoft Office",
      items: ["Microsoft Word", "Microsoft Excel", "Microsoft PowerPoint"],
    },
  ],
  languages: [
    { id: "lang-1", name: "Bahasa Indonesia", level: "Penutur Asli (Native)" },
    { id: "lang-2", name: "Bahasa Inggris", level: "Dasar (Basic)" },
  ],
  pricing: [],
  certificates: [],
  socials: [
    { id: "soc-1", name: "Instagram", url: "https://www.instagram.com/add.eviee" },
  ],
  meta: {
    brandName: "ADITYA EVYANRUS",
    tagline:
      "Mahasiswa Ilmu Komunikasi Universitas Riau. Aktif di fotografi, publikasi, video animasi berbasis kode, dan ekosistem AI.",
    copyrightYear: "2026",
    copyrightName: "Aditya Evyanrus. Seluruh hak cipta dilindungi.",
    marqueeItems: [
      "Ilmu Komunikasi UNRI",
      "Video Animasi Berbasis Kode",
      "AI Agent & MCP",
      "Fotografi & Dokumentasi",
      "Publikasi & Manajemen Acara",
      "@bikin.portofoliomu",
      "Claude Code & Antigravity",
      "Riau, Indonesia",
    ],
  },
  timelineTexts: {
    badge: "REKAM JEJAK & KREDIBILITAS",
    title1: "PENGALAMAN",
    title2: "& PENDIDIKAN",
    expTabLabel: "Pengalaman Profesional",
    eduTabLabel: "Riwayat Pendidikan",
  },
  servicesTexts: {
    badge: "SPESIALISASI & KEAHLIAN",
    title1: "KEAHLIAN &",
    title2: "KEMAMPUAN BAHASA",
    languagesTitle: "KEMAMPUAN BAHASA & KOMUNIKASI",
  },
  certificatesTexts: {
    badge: "VALIDASI & KREDIBILITAS",
    title1: "SERTIFIKASI",
    title2: "PROFESIONAL",
  },
  contactTexts: {
    badge: "✦ TERBUKA UNTUK KOLABORASI & PROYEK KREATIF ✦",
    title1: "MARI KOLABORASI",
    title2: "BERSAMA",
    emailLabel: "Klik untuk menyalin alamat email",
    formTitle: "TULIS PESAN LANGSUNG",
    formSubtitle:
      "Punya tawaran kolaborasi kreatif, fotografi, publikasi acara, pembuatan video animasi berbasis kode, atau pengembangan workflow AI? Kirimkan pesan langsung melalui WhatsApp atau Email di bawah ini:",
    formMessageLabel: "Tulis Pesan *",
    formPlaceholder: "Ceritakan proyek kreatif, kolaborasi, atau pertanyaan Anda di sini...",
    whatsappBtnText: "Kirim via WhatsApp",
    emailBtnText: "Kirim via Email",
    locationLabel: "Lokasi",
    socialsLabel: "Jejaring Sosial",
    backToTopText: "Kembali ke Atas",
  },
  navTexts: {
    home: "Beranda",
    about: "Tentang",
    gallery: "Galeri",
    timeline: "Pengalaman",
    skills: "Keahlian",
    certs: "Sertifikasi",
    contact: "Kontak",
    ctaButton: "Buat Template",
  },
};

import React, { useState } from "react";
import type { PortfolioData, SkillGroup, LanguageItem, GalleryItem, EducationItem, ExperienceItem, CertificateItem, SocialItem } from "../types/portfolio";
import { savePreviewData, clearPreviewData, downloadPortfolioJson } from "../data/loadPortfolio";
import confetti from "canvas-confetti";
import {
  User,
  Image as ImageIcon,
  GraduationCap,
  Sparkles,
  Award,
  Globe,
  Download,
  Upload,
  RotateCcw,
  CheckCircle,
  AlertTriangle,
  Plus,
  Trash2,
  ArrowLeft,
  Menu,
  MessageSquare,
  FolderCheck,
} from "lucide-react";

interface GeneratorPageProps {
  initialData: PortfolioData;
  onApplyAndReturn: (updatedData: PortfolioData) => void;
  onCancel: () => void;
}

function dataUrlToBlob(dataUrl: string): { blob: Blob; ext: string } | null {
  if (!dataUrl || !dataUrl.startsWith("data:image/")) return null;
  const parts = dataUrl.split(",");
  if (parts.length !== 2) return null;
  const mimeMatch = parts[0].match(/:(.*?);/);
  const mime = mimeMatch ? mimeMatch[1] : "image/jpeg";
  const ext = mime.includes("png") ? "png" : mime.includes("webp") ? "webp" : "jpg";

  try {
    const byteString = atob(parts[1]);
    const arrayBuffer = new ArrayBuffer(byteString.length);
    const uint8Array = new Uint8Array(arrayBuffer);
    for (let i = 0; i < byteString.length; i++) {
      uint8Array[i] = byteString.charCodeAt(i);
    }
    return { blob: new Blob([uint8Array], { type: mime }), ext };
  } catch {
    return null;
  }
}

export const GeneratorPage: React.FC<GeneratorPageProps> = ({
  initialData,
  onApplyAndReturn,
  onCancel,
}) => {
  const [data, setData] = useState<PortfolioData>(JSON.parse(JSON.stringify(initialData)));
  const [activeTab, setActiveTab] = useState<
    "personal" | "about" | "gallery" | "timeline" | "skills" | "certs" | "socials" | "navigation"
  >("personal");
  const [notification, setNotification] = useState<string | null>(null);

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3500);
  };

  const handleApply = () => {
    savePreviewData(data);
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#ED5724", "#f0ece4", "#ffffff"],
    });
    showNotification("Data berhasil diterapkan ke portofolio!");
    setTimeout(() => {
      onApplyAndReturn(data);
    }, 600);
  };

  const handleDownload = () => {
    clearPreviewData();
    downloadPortfolioJson(data);
    confetti({
      particleCount: 50,
      spread: 60,
      colors: ["#ED5724", "#ffffff"],
    });
    showNotification("File portfolio-data.json berhasil diunduh!");
  };

  const handleSaveToProject = async () => {
    // Cek dukungan File System Access API
    if (typeof window === "undefined" || !("showDirectoryPicker" in window)) {
      const proceed = confirm(
        "Browser Anda belum mendukung akses folder otomatis (File System Access API).\n\n" +
        "Apakah Anda ingin mengunduh file 'portfolio-data.json' sekarang? (Setelah diunduh, pindahkan ke folder public/)"
      );
      if (proceed) {
        clearPreviewData();
        downloadPortfolioJson(data);
        showNotification("File portfolio-data.json berhasil diunduh!");
      }
      return;
    }

    try {
      showNotification("Buka folder proyek Anda pada dialog...");

      // Minta user memilih folder utama proyek (template-portofolio6)
      const dirHandle = await (window as any).showDirectoryPicker({
        mode: "readwrite",
      });

      let publicDirHandle = dirHandle;
      if (dirHandle.name === "public") {
        publicDirHandle = dirHandle;
      } else {
        try {
          publicDirHandle = await dirHandle.getDirectoryHandle("public", { create: true });
        } catch {
          publicDirHandle = dirHandle;
        }
      }

      // Clone data untuk disimpan
      const dataToSave: PortfolioData = JSON.parse(JSON.stringify(data));

      // Jika ada foto profil Base64 baru, simpan ke file fisik public/assets/profile/
      try {
        if (dataToSave.personal.profileImage && dataToSave.personal.profileImage.startsWith("data:image/")) {
          const blobInfo = dataUrlToBlob(dataToSave.personal.profileImage);
          if (blobInfo) {
            const assetsDir = await publicDirHandle.getDirectoryHandle("assets", { create: true });
            const profileDir = await assetsDir.getDirectoryHandle("profile", { create: true });
            const pFile = await profileDir.getFileHandle(`profile.${blobInfo.ext}`, { create: true });
            const wr = await pFile.createWritable();
            await wr.write(blobInfo.blob);
            await wr.close();
            dataToSave.personal.profileImage = `/assets/profile/profile.${blobInfo.ext}`;
          }
        }
      } catch (assetErr) {
        console.warn("Penyimpanan file foto profil dilewati (inline base64 tetap aman):", assetErr);
      }

      // Tulis file portfolio-data.json langsung ke public/
      const fileHandle = await publicDirHandle.getFileHandle("portfolio-data.json", { create: true });
      const writable = await fileHandle.createWritable();
      await writable.write(JSON.stringify(dataToSave, null, 2));
      await writable.close();

      // Sinkronkan state data lokal & bersihkan cache preview
      setData(dataToSave);
      clearPreviewData();

      confetti({
        particleCount: 90,
        spread: 80,
        origin: { y: 0.6 },
        colors: ["#ED5724", "#ffffff", "#48bb78"],
      });

      showNotification("Berhasil disimpan ke public/portfolio-data.json!");

      setTimeout(() => {
        const viewNow = confirm(
          "✅ BERHASIL DISIMPAN KE PROYEK!\n\n" +
          "File 'public/portfolio-data.json' telah berhasil diperbarui langsung di folder proyek Anda.\n\n" +
          "Apakah Anda ingin langsung membuka website portofolio sekarang?"
        );
        if (viewNow) {
          onApplyAndReturn(dataToSave);
        }
      }, 350);
    } catch (err: any) {
      if (err.name === "AbortError") {
        return; // Dibatalkan oleh user
      }
      console.error("Gagal menyimpan ke proyek:", err);
      alert("Gagal menyimpan ke proyek: " + (err.message || err));
    }
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string);
        if (parsed && parsed.personal && parsed.personal.name) {
          setData(parsed);
          showNotification("Data JSON berhasil diimpor!");
        } else {
          alert("Format file JSON tidak sesuai dengan skema portofolio.");
        }
      } catch (err) {
        alert("Gagal membaca file JSON: " + err);
      }
    };
    reader.readAsText(file);
  };

  const handleReset = () => {
    if (confirm("Kembalikan seluruh data ke pengaturan default bawaan?")) {
      clearPreviewData();
      setData(JSON.parse(JSON.stringify(initialData)));
      showNotification("Data berhasil dikembalikan ke default!");
    }
  };

  const handleImageUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    onLoadUrl: (dataUrl: string) => void
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2.5 * 1024 * 1024) {
      alert("Ukuran gambar melebihi batas 2.5 MB. Harap gunakan gambar yang lebih kecil.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      if (result) onLoadUrl(result);
    };
    reader.readAsDataURL(file);
  };

  // Safe defaults for stats if not present
  const statsList = data.stats && data.stats.length >= 4 ? data.stats : [
    { value: 3, suffix: "+", label: "Total Sertifikat" },
    { value: 27, suffix: " Thn", label: "Umur Saat Ini" },
    { value: 16, suffix: "+", label: "Keahlian Dikuasai" },
    { value: 12, suffix: "K+", label: "Followers Instagram" },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--bg)",
        minHeight: "100vh",
        color: "var(--text)",
        fontFamily: "var(--sans)",
        paddingTop: "40px",
        paddingBottom: "80px",
      }}
    >
      <div className="ag-container">
        {/* Top Navigation Bar of Generator */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid var(--border)",
            paddingBottom: "24px",
            marginBottom: "32px",
            flexWrap: "wrap",
            gap: "16px",
          }}
        >
          <button
            onClick={onCancel}
            className="ag-btn ag-btn--ghost"
            style={{ padding: "10px 18px", fontSize: "0.75rem" }}
          >
            <ArrowLeft size={16} /> Kembali ke Portofolio
          </button>

          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", alignItems: "center" }}>
            <label
              className="ag-btn ag-btn--ghost"
              style={{ padding: "10px 18px", fontSize: "0.75rem", cursor: "pointer" }}
              title="Unggah file JSON cadangan untuk mengisi otomatis"
            >
              <Upload size={15} /> Impor JSON
              <input
                type="file"
                accept=".json,application/json"
                onChange={handleImportJson}
                style={{ display: "none" }}
              />
            </label>

            <button
              onClick={handleDownload}
              className="ag-btn ag-btn--ghost"
              style={{ padding: "10px 18px", fontSize: "0.75rem" }}
              title="Unduh seluruh data sebagai file portfolio-data.json"
            >
              <Download size={15} /> Unduh File JSON
            </button>

            <button
              onClick={handleReset}
              className="ag-btn ag-btn--ghost"
              style={{ padding: "10px 14px", fontSize: "0.75rem" }}
              title="Reset data ke bawaan"
            >
              <RotateCcw size={15} /> Reset
            </button>

            <button
              onClick={handleSaveToProject}
              className="ag-btn ag-btn--primary"
              style={{
                padding: "10px 22px",
                fontSize: "0.75rem",
                background: "linear-gradient(135deg, var(--fg), #d04314)",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                boxShadow: "0 4px 15px rgba(237, 87, 36, 0.35)",
                border: "none",
              }}
              title="Simpan langsung ke file public/portfolio-data.json di folder proyek Anda"
            >
              <FolderCheck size={16} /> Simpan ke Proyek
            </button>

            <button
              onClick={handleApply}
              className="ag-btn ag-btn--ghost"
              style={{ padding: "10px 18px", fontSize: "0.75rem" }}
              title="Pratinjau langsung di website tanpa menyimpan permanen"
            >
              <CheckCircle size={16} /> Preview Portofolio
            </button>
          </div>
        </div>

        {/* Header Title */}
        <div style={{ marginBottom: "28px" }}>
          <div
            style={{
              fontFamily: "var(--mono)",
              fontSize: "0.72rem",
              color: "var(--fg)",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              marginBottom: "8px",
            }}
          >
            ✦ FORMULIR EDIT PORTOFOLIO VISUAL ✦
          </div>
          <h1
            style={{
              fontFamily: "var(--sans)",
              fontSize: "clamp(1.8rem, 4vw, 2.6rem)",
              fontWeight: 800,
              textTransform: "uppercase",
              margin: 0,
            }}
          >
            PENGATURAN DATA PORTOFOLIO
          </h1>
          <p style={{ color: "var(--text-dim)", fontSize: "0.92rem", marginTop: "8px", maxWidth: "800px" }}>
            Sesuaikan isi biodata, statistik, galeri foto, rekam jejak, keahlian, dan bahasa sesuai struktur landing page portofolio Anda.
          </p>
        </div>

        {/* Security / Privacy Banner */}
        <div
          style={{
            backgroundColor: "rgba(237, 87, 36, 0.05)",
            border: "1px solid rgba(237, 87, 36, 0.25)",
            padding: "16px 20px",
            marginBottom: "32px",
            display: "flex",
            alignItems: "flex-start",
            gap: "14px",
          }}
        >
          <AlertTriangle color="var(--fg)" size={22} style={{ flexShrink: 0, marginTop: "2px" }} />
          <div style={{ fontSize: "0.85rem", lineHeight: 1.5, color: "var(--text)" }}>
            <strong style={{ color: "var(--fg)" }}>Pemberitahuan Keamanan:</strong> Dilarang memasukkan informasi
            pribadi rahasia seperti NIK KTP, rekening bank, nomor PIN, atau password. Seluruh data disimpan secara aman pada browser Anda.
          </div>
        </div>

        {/* Notification Toast */}
        {notification && (
          <div
            style={{
              position: "fixed",
              bottom: "30px",
              right: "30px",
              zIndex: 100020,
              backgroundColor: "var(--fg)",
              color: "#ffffff",
              fontFamily: "var(--mono)",
              fontSize: "0.82rem",
              fontWeight: 700,
              padding: "14px 24px",
              boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <CheckCircle size={18} /> {notification}
          </div>
        )}

        {/* Main Form Workspace: Tabs on Left / Inputs on Right */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "clamp(220px, 25vw, 300px) 1fr",
            gap: "36px",
            alignItems: "start",
          }}
          className="flex flex-col lg:grid"
        >
          {/* Section Navigation Tabs */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "4px",
              border: "1px solid var(--border)",
              backgroundColor: "rgba(255, 255, 255, 0.02)",
              padding: "12px",
            }}
          >
            <TabButton
              active={activeTab === "personal"}
              onClick={() => setActiveTab("personal")}
              icon={<User size={16} />}
              label="1. Data Diri & Hero"
            />
            <TabButton
              active={activeTab === "about"}
              onClick={() => setActiveTab("about")}
              icon={<Sparkles size={16} />}
              label="2. Tentang Saya"
            />
            <TabButton
              active={activeTab === "gallery"}
              onClick={() => setActiveTab("gallery")}
              icon={<ImageIcon size={16} />}
              label="3. Galeri Foto"
            />
            <TabButton
              active={activeTab === "timeline"}
              onClick={() => setActiveTab("timeline")}
              icon={<GraduationCap size={16} />}
              label="4. Pengalaman & Pendidikan"
            />
            <TabButton
              active={activeTab === "skills"}
              onClick={() => setActiveTab("skills")}
              icon={<Globe size={16} />}
              label="5. Keahlian & Bahasa"
            />
            <TabButton
              active={activeTab === "certs"}
              onClick={() => setActiveTab("certs")}
              icon={<Award size={16} />}
              label="6. Sertifikasi"
            />
            <TabButton
              active={activeTab === "socials"}
              onClick={() => setActiveTab("socials")}
              icon={<MessageSquare size={16} />}
              label="7. Kontak & Footer"
            />
            <TabButton
              active={activeTab === "navigation"}
              onClick={() => setActiveTab("navigation")}
              icon={<Menu size={16} />}
              label="8. Navigasi & Menu"
            />
          </div>

          {/* Form Content Area */}
          <div
            style={{
              border: "1px solid var(--border)",
              backgroundColor: "rgba(255, 255, 255, 0.015)",
              padding: "clamp(24px, 4vw, 40px)",
            }}
          >
            {/* TAB 1: PERSONAL & HERO */}
            {activeTab === "personal" && (
              <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                <h3 style={{ fontFamily: "var(--sans)", fontSize: "1.3rem", fontWeight: 800, color: "var(--text)" }}>
                  DATA DIRI & HERO SECTION
                </h3>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                  <div>
                    <label className="ag-label">Nama Lengkap *</label>
                    <input
                      className="ag-input"
                      value={data.personal.name}
                      onChange={(e) =>
                        setData({ ...data, personal: { ...data.personal, name: e.target.value } })
                      }
                      placeholder="Arya Pratama"
                    />
                  </div>
                  <div>
                    <label className="ag-label">Profesi / Role *</label>
                    <input
                      className="ag-input"
                      value={data.personal.role}
                      onChange={(e) =>
                        setData({ ...data, personal: { ...data.personal, role: e.target.value } })
                      }
                      placeholder="Full-Stack Creative Engineer"
                    />
                  </div>
                </div>

                <div>
                  <label className="ag-label">Badge Teks Hero *</label>
                  <input
                    className="ag-input"
                    value={data.personal.badge}
                    onChange={(e) =>
                      setData({ ...data, personal: { ...data.personal, badge: e.target.value } })
                    }
                    placeholder="KREATIF DIGITAL · JAKARTA, INDONESIA"
                  />
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                  <div>
                    <label className="ag-label">Headline Baris 1</label>
                    <input
                      className="ag-input"
                      value={data.personal.heroHeadline1}
                      onChange={(e) =>
                        setData({ ...data, personal: { ...data.personal, heroHeadline1: e.target.value } })
                      }
                      placeholder="HAI, SAYA"
                    />
                  </div>
                  <div>
                    <label className="ag-label">Headline Nama (Aksen Warna Oranye)</label>
                    <input
                      className="ag-input"
                      value={data.personal.heroHeadlineAccent}
                      onChange={(e) =>
                        setData({ ...data, personal: { ...data.personal, heroHeadlineAccent: e.target.value } })
                      }
                      placeholder="ARYA PRATAMA"
                    />
                  </div>
                </div>

                {/* QUOTES / KATA-KATA DI BAWAH NAMA */}
                <div style={{ backgroundColor: "rgba(237, 87, 36, 0.05)", border: "1px solid rgba(237, 87, 36, 0.25)", padding: "16px" }}>
                  <label className="ag-label" style={{ color: "var(--fg)", fontWeight: 700 }}>
                    ✦ Quotes / Kata-kata Mutiara (Tepat di Bawah Nama Hero)
                  </label>
                  <textarea
                    className="ag-input"
                    rows={2}
                    value={data.personal.quote || ""}
                    onChange={(e) =>
                      setData({ ...data, personal: { ...data.personal, quote: e.target.value } })
                    }
                    placeholder="Contoh: “Kreativitas bukan hanya tentang apa yang dilihat, melainkan emosi yang dirasakan dan dampak nyata yang dihadirkan.”"
                  />
                  <span style={{ fontFamily: "var(--mono)", fontSize: "0.68rem", color: "var(--text-dim)", marginTop: "6px", display: "block" }}>
                    Kutipan filosofi / kata-kata personal yang akan ditampilkan dengan gaya cyber-editorial tepat di bawah nama Anda.
                  </span>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                  <div>
                    <label className="ag-label">Nomor WhatsApp *</label>
                    <input
                      className="ag-input"
                      value={data.personal.whatsapp}
                      onChange={(e) =>
                        setData({ ...data, personal: { ...data.personal, whatsapp: e.target.value } })
                      }
                      placeholder="+6281234567890"
                    />
                  </div>
                  <div>
                    <label className="ag-label">Email Kontak *</label>
                    <input
                      className="ag-input"
                      value={data.personal.email}
                      onChange={(e) =>
                        setData({ ...data, personal: { ...data.personal, email: e.target.value } })
                      }
                      placeholder="arya.pratama@example.com"
                    />
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                  <div>
                    <label className="ag-label">Tanggal Lahir (YYYY-MM-DD)</label>
                    <input
                      type="date"
                      className="ag-input"
                      value={data.personal.birthDate}
                      onChange={(e) =>
                        setData({ ...data, personal: { ...data.personal, birthDate: e.target.value } })
                      }
                    />
                  </div>
                  <div>
                    <label className="ag-label">Kota & Lokasi</label>
                    <input
                      className="ag-input"
                      value={data.personal.location}
                      onChange={(e) =>
                        setData({ ...data, personal: { ...data.personal, location: e.target.value } })
                      }
                      placeholder="Jakarta, Indonesia"
                    />
                  </div>
                </div>

                <div>
                  <label className="ag-label">Foto Profil (URL Gambar atau Unggah File)</label>
                  <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                    <input
                      className="ag-input"
                      value={data.personal.profileImage}
                      onChange={(e) =>
                        setData({ ...data, personal: { ...data.personal, profileImage: e.target.value } })
                      }
                      placeholder="https://... atau /assets/profile/profile.jpg"
                    />
                    <label
                      className="ag-btn ag-btn--ghost"
                      style={{ flexShrink: 0, padding: "10px 16px", cursor: "pointer" }}
                    >
                      Pilih Foto
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                          handleImageUpload(e, (url) =>
                            setData({ ...data, personal: { ...data.personal, profileImage: url } })
                          )
                        }
                        style={{ display: "none" }}
                      />
                    </label>
                  </div>
                  {data.personal.profileImage && (
                    <img
                      src={data.personal.profileImage}
                      alt="Preview Profil"
                      style={{ width: 80, height: 80, objectFit: "cover", marginTop: "10px", border: "1px solid var(--border)" }}
                    />
                  )}
                </div>

                <div>
                  <label className="ag-label">Ringkasan Bio (Teks Subtitle Hero - Opsional)</label>
                  <textarea
                    className="ag-input"
                    rows={2}
                    value={data.personal.shortBio || ""}
                    onChange={(e) =>
                      setData({ ...data, personal: { ...data.personal, shortBio: e.target.value } })
                    }
                    placeholder="Kosongkan jika hanya ingin menampilkan quote di bawah nama hero"
                  />
                  <span style={{ fontFamily: "var(--mono)", fontSize: "0.68rem", color: "var(--text-dim)", marginTop: "4px", display: "block" }}>
                    Biarkan kosong jika tidak ingin menampilkan teks subtitle tambahan di bawah quotes.
                  </span>
                </div>

                {/* KUSTOMISASI TEKS TOMBOL & SCROLL HERO */}
                <div style={{ border: "1px solid var(--border)", padding: "16px", backgroundColor: "rgba(255, 255, 255, 0.015)" }}>
                  <h4 style={{ fontFamily: "var(--mono)", fontSize: "0.8rem", color: "var(--fg)", marginBottom: "12px", textTransform: "uppercase" }}>
                    Kustomisasi Teks Tombol Hero & Scroll:
                  </h4>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "12px" }}>
                    <div>
                      <label className="ag-label" style={{ fontSize: "0.7rem" }}>Teks Tombol CTA 1</label>
                      <input
                        className="ag-input"
                        value={data.personal.ctaGalleryText || ""}
                        onChange={(e) =>
                          setData({ ...data, personal: { ...data.personal, ctaGalleryText: e.target.value } })
                        }
                        placeholder="Lihat Galeri"
                      />
                    </div>
                    <div>
                      <label className="ag-label" style={{ fontSize: "0.7rem" }}>Teks Tombol CTA 2</label>
                      <input
                        className="ag-input"
                        value={data.personal.ctaContactText || ""}
                        onChange={(e) =>
                          setData({ ...data, personal: { ...data.personal, ctaContactText: e.target.value } })
                        }
                        placeholder="Hubungi Saya →"
                      />
                    </div>
                    <div>
                      <label className="ag-label" style={{ fontSize: "0.7rem" }}>Teks Indikator Gulir</label>
                      <input
                        className="ag-input"
                        value={data.personal.scrollText || ""}
                        onChange={(e) =>
                          setData({ ...data, personal: { ...data.personal, scrollText: e.target.value } })
                        }
                        placeholder="GULIR"
                      />
                    </div>
                  </div>
                </div>

                {/* 4 Metrik Statistik */}
                <div style={{ borderTop: "1px solid var(--border)", paddingTop: "20px", marginTop: "10px" }}>
                  <h4 style={{ fontFamily: "var(--mono)", fontSize: "0.85rem", color: "var(--fg)", marginBottom: "16px" }}>
                    4 METRIK STATISTIK UTAMA:
                  </h4>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                    {statsList.map((stat, sIdx) => (
                      <div key={sIdx} style={{ border: "1px solid var(--border)", padding: "14px", backgroundColor: "rgba(255, 255, 255, 0.02)" }}>
                        <div style={{ marginBottom: "8px" }}>
                          <label className="ag-label" style={{ fontSize: "0.7rem", marginBottom: "4px" }}>Label Metrik {sIdx + 1}</label>
                          <input
                            type="text"
                            className="ag-input"
                            value={stat.label}
                            onChange={(e) => {
                              const newStats = [...statsList];
                              newStats[sIdx] = { ...newStats[sIdx], label: e.target.value };
                              setData({ ...data, stats: newStats });
                            }}
                            placeholder="Label statistik"
                          />
                        </div>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 80px", gap: "8px" }}>
                          <input
                            type="number"
                            className="ag-input"
                            value={stat.value}
                            onChange={(e) => {
                              const newStats = [...statsList];
                              newStats[sIdx] = { ...newStats[sIdx], value: parseInt(e.target.value, 10) || 0 };
                              setData({ ...data, stats: newStats });
                            }}
                          />
                          <input
                            type="text"
                            className="ag-input"
                            placeholder="Suffix"
                            value={stat.suffix || ""}
                            onChange={(e) => {
                              const newStats = [...statsList];
                              newStats[sIdx] = { ...newStats[sIdx], suffix: e.target.value };
                              setData({ ...data, stats: newStats });
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: ABOUT */}
            {activeTab === "about" && (
              <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                <h3 style={{ fontFamily: "var(--sans)", fontSize: "1.3rem", fontWeight: 800 }}>
                  TENTANG SAYA & PENDEKATAN KERJA
                </h3>

                {/* KUSTOMISASI JUDUL & SUBJUDUL BAGIAN ABOUT */}
                <div style={{ border: "1px solid var(--border)", padding: "16px", backgroundColor: "rgba(255, 255, 255, 0.015)" }}>
                  <h4 style={{ fontFamily: "var(--mono)", fontSize: "0.8rem", color: "var(--fg)", marginBottom: "12px", textTransform: "uppercase" }}>
                    Kustomisasi Judul & Label Bagian Tentang:
                  </h4>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "12px", marginBottom: "12px" }}>
                    <div>
                      <label className="ag-label" style={{ fontSize: "0.7rem" }}>Badge Header</label>
                      <input
                        className="ag-input"
                        value={data.about.badge || ""}
                        onChange={(e) => setData({ ...data, about: { ...data.about, badge: e.target.value } })}
                        placeholder="SIAPA SAYA"
                      />
                    </div>
                    <div>
                      <label className="ag-label" style={{ fontSize: "0.7rem" }}>Judul Baris 1</label>
                      <input
                        className="ag-input"
                        value={data.about.title1 || ""}
                        onChange={(e) => setData({ ...data, about: { ...data.about, title1: e.target.value } })}
                        placeholder="TENTANG"
                      />
                    </div>
                    <div>
                      <label className="ag-label" style={{ fontSize: "0.7rem" }}>Judul Baris 2</label>
                      <input
                        className="ag-input"
                        value={data.about.title2 || ""}
                        onChange={(e) => setData({ ...data, about: { ...data.about, title2: e.target.value } })}
                        placeholder="SAYA"
                      />
                    </div>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "12px" }}>
                    <div>
                      <label className="ag-label" style={{ fontSize: "0.7rem" }}>Subjudul Visi</label>
                      <input
                        className="ag-input"
                        value={data.about.visionSubtitle || ""}
                        onChange={(e) => setData({ ...data, about: { ...data.about, visionSubtitle: e.target.value } })}
                        placeholder="Visi & Pendekatan Kerja"
                      />
                    </div>
                    <div>
                      <label className="ag-label" style={{ fontSize: "0.7rem" }}>Judul Utama Visi</label>
                      <input
                        className="ag-input"
                        value={data.about.visionTitle || ""}
                        onChange={(e) => setData({ ...data, about: { ...data.about, visionTitle: e.target.value } })}
                        placeholder="Menggabungkan Estetika Seni & Ketepatan Kode"
                      />
                    </div>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "12px" }}>
                    <div>
                      <label className="ag-label" style={{ fontSize: "0.7rem" }}>Label Tanggal Lahir</label>
                      <input
                        className="ag-input"
                        value={data.about.birthDateLabel || ""}
                        onChange={(e) => setData({ ...data, about: { ...data.about, birthDateLabel: e.target.value } })}
                        placeholder="TANGGAL LAHIR"
                      />
                    </div>
                    <div>
                      <label className="ag-label" style={{ fontSize: "0.7rem" }}>Label WhatsApp</label>
                      <input
                        className="ag-input"
                        value={data.about.whatsappLabel || ""}
                        onChange={(e) => setData({ ...data, about: { ...data.about, whatsappLabel: e.target.value } })}
                        placeholder="HUBUNGI VIA WA"
                      />
                    </div>
                    <div>
                      <label className="ag-label" style={{ fontSize: "0.7rem" }}>Judul Galeri Aktivitas</label>
                      <input
                        className="ag-input"
                        value={data.about.galleryTitle || ""}
                        onChange={(e) => setData({ ...data, about: { ...data.about, galleryTitle: e.target.value } })}
                        placeholder="GALERI AKTIVITAS & DOKUMENTASI"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="ag-label">Tagline Filosofi Singkat *</label>
                  <input
                    className="ag-input"
                    value={data.about.tagline}
                    onChange={(e) => setData({ ...data, about: { ...data.about, tagline: e.target.value } })}
                    placeholder="SIAPA SAYA & FILOSOFI"
                  />
                </div>

                <div>
                  <label className="ag-label">Deskripsi Lengkap Tentang Saya *</label>
                  <textarea
                    className="ag-input"
                    rows={6}
                    value={data.about.description}
                    onChange={(e) => setData({ ...data, about: { ...data.about, description: e.target.value } })}
                  />
                </div>
              </div>
            )}

            {/* TAB 3: GALLERY */}
            {activeTab === "gallery" && (
              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <h3 style={{ fontFamily: "var(--sans)", fontSize: "1.3rem", fontWeight: 800 }}>
                    GALERI AKTIVITAS & DOKUMENTASI ({data.gallery.length})
                  </h3>
                  <button
                    onClick={() => {
                      const newItem: GalleryItem = {
                        id: "gal-" + Date.now(),
                        src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80",
                        alt: "Dokumentasi Baru",
                        caption: "Keterangan dokumentasi kegiatan",
                      };
                      setData({ ...data, gallery: [...data.gallery, newItem] });
                    }}
                    className="ag-btn ag-btn--primary"
                    style={{ padding: "8px 16px", fontSize: "0.72rem" }}
                  >
                    <Plus size={14} /> Tambah Foto
                  </button>
                </div>

                {data.gallery.map((item, gIdx) => (
                  <div
                    key={item.id}
                    style={{
                      border: "1px solid var(--border)",
                      padding: "18px",
                      display: "flex",
                      flexDirection: "column",
                      gap: "14px",
                      backgroundColor: "rgba(255, 255, 255, 0.02)",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontFamily: "var(--mono)", fontSize: "0.75rem", color: "var(--fg)" }}>
                        FOTO #{gIdx + 1}
                      </span>
                      <button
                        onClick={() => {
                          const updated = data.gallery.filter((_, i) => i !== gIdx);
                          setData({ ...data, gallery: updated });
                        }}
                        className="ag-btn ag-btn--ghost"
                        style={{ padding: "6px 10px", color: "#ff4d4f" }}
                        title="Hapus foto ini"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>

                    <div>
                      <label className="ag-label">URL Foto atau Unggah</label>
                      <div style={{ display: "flex", gap: "10px" }}>
                        <input
                          className="ag-input"
                          value={item.src}
                          onChange={(e) => {
                            const updated = [...data.gallery];
                            updated[gIdx].src = e.target.value;
                            setData({ ...data, gallery: updated });
                          }}
                        />
                        <label className="ag-btn ag-btn--ghost" style={{ flexShrink: 0, padding: "8px 14px", cursor: "pointer" }}>
                          Pilih File
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) =>
                              handleImageUpload(e, (url) => {
                                const updated = [...data.gallery];
                                updated[gIdx].src = url;
                                setData({ ...data, gallery: updated });
                              })
                            }
                            style={{ display: "none" }}
                          />
                        </label>
                      </div>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                      <div>
                        <label className="ag-label">Teks Alt (Aksesibilitas)</label>
                        <input
                          className="ag-input"
                          value={item.alt}
                          onChange={(e) => {
                            const updated = [...data.gallery];
                            updated[gIdx].alt = e.target.value;
                            setData({ ...data, gallery: updated });
                          }}
                        />
                      </div>
                      <div>
                        <label className="ag-label">Keterangan Foto (Caption)</label>
                        <input
                          className="ag-input"
                          value={item.caption || ""}
                          onChange={(e) => {
                            const updated = [...data.gallery];
                            updated[gIdx].caption = e.target.value;
                            setData({ ...data, gallery: updated });
                          }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* TAB 4: TIMELINE (EXPERIENCE & EDUCATION) */}
            {activeTab === "timeline" && (
              <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
                {/* KUSTOMISASI JUDUL & TAB TIMELINE */}
                <div style={{ border: "1px solid var(--border)", padding: "16px", backgroundColor: "rgba(255, 255, 255, 0.015)" }}>
                  <h4 style={{ fontFamily: "var(--mono)", fontSize: "0.8rem", color: "var(--fg)", marginBottom: "12px", textTransform: "uppercase" }}>
                    Kustomisasi Judul & Tab Rekam Jejak (Timeline):
                  </h4>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "12px", marginBottom: "12px" }}>
                    <div>
                      <label className="ag-label" style={{ fontSize: "0.7rem" }}>Badge Header</label>
                      <input
                        className="ag-input"
                        value={data.timelineTexts?.badge || ""}
                        onChange={(e) =>
                          setData({
                            ...data,
                            timelineTexts: { ...data.timelineTexts, badge: e.target.value },
                          })
                        }
                        placeholder="REKAM JEJAK & KREDIBILITAS"
                      />
                    </div>
                    <div>
                      <label className="ag-label" style={{ fontSize: "0.7rem" }}>Judul Baris 1</label>
                      <input
                        className="ag-input"
                        value={data.timelineTexts?.title1 || ""}
                        onChange={(e) =>
                          setData({
                            ...data,
                            timelineTexts: { ...data.timelineTexts, title1: e.target.value },
                          })
                        }
                        placeholder="PENGALAMAN"
                      />
                    </div>
                    <div>
                      <label className="ag-label" style={{ fontSize: "0.7rem" }}>Judul Baris 2</label>
                      <input
                        className="ag-input"
                        value={data.timelineTexts?.title2 || ""}
                        onChange={(e) =>
                          setData({
                            ...data,
                            timelineTexts: { ...data.timelineTexts, title2: e.target.value },
                          })
                        }
                        placeholder="& PENDIDIKAN"
                      />
                    </div>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                    <div>
                      <label className="ag-label" style={{ fontSize: "0.7rem" }}>Label Tombol Tab Pengalaman</label>
                      <input
                        className="ag-input"
                        value={data.timelineTexts?.expTabLabel || ""}
                        onChange={(e) =>
                          setData({
                            ...data,
                            timelineTexts: { ...data.timelineTexts, expTabLabel: e.target.value },
                          })
                        }
                        placeholder="Pengalaman Kerja"
                      />
                    </div>
                    <div>
                      <label className="ag-label" style={{ fontSize: "0.7rem" }}>Label Tombol Tab Pendidikan</label>
                      <input
                        className="ag-input"
                        value={data.timelineTexts?.eduTabLabel || ""}
                        onChange={(e) =>
                          setData({
                            ...data,
                            timelineTexts: { ...data.timelineTexts, eduTabLabel: e.target.value },
                          })
                        }
                        placeholder="Riwayat Pendidikan"
                      />
                    </div>
                  </div>
                </div>

                {/* Experiences */}
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                    <h3 style={{ fontFamily: "var(--sans)", fontSize: "1.2rem", fontWeight: 800 }}>
                      PENGALAMAN KERJA ({data.experience.length})
                    </h3>
                    <button
                      onClick={() => {
                        const newExp: ExperienceItem = {
                          id: "exp-" + Date.now(),
                          company: "Nama Perusahaan Baru",
                          role: "Posisi / Jabatan",
                          period: "2024 — Sekarang",
                          description: ["Pencapaian atau tanggung jawab utama."],
                        };
                        setData({ ...data, experience: [...data.experience, newExp] });
                      }}
                      className="ag-btn ag-btn--primary"
                      style={{ padding: "8px 16px", fontSize: "0.72rem" }}
                    >
                      <Plus size={14} /> Tambah Pengalaman
                    </button>
                  </div>

                  {data.experience.map((exp, eIdx) => (
                    <div
                      key={exp.id}
                      style={{
                        border: "1px solid var(--border)",
                        padding: "18px",
                        marginBottom: "16px",
                        backgroundColor: "rgba(255, 255, 255, 0.02)",
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                        <span style={{ fontFamily: "var(--mono)", fontSize: "0.75rem", color: "var(--fg)" }}>
                          PENGALAMAN #{eIdx + 1}
                        </span>
                        <button
                          onClick={() => {
                            const updated = data.experience.filter((_, i) => i !== eIdx);
                            setData({ ...data, experience: updated });
                          }}
                          className="ag-btn ag-btn--ghost"
                          style={{ padding: "6px 10px", color: "#ff4d4f" }}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>

                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "10px", marginBottom: "12px" }}>
                        <div>
                          <label className="ag-label">Perusahaan</label>
                          <input
                            className="ag-input"
                            value={exp.company}
                            onChange={(e) => {
                              const updated = [...data.experience];
                              updated[eIdx].company = e.target.value;
                              setData({ ...data, experience: updated });
                            }}
                          />
                        </div>
                        <div>
                          <label className="ag-label">Jabatan / Role</label>
                          <input
                            className="ag-input"
                            value={exp.role}
                            onChange={(e) => {
                              const updated = [...data.experience];
                              updated[eIdx].role = e.target.value;
                              setData({ ...data, experience: updated });
                            }}
                          />
                        </div>
                        <div>
                          <label className="ag-label">Periode Waktu</label>
                          <input
                            className="ag-input"
                            value={exp.period}
                            onChange={(e) => {
                              const updated = [...data.experience];
                              updated[eIdx].period = e.target.value;
                              setData({ ...data, experience: updated });
                            }}
                          />
                        </div>
                      </div>

                      <div>
                        <label className="ag-label">Deskripsi Tanggung Jawab (1 baris per poin)</label>
                        <textarea
                          className="ag-input"
                          rows={3}
                          value={exp.description.join("\n")}
                          onChange={(e) => {
                            const updated = [...data.experience];
                            updated[eIdx].description = e.target.value.split("\n").filter(Boolean);
                            setData({ ...data, experience: updated });
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Education */}
                <div style={{ borderTop: "1px solid var(--border)", paddingTop: "24px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                    <h3 style={{ fontFamily: "var(--sans)", fontSize: "1.2rem", fontWeight: 800 }}>
                      RIWAYAT PENDIDIKAN ({data.education.length})
                    </h3>
                    <button
                      onClick={() => {
                        const newEdu: EducationItem = {
                          id: "edu-" + Date.now(),
                          institution: "Nama Universitas / Institusi",
                          degree: "Gelar / Program Studi",
                          period: "2018 — 2022",
                          description: "Fokus keilmuan dan pencapaian akademik.",
                        };
                        setData({ ...data, education: [...data.education, newEdu] });
                      }}
                      className="ag-btn ag-btn--primary"
                      style={{ padding: "8px 16px", fontSize: "0.72rem" }}
                    >
                      <Plus size={14} /> Tambah Pendidikan
                    </button>
                  </div>

                  {data.education.map((edu, edIdx) => (
                    <div
                      key={edu.id}
                      style={{
                        border: "1px solid var(--border)",
                        padding: "18px",
                        marginBottom: "16px",
                        backgroundColor: "rgba(255, 255, 255, 0.02)",
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                        <span style={{ fontFamily: "var(--mono)", fontSize: "0.75rem", color: "var(--fg)" }}>
                          PENDIDIKAN #{edIdx + 1}
                        </span>
                        <button
                          onClick={() => {
                            const updated = data.education.filter((_, i) => i !== edIdx);
                            setData({ ...data, education: updated });
                          }}
                          className="ag-btn ag-btn--ghost"
                          style={{ padding: "6px 10px", color: "#ff4d4f" }}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>

                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "10px", marginBottom: "12px" }}>
                        <div>
                          <label className="ag-label">Institusi / Kampus</label>
                          <input
                            className="ag-input"
                            value={edu.institution}
                            onChange={(e) => {
                              const updated = [...data.education];
                              updated[edIdx].institution = e.target.value;
                              setData({ ...data, education: updated });
                            }}
                          />
                        </div>
                        <div>
                          <label className="ag-label">Gelar / Jurusan</label>
                          <input
                            className="ag-input"
                            value={edu.degree}
                            onChange={(e) => {
                              const updated = [...data.education];
                              updated[edIdx].degree = e.target.value;
                              setData({ ...data, education: updated });
                            }}
                          />
                        </div>
                        <div>
                          <label className="ag-label">Tahun / Periode</label>
                          <input
                            className="ag-input"
                            value={edu.period}
                            onChange={(e) => {
                              const updated = [...data.education];
                              updated[edIdx].period = e.target.value;
                              setData({ ...data, education: updated });
                            }}
                          />
                        </div>
                      </div>

                      <div>
                        <label className="ag-label">Keterangan / Fokus Studi</label>
                        <input
                          className="ag-input"
                          value={edu.description || ""}
                          onChange={(e) => {
                            const updated = [...data.education];
                            updated[edIdx].description = e.target.value;
                            setData({ ...data, education: updated });
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 5: SKILLS & LANGUAGES (Replaces Services) */}
            {activeTab === "skills" && (
              <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
                {/* KUSTOMISASI JUDUL BAGIAN KEAHLIAN & BAHASA */}
                <div style={{ border: "1px solid var(--border)", padding: "16px", backgroundColor: "rgba(255, 255, 255, 0.015)" }}>
                  <h4 style={{ fontFamily: "var(--mono)", fontSize: "0.8rem", color: "var(--fg)", marginBottom: "12px", textTransform: "uppercase" }}>
                    Kustomisasi Judul Bagian Keahlian & Bahasa:
                  </h4>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "12px", marginBottom: "12px" }}>
                    <div>
                      <label className="ag-label" style={{ fontSize: "0.7rem" }}>Badge Header</label>
                      <input
                        className="ag-input"
                        value={data.servicesTexts?.badge || ""}
                        onChange={(e) =>
                          setData({
                            ...data,
                            servicesTexts: { ...data.servicesTexts, badge: e.target.value },
                          })
                        }
                        placeholder="SPESIALISASI & KEAHLIAN"
                      />
                    </div>
                    <div>
                      <label className="ag-label" style={{ fontSize: "0.7rem" }}>Judul Baris 1</label>
                      <input
                        className="ag-input"
                        value={data.servicesTexts?.title1 || ""}
                        onChange={(e) =>
                          setData({
                            ...data,
                            servicesTexts: { ...data.servicesTexts, title1: e.target.value },
                          })
                        }
                        placeholder="KEAHLIAN &"
                      />
                    </div>
                    <div>
                      <label className="ag-label" style={{ fontSize: "0.7rem" }}>Judul Baris 2</label>
                      <input
                        className="ag-input"
                        value={data.servicesTexts?.title2 || ""}
                        onChange={(e) =>
                          setData({
                            ...data,
                            servicesTexts: { ...data.servicesTexts, title2: e.target.value },
                          })
                        }
                        placeholder="KEMAMPUAN BAHASA"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="ag-label" style={{ fontSize: "0.7rem" }}>Judul Subbagian Kemampuan Bahasa</label>
                    <input
                      className="ag-input"
                      value={data.servicesTexts?.languagesTitle || ""}
                      onChange={(e) =>
                        setData({
                          ...data,
                          servicesTexts: { ...data.servicesTexts, languagesTitle: e.target.value },
                        })
                      }
                      placeholder="KEMAMPUAN BAHASA & KOMUNIKASI"
                    />
                  </div>
                </div>

                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                    <h3 style={{ fontFamily: "var(--sans)", fontSize: "1.3rem", fontWeight: 800 }}>
                      KEAHLIAN YANG DIKUASAI ({data.skills.length})
                    </h3>
                    <button
                      onClick={() => {
                        const newSkill: SkillGroup = {
                          id: "sk-" + Date.now(),
                          name: "Kategori Keahlian Baru",
                          items: ["Skill 1", "Skill 2", "Skill 3"],
                        };
                        setData({ ...data, skills: [...data.skills, newSkill] });
                      }}
                      className="ag-btn ag-btn--primary"
                      style={{ padding: "8px 16px", fontSize: "0.72rem" }}
                    >
                      <Plus size={14} /> Tambah Kategori
                    </button>
                  </div>

                  {data.skills.map((sk, skIdx) => (
                    <div
                      key={sk.id}
                      style={{
                        border: "1px solid var(--border)",
                        padding: "18px",
                        marginBottom: "16px",
                        backgroundColor: "rgba(255, 255, 255, 0.02)",
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                        <span style={{ fontFamily: "var(--mono)", fontSize: "0.75rem", color: "var(--fg)" }}>
                          KATEGORI KEAHLIAN #{skIdx + 1}
                        </span>
                        <button
                          onClick={() => {
                            const updated = data.skills.filter((_, i) => i !== skIdx);
                            setData({ ...data, skills: updated });
                          }}
                          className="ag-btn ag-btn--ghost"
                          style={{ padding: "6px 10px", color: "#ff4d4f" }}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>

                      <div style={{ marginBottom: "12px" }}>
                        <label className="ag-label">Nama Kategori Keahlian</label>
                        <input
                          className="ag-input"
                          value={sk.name}
                          onChange={(e) => {
                            const updated = [...data.skills];
                            updated[skIdx].name = e.target.value;
                            setData({ ...data, skills: updated });
                          }}
                          placeholder="Contoh: Frontend & Arsitektur Web"
                        />
                      </div>

                      <div>
                        <label className="ag-label">Daftar Keahlian / Teknologi (Pisahkan dengan tanda koma)</label>
                        <input
                          className="ag-input"
                          value={sk.items.join(", ")}
                          onChange={(e) => {
                            const updated = [...data.skills];
                            updated[skIdx].items = e.target.value
                              .split(",")
                              .map((s) => s.trim())
                              .filter(Boolean);
                            setData({ ...data, skills: updated });
                          }}
                          placeholder="React, TypeScript, Vite, Next.js, Tailwind CSS"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Languages */}
                <div style={{ borderTop: "1px solid var(--border)", paddingTop: "24px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                    <h3 style={{ fontFamily: "var(--sans)", fontSize: "1.3rem", fontWeight: 800 }}>
                      KEMAMPUAN BAHASA & KOMUNIKASI ({data.languages.length})
                    </h3>
                    <button
                      onClick={() => {
                        const newLang: LanguageItem = {
                          id: "lang-" + Date.now(),
                          name: "Bahasa Baru",
                          level: "Fasih Profesional",
                        };
                        setData({ ...data, languages: [...data.languages, newLang] });
                      }}
                      className="ag-btn ag-btn--primary"
                      style={{ padding: "8px 16px", fontSize: "0.72rem" }}
                    >
                      <Plus size={14} /> Tambah Bahasa
                    </button>
                  </div>

                  {data.languages.map((lang, lIdx) => (
                    <div
                      key={lang.id}
                      style={{
                        border: "1px solid var(--border)",
                        padding: "16px",
                        marginBottom: "14px",
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr 50px",
                        gap: "12px",
                        alignItems: "end",
                        backgroundColor: "rgba(255, 255, 255, 0.02)",
                      }}
                    >
                      <div>
                        <label className="ag-label">Nama Bahasa</label>
                        <input
                          className="ag-input"
                          value={lang.name}
                          onChange={(e) => {
                            const updated = [...data.languages];
                            updated[lIdx].name = e.target.value;
                            setData({ ...data, languages: updated });
                          }}
                          placeholder="Bahasa Indonesia"
                        />
                      </div>
                      <div>
                        <label className="ag-label">Tingkat Kemahiran</label>
                        <input
                          className="ag-input"
                          value={lang.level}
                          onChange={(e) => {
                            const updated = [...data.languages];
                            updated[lIdx].level = e.target.value;
                            setData({ ...data, languages: updated });
                          }}
                          placeholder="Penutur Asli (Native)"
                        />
                      </div>
                      <button
                        onClick={() => {
                          const updated = data.languages.filter((_, i) => i !== lIdx);
                          setData({ ...data, languages: updated });
                        }}
                        className="ag-btn ag-btn--ghost"
                        style={{ padding: "10px", color: "#ff4d4f" }}
                        title="Hapus bahasa"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 6: CERTIFICATES */}
            {activeTab === "certs" && (
              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                {/* KUSTOMISASI JUDUL BAGIAN SERTIFIKASI */}
                <div style={{ border: "1px solid var(--border)", padding: "16px", backgroundColor: "rgba(255, 255, 255, 0.015)" }}>
                  <h4 style={{ fontFamily: "var(--mono)", fontSize: "0.8rem", color: "var(--fg)", marginBottom: "12px", textTransform: "uppercase" }}>
                    Kustomisasi Judul Bagian Sertifikasi:
                  </h4>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "12px" }}>
                    <div>
                      <label className="ag-label" style={{ fontSize: "0.7rem" }}>Badge Header</label>
                      <input
                        className="ag-input"
                        value={data.certificatesTexts?.badge || ""}
                        onChange={(e) =>
                          setData({
                            ...data,
                            certificatesTexts: { ...data.certificatesTexts, badge: e.target.value },
                          })
                        }
                        placeholder="VALIDASI & KREDIBILITAS"
                      />
                    </div>
                    <div>
                      <label className="ag-label" style={{ fontSize: "0.7rem" }}>Judul Baris 1</label>
                      <input
                        className="ag-input"
                        value={data.certificatesTexts?.title1 || ""}
                        onChange={(e) =>
                          setData({
                            ...data,
                            certificatesTexts: { ...data.certificatesTexts, title1: e.target.value },
                          })
                        }
                        placeholder="SERTIFIKASI"
                      />
                    </div>
                    <div>
                      <label className="ag-label" style={{ fontSize: "0.7rem" }}>Judul Baris 2</label>
                      <input
                        className="ag-input"
                        value={data.certificatesTexts?.title2 || ""}
                        onChange={(e) =>
                          setData({
                            ...data,
                            certificatesTexts: { ...data.certificatesTexts, title2: e.target.value },
                          })
                        }
                        placeholder="PROFESIONAL"
                      />
                    </div>
                  </div>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <h3 style={{ fontFamily: "var(--sans)", fontSize: "1.3rem", fontWeight: 800 }}>
                    SERTIFIKASI PROFESIONAL ({data.certificates.length})
                  </h3>
                  <button
                    onClick={() => {
                      const newCert: CertificateItem = {
                        id: "cert-" + Date.now(),
                        title: "Nama Sertifikat Baru",
                        issuer: "Lembaga Penerbit",
                        year: "2024",
                        image: "https://images.unsplash.com/photo-1589330694653-dad6ef0140be?auto=format&fit=crop&w=800&q=80",
                        credentialUrl: "https://example.com",
                      };
                      setData({ ...data, certificates: [...data.certificates, newCert] });
                    }}
                    className="ag-btn ag-btn--primary"
                    style={{ padding: "8px 16px", fontSize: "0.72rem" }}
                  >
                    <Plus size={14} /> Tambah Sertifikat
                  </button>
                </div>

                {data.certificates.map((cert, cIdx) => (
                  <div
                    key={cert.id}
                    style={{
                      border: "1px solid var(--border)",
                      padding: "18px",
                      display: "flex",
                      flexDirection: "column",
                      gap: "12px",
                      backgroundColor: "rgba(255, 255, 255, 0.02)",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontFamily: "var(--mono)", fontSize: "0.75rem", color: "var(--fg)" }}>
                        SERTIFIKAT #{cIdx + 1}
                      </span>
                      <button
                        onClick={() => {
                          const updated = data.certificates.filter((_, i) => i !== cIdx);
                          setData({ ...data, certificates: updated });
                        }}
                        className="ag-btn ag-btn--ghost"
                        style={{ padding: "6px 10px", color: "#ff4d4f" }}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 100px", gap: "10px" }}>
                      <div>
                        <label className="ag-label">Judul Sertifikat</label>
                        <input
                          className="ag-input"
                          value={cert.title}
                          onChange={(e) => {
                            const updated = [...data.certificates];
                            updated[cIdx].title = e.target.value;
                            setData({ ...data, certificates: updated });
                          }}
                        />
                      </div>
                      <div>
                        <label className="ag-label">Penerbit</label>
                        <input
                          className="ag-input"
                          value={cert.issuer}
                          onChange={(e) => {
                            const updated = [...data.certificates];
                            updated[cIdx].issuer = e.target.value;
                            setData({ ...data, certificates: updated });
                          }}
                        />
                      </div>
                      <div>
                        <label className="ag-label">Tahun</label>
                        <input
                          className="ag-input"
                          value={cert.year}
                          onChange={(e) => {
                            const updated = [...data.certificates];
                            updated[cIdx].year = e.target.value;
                            setData({ ...data, certificates: updated });
                          }}
                        />
                      </div>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                      <div>
                        <label className="ag-label">URL Foto Sertifikat</label>
                        <div style={{ display: "flex", gap: "8px" }}>
                          <input
                            className="ag-input"
                            value={cert.image}
                            onChange={(e) => {
                              const updated = [...data.certificates];
                              updated[cIdx].image = e.target.value;
                              setData({ ...data, certificates: updated });
                            }}
                          />
                          <label className="ag-btn ag-btn--ghost" style={{ padding: "8px 12px", cursor: "pointer", flexShrink: 0 }}>
                            Upload
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) =>
                                handleImageUpload(e, (url) => {
                                  const updated = [...data.certificates];
                                  updated[cIdx].image = url;
                                  setData({ ...data, certificates: updated });
                                })
                              }
                              style={{ display: "none" }}
                            />
                          </label>
                        </div>
                      </div>
                      <div>
                        <label className="ag-label">Tautan Kredensial / Verifikasi</label>
                        <input
                          className="ag-input"
                          value={cert.credentialUrl || ""}
                          onChange={(e) => {
                            const updated = [...data.certificates];
                            updated[cIdx].credentialUrl = e.target.value;
                            setData({ ...data, certificates: updated });
                          }}
                          placeholder="https://..."
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* TAB 7: KONTAK, PESAN LANGSUNG & FOOTER */}
            {activeTab === "socials" && (
              <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                <h3 style={{ fontFamily: "var(--sans)", fontSize: "1.3rem", fontWeight: 800 }}>
                  KONTAK, FORM PESAN LANGSUNG & FOOTER
                </h3>

                {/* KUSTOMISASI BAGIAN KONTAK & PESAN LANGSUNG */}
                <div style={{ border: "1px solid var(--border)", padding: "18px", backgroundColor: "rgba(255, 255, 255, 0.015)" }}>
                  <h4 style={{ fontFamily: "var(--mono)", fontSize: "0.82rem", color: "var(--fg)", marginBottom: "14px", textTransform: "uppercase" }}>
                    ✦ Kustomisasi Teks Bagian Kontak & Form Pesan Langsung:
                  </h4>

                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "12px", marginBottom: "14px" }}>
                    <div>
                      <label className="ag-label" style={{ fontSize: "0.7rem" }}>Badge Header Kontak</label>
                      <input
                        className="ag-input"
                        value={data.contactTexts?.badge || ""}
                        onChange={(e) =>
                          setData({
                            ...data,
                            contactTexts: { ...data.contactTexts, badge: e.target.value },
                          })
                        }
                        placeholder="✦ HUBUNGI SAYA UNTUK PROYEK BERIKUTNYA ✦"
                      />
                    </div>
                    <div>
                      <label className="ag-label" style={{ fontSize: "0.7rem" }}>Judul Kontak Baris 1</label>
                      <input
                        className="ag-input"
                        value={data.contactTexts?.title1 || ""}
                        onChange={(e) =>
                          setData({
                            ...data,
                            contactTexts: { ...data.contactTexts, title1: e.target.value },
                          })
                        }
                        placeholder="MARI KOLABORASI"
                      />
                    </div>
                    <div>
                      <label className="ag-label" style={{ fontSize: "0.7rem" }}>Judul Kontak Baris 2</label>
                      <input
                        className="ag-input"
                        value={data.contactTexts?.title2 || ""}
                        onChange={(e) =>
                          setData({
                            ...data,
                            contactTexts: { ...data.contactTexts, title2: e.target.value },
                          })
                        }
                        placeholder="BERSAMA"
                      />
                    </div>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "14px" }}>
                    <div>
                      <label className="ag-label" style={{ fontSize: "0.7rem" }}>Judul Form Pesan Langsung</label>
                      <input
                        className="ag-input"
                        value={data.contactTexts?.formTitle || ""}
                        onChange={(e) =>
                          setData({
                            ...data,
                            contactTexts: { ...data.contactTexts, formTitle: e.target.value },
                          })
                        }
                        placeholder="TULIS PESAN LANGSUNG"
                      />
                    </div>
                    <div>
                      <label className="ag-label" style={{ fontSize: "0.7rem" }}>Keterangan / Subjudul Form Pesan</label>
                      <input
                        className="ag-input"
                        value={data.contactTexts?.formSubtitle || ""}
                        onChange={(e) =>
                          setData({
                            ...data,
                            contactTexts: { ...data.contactTexts, formSubtitle: e.target.value },
                          })
                        }
                        placeholder="Punya ide proyek atau tawaran kolaborasi? Tulis dan kirimkan..."
                      />
                    </div>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "14px" }}>
                    <div>
                      <label className="ag-label" style={{ fontSize: "0.7rem" }}>Label Kolom Pesan</label>
                      <input
                        className="ag-input"
                        value={data.contactTexts?.formMessageLabel || ""}
                        onChange={(e) =>
                          setData({
                            ...data,
                            contactTexts: { ...data.contactTexts, formMessageLabel: e.target.value },
                          })
                        }
                        placeholder="Tulis Pesan *"
                      />
                    </div>
                    <div>
                      <label className="ag-label" style={{ fontSize: "0.7rem" }}>Placeholder Kotak Pesan</label>
                      <input
                        className="ag-input"
                        value={data.contactTexts?.formPlaceholder || ""}
                        onChange={(e) =>
                          setData({
                            ...data,
                            contactTexts: { ...data.contactTexts, formPlaceholder: e.target.value },
                          })
                        }
                        placeholder="Ceritakan detail proyek atau pertanyaan Anda di sini..."
                      />
                    </div>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "14px" }}>
                    <div>
                      <label className="ag-label" style={{ fontSize: "0.7rem" }}>Teks Tombol Kirim WhatsApp</label>
                      <input
                        className="ag-input"
                        value={data.contactTexts?.whatsappBtnText || ""}
                        onChange={(e) =>
                          setData({
                            ...data,
                            contactTexts: { ...data.contactTexts, whatsappBtnText: e.target.value },
                          })
                        }
                        placeholder="Kirim via WhatsApp"
                      />
                    </div>
                    <div>
                      <label className="ag-label" style={{ fontSize: "0.7rem" }}>Teks Tombol Kirim Email</label>
                      <input
                        className="ag-input"
                        value={data.contactTexts?.emailBtnText || ""}
                        onChange={(e) =>
                          setData({
                            ...data,
                            contactTexts: { ...data.contactTexts, emailBtnText: e.target.value },
                          })
                        }
                        placeholder="Kirim via Email"
                      />
                    </div>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "12px" }}>
                    <div>
                      <label className="ag-label" style={{ fontSize: "0.7rem" }}>Petunjuk Salin Email</label>
                      <input
                        className="ag-input"
                        value={data.contactTexts?.emailLabel || ""}
                        onChange={(e) =>
                          setData({
                            ...data,
                            contactTexts: { ...data.contactTexts, emailLabel: e.target.value },
                          })
                        }
                        placeholder="Klik untuk menyalin alamat email"
                      />
                    </div>
                    <div>
                      <label className="ag-label" style={{ fontSize: "0.7rem" }}>Label Kolom Lokasi</label>
                      <input
                        className="ag-input"
                        value={data.contactTexts?.locationLabel || ""}
                        onChange={(e) =>
                          setData({
                            ...data,
                            contactTexts: { ...data.contactTexts, locationLabel: e.target.value },
                          })
                        }
                        placeholder="Lokasi"
                      />
                    </div>
                    <div>
                      <label className="ag-label" style={{ fontSize: "0.7rem" }}>Label Kolom Sosmed</label>
                      <input
                        className="ag-input"
                        value={data.contactTexts?.socialsLabel || ""}
                        onChange={(e) =>
                          setData({
                            ...data,
                            contactTexts: { ...data.contactTexts, socialsLabel: e.target.value },
                          })
                        }
                        placeholder="Jejaring Sosial"
                      />
                    </div>
                    <div>
                      <label className="ag-label" style={{ fontSize: "0.7rem" }}>Teks Tombol Ke Atas</label>
                      <input
                        className="ag-input"
                        value={data.contactTexts?.backToTopText || ""}
                        onChange={(e) =>
                          setData({
                            ...data,
                            contactTexts: { ...data.contactTexts, backToTopText: e.target.value },
                          })
                        }
                        placeholder="Kembali ke Atas"
                      />
                    </div>
                  </div>
                </div>

                {/* Dynamic Social Accounts */}
                <div style={{ marginTop: "12px", borderTop: "1px solid var(--border)", paddingTop: "20px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "14px", flexWrap: "wrap", gap: "10px" }}>
                    <div>
                      <h4 style={{ fontFamily: "var(--mono)", fontSize: "0.85rem", color: "var(--fg)", margin: 0, textTransform: "uppercase" }}>
                        AKUN MEDIA SOSIAL ({data.socials?.length || 0})
                      </h4>
                      <span style={{ fontFamily: "var(--mono)", fontSize: "0.7rem", color: "var(--text-dim)", display: "block", marginTop: "4px" }}>
                        Bebas menambah, mengubah nama/platform, atau menghapus tautan media sosial sesuai kebutuhan portofolio Anda.
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        const newSocial: SocialItem = {
                          id: "soc-" + Date.now(),
                          name: "Platform Baru",
                          url: "https://",
                        };
                        setData({ ...data, socials: [...(data.socials || []), newSocial] });
                      }}
                      className="ag-btn ag-btn--primary"
                      style={{ padding: "8px 16px", fontSize: "0.72rem" }}
                    >
                      <Plus size={14} /> Tambah Akun
                    </button>
                  </div>

                  {/* Quick Add Presets */}
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "16px", alignItems: "center" }}>
                    <span style={{ fontFamily: "var(--mono)", fontSize: "0.68rem", color: "var(--text-dim)" }}>
                      Preset Cepat:
                    </span>
                    {[
                      { name: "Instagram", url: "https://instagram.com/" },
                      { name: "LinkedIn", url: "https://linkedin.com/in/" },
                      { name: "GitHub", url: "https://github.com/" },
                      { name: "YouTube", url: "https://youtube.com/@" },
                      { name: "TikTok", url: "https://tiktok.com/@" },
                      { name: "X (Twitter)", url: "https://x.com/" },
                      { name: "Behance", url: "https://behance.net/" },
                      { name: "Dribbble", url: "https://dribbble.com/" },
                      { name: "Facebook", url: "https://facebook.com/" },
                    ].map((preset) => (
                      <button
                        key={preset.name}
                        type="button"
                        onClick={() => {
                          const newSoc: SocialItem = {
                            id: "soc-" + Date.now() + "-" + Math.random().toString(36).substring(2, 6),
                            name: preset.name,
                            url: preset.url,
                          };
                          setData({ ...data, socials: [...(data.socials || []), newSoc] });
                        }}
                        className="ag-btn ag-btn--ghost"
                        style={{ padding: "4px 10px", fontSize: "0.68rem" }}
                      >
                        + {preset.name}
                      </button>
                    ))}
                  </div>

                  {/* Social Items List */}
                  {!data.socials || data.socials.length === 0 ? (
                    <div style={{ padding: "20px", textAlign: "center", border: "1px dashed var(--border)", color: "var(--text-dim)", fontFamily: "var(--mono)", fontSize: "0.8rem", marginBottom: "20px" }}>
                      Belum ada akun media sosial. Klik "Tambah Akun" atau pilih Preset Cepat di atas.
                    </div>
                  ) : (
                    data.socials.map((soc, sIdx) => (
                      <div
                        key={soc.id}
                        style={{
                          border: "1px solid var(--border)",
                          padding: "14px 16px",
                          marginBottom: "12px",
                          display: "grid",
                          gridTemplateColumns: "180px 1fr 44px",
                          gap: "12px",
                          alignItems: "end",
                          backgroundColor: "rgba(255, 255, 255, 0.02)",
                        }}
                      >
                        <div>
                          <label className="ag-label" style={{ fontSize: "0.7rem" }}>Platform / Nama</label>
                          <input
                            className="ag-input"
                            value={soc.name}
                            onChange={(e) => {
                              const updated = [...data.socials];
                              updated[sIdx] = { ...updated[sIdx], name: e.target.value };
                              setData({ ...data, socials: updated });
                            }}
                            placeholder="Instagram"
                          />
                        </div>
                        <div>
                          <label className="ag-label" style={{ fontSize: "0.7rem" }}>URL Profil / Tautan</label>
                          <input
                            className="ag-input"
                            value={soc.url}
                            onChange={(e) => {
                              const updated = [...data.socials];
                              updated[sIdx] = { ...updated[sIdx], url: e.target.value };
                              setData({ ...data, socials: updated });
                            }}
                            placeholder="https://instagram.com/username"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            const updated = data.socials.filter((_, i) => i !== sIdx);
                            setData({ ...data, socials: updated });
                          }}
                          className="ag-btn ag-btn--ghost"
                          style={{ padding: "9px", color: "#ef4444", display: "flex", justifyContent: "center", alignItems: "center" }}
                          title="Hapus media sosial ini"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    ))
                  )}
                </div>

                <h4 style={{ fontFamily: "var(--mono)", fontSize: "0.85rem", color: "var(--fg)", marginTop: "12px" }}>
                  INFORMASI FOOTER & IDENTITAS BRAND:
                </h4>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px" }}>
                  <div>
                    <label className="ag-label">Nama Brand Logo Navbar</label>
                    <input
                      className="ag-input"
                      value={data.meta.brandName}
                      onChange={(e) => setData({ ...data, meta: { ...data.meta, brandName: e.target.value } })}
                    />
                  </div>
                  <div>
                    <label className="ag-label">Tahun Hak Cipta (Copyright)</label>
                    <input
                      className="ag-input"
                      value={data.meta.copyrightYear}
                      onChange={(e) => setData({ ...data, meta: { ...data.meta, copyrightYear: e.target.value } })}
                    />
                  </div>
                  <div>
                    <label className="ag-label">Nama Pemegang Hak Cipta</label>
                    <input
                      className="ag-input"
                      value={data.meta.copyrightName}
                      onChange={(e) => setData({ ...data, meta: { ...data.meta, copyrightName: e.target.value } })}
                    />
                  </div>
                </div>

                <div>
                  <label className="ag-label">Tagline Footer</label>
                  <input
                    className="ag-input"
                    value={data.meta.tagline}
                    onChange={(e) => setData({ ...data, meta: { ...data.meta, tagline: e.target.value } })}
                  />
                </div>
              </div>
            )}

            {/* TAB 8: NAVIGATION MENU & GLOBAL TEXTS */}
            {activeTab === "navigation" && (
              <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                <h3 style={{ fontFamily: "var(--sans)", fontSize: "1.3rem", fontWeight: 800 }}>
                  KUSTOMISASI TEKS NAVIGASI MENU & TICKER
                </h3>

                <div style={{ border: "1px solid var(--border)", padding: "18px", backgroundColor: "rgba(255, 255, 255, 0.015)" }}>
                  <h4 style={{ fontFamily: "var(--mono)", fontSize: "0.85rem", color: "var(--fg)", marginBottom: "16px" }}>
                    LABEL MENU NAVBAR:
                  </h4>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "14px" }}>
                    <div>
                      <label className="ag-label" style={{ fontSize: "0.72rem" }}>Menu 1 (Beranda)</label>
                      <input
                        className="ag-input"
                        value={data.navTexts?.home || ""}
                        onChange={(e) =>
                          setData({ ...data, navTexts: { ...data.navTexts, home: e.target.value } })
                        }
                        placeholder="Beranda"
                      />
                    </div>
                    <div>
                      <label className="ag-label" style={{ fontSize: "0.72rem" }}>Menu 2 (Tentang)</label>
                      <input
                        className="ag-input"
                        value={data.navTexts?.about || ""}
                        onChange={(e) =>
                          setData({ ...data, navTexts: { ...data.navTexts, about: e.target.value } })
                        }
                        placeholder="Tentang"
                      />
                    </div>
                    <div>
                      <label className="ag-label" style={{ fontSize: "0.72rem" }}>Menu 3 (Galeri)</label>
                      <input
                        className="ag-input"
                        value={data.navTexts?.gallery || ""}
                        onChange={(e) =>
                          setData({ ...data, navTexts: { ...data.navTexts, gallery: e.target.value } })
                        }
                        placeholder="Galeri"
                      />
                    </div>
                    <div>
                      <label className="ag-label" style={{ fontSize: "0.72rem" }}>Menu 4 (Pengalaman)</label>
                      <input
                        className="ag-input"
                        value={data.navTexts?.timeline || ""}
                        onChange={(e) =>
                          setData({ ...data, navTexts: { ...data.navTexts, timeline: e.target.value } })
                        }
                        placeholder="Pengalaman"
                      />
                    </div>
                    <div>
                      <label className="ag-label" style={{ fontSize: "0.72rem" }}>Menu 5 (Keahlian)</label>
                      <input
                        className="ag-input"
                        value={data.navTexts?.skills || ""}
                        onChange={(e) =>
                          setData({ ...data, navTexts: { ...data.navTexts, skills: e.target.value } })
                        }
                        placeholder="Keahlian"
                      />
                    </div>
                    <div>
                      <label className="ag-label" style={{ fontSize: "0.72rem" }}>Menu 6 (Kontak)</label>
                      <input
                        className="ag-input"
                        value={data.navTexts?.contact || ""}
                        onChange={(e) =>
                          setData({ ...data, navTexts: { ...data.navTexts, contact: e.target.value } })
                        }
                        placeholder="Kontak"
                      />
                    </div>
                    <div>
                      <label className="ag-label" style={{ fontSize: "0.72rem" }}>Tombol Menu Mobile CTA</label>
                      <input
                        className="ag-input"
                        value={data.navTexts?.ctaButton || ""}
                        onChange={(e) =>
                          setData({ ...data, navTexts: { ...data.navTexts, ctaButton: e.target.value } })
                        }
                        placeholder="Hubungi Saya →"
                      />
                    </div>
                  </div>
                </div>

                {/* Ticker Marquee Items */}
                <div>
                  <label className="ag-label">Item Teks Marquee Berjalan (Pisahkan dengan koma)</label>
                  <textarea
                    className="ag-input"
                    rows={3}
                    value={data.meta.marqueeItems.join(", ")}
                    onChange={(e) =>
                      setData({
                        ...data,
                        meta: {
                          ...data.meta,
                          marqueeItems: e.target.value
                            .split(",")
                            .map((s) => s.trim())
                            .filter(Boolean),
                        },
                      })
                    }
                    placeholder="Web Development, UI/UX Design, Motion & GSAP..."
                  />
                  <span style={{ fontFamily: "var(--mono)", fontSize: "0.7rem", color: "var(--text-dim)", marginTop: "4px", display: "block" }}>
                    Teks berjalan (ticker marquee) yang tampil melintasi layar di bagian bawah Hero section.
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
        {/* Floating Quick Action Bar */}
        <div
          style={{
            position: "fixed",
            bottom: "24px",
            right: "24px",
            zIndex: 9999,
            display: "flex",
            gap: "10px",
            backgroundColor: "rgba(10, 10, 10, 0.92)",
            backdropFilter: "blur(14px)",
            border: "1px solid rgba(237, 87, 36, 0.35)",
            padding: "8px 14px",
            boxShadow: "0 10px 35px rgba(0, 0, 0, 0.8)",
          }}
        >
          <button
            onClick={handleSaveToProject}
            className="ag-btn ag-btn--primary"
            style={{
              padding: "9px 20px",
              fontSize: "0.75rem",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              background: "linear-gradient(135deg, var(--fg), #d04314)",
              border: "none",
            }}
            title="Simpan langsung ke file public/portfolio-data.json di folder proyek Anda"
          >
            <FolderCheck size={15} /> Simpan ke Proyek
          </button>
          <button
            onClick={handleApply}
            className="ag-btn ag-btn--ghost"
            style={{ padding: "9px 15px", fontSize: "0.75rem", display: "flex", alignItems: "center", gap: "6px" }}
            title="Pratinjau portofolio tanpa menyimpan permanen"
          >
            <CheckCircle size={15} /> Preview
          </button>
        </div>
      </div>
    </div>
  );
};

const TabButton: React.FC<{
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}> = ({ active, onClick, icon, label }) => {
  return (
    <button
      onClick={onClick}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "10px",
        padding: "12px 16px",
        fontFamily: "var(--mono)",
        fontSize: "0.75rem",
        fontWeight: 700,
        textTransform: "uppercase",
        letterSpacing: "0.06em",
        border: "none",
        outline: "none",
        cursor: "pointer",
        textAlign: "left",
        backgroundColor: active ? "var(--fg)" : "transparent",
        color: active ? "#ffffff" : "var(--text-dim)",
        transition: "all 0.25s ease",
      }}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
};

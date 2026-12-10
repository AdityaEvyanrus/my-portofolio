import React, { useState } from "react";
import type { AboutInfo, GalleryItem, PersonalInfo } from "../../types/portfolio";
import { SectionHead } from "../ui/SectionHead";

interface AboutSectionProps {
  about: AboutInfo;
  personal: PersonalInfo;
  gallery: GalleryItem[];
}

export const AboutSection: React.FC<AboutSectionProps> = ({ about, personal, gallery }) => {
  const [activePhoto, setActivePhoto] = useState<GalleryItem | null>(null);

  const isVideoItem = (item: GalleryItem) =>
    item.mediaType === "video" || /\.(mp4|webm|mov)(\?|$)/i.test(item.src);

  const formatBirthDate = (dateStr: string) => {
    try {
      const parts = dateStr.split("-");
      if (parts.length === 3) {
        const months = [
          "Januari", "Februari", "Maret", "April", "Mei", "Juni",
          "Juli", "Agustus", "September", "Oktober", "November", "Desember"
        ];
        const day = parseInt(parts[2], 10);
        const monthIndex = parseInt(parts[1], 10) - 1;
        const year = parts[0];
        if (!isNaN(day) && monthIndex >= 0 && monthIndex < 12) {
          return `${day} ${months[monthIndex]} ${year}`;
        }
      }
      return dateStr;
    } catch {
      return dateStr;
    }
  };

  const badge = about.badge || "SIAPA SAYA";
  const title1 = about.title1 || "TENTANG";
  const title2 = about.title2 || "SAYA";
  const visionSubtitle = about.visionSubtitle || "Visi & Pendekatan Kerja";
  const visionTitle = about.visionTitle || "Menggabungkan Estetika Seni & Ketepatan Kode";
  const birthDateLabel = about.birthDateLabel || "TANGGAL LAHIR";
  const whatsappLabel = about.whatsappLabel || "HUBUNGI VIA WA";
  const galleryTitle = about.galleryTitle || "GALERI AKTIVITAS & DOKUMENTASI";

  return (
    <section id="about" className="ag-section">
      <div className="ag-container">
        <SectionHead
          badge={badge}
          line1={title1}
          line2={title2}
        />

        {/* Narrative & Personal Bio Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "clamp(30px, 6vw, 60px)",
            alignItems: "center",
            marginBottom: "clamp(60px, 8vh, 100px)",
          }}
        >
          {/* Profile Photo */}
          <div
            style={{
              position: "relative",
              width: "100%",
              maxWidth: "440px",
              margin: "0 auto",
            }}
          >
            <div
              style={{
                width: "100%",
                height: "clamp(320px, 45vh, 480px)",
                overflow: "hidden",
                border: "1px solid var(--border)",
                backgroundColor: "#161616",
                position: "relative",
              }}
            >
              <img
                src={personal.profileImage}
                alt={personal.name}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  filter: "contrast(1.05) brightness(0.95)",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  bottom: "16px",
                  left: "16px",
                  right: "16px",
                  backgroundColor: "rgba(10, 10, 10, 0.85)",
                  backdropFilter: "blur(12px)",
                  padding: "12px 18px",
                  border: "1px solid var(--border)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div>
                  <div style={{ fontFamily: "var(--sans)", fontSize: "0.85rem", fontWeight: 700, color: "var(--text)" }}>
                    {personal.name}
                  </div>
                  <div style={{ fontFamily: "var(--mono)", fontSize: "0.68rem", color: "var(--fg)" }}>
                    {personal.location}
                  </div>
                </div>
                <div
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    backgroundColor: "#00d084",
                    boxShadow: "0 0 8px #00d084",
                  }}
                  title="Tersedia untuk proyek baru"
                />
              </div>
            </div>
            {/* Corner Decorative Accent */}
            <div
              style={{
                position: "absolute",
                top: -10,
                right: -10,
                fontFamily: "var(--mono)",
                color: "var(--fg)",
                fontSize: "1.4rem",
              }}
            >
              +
            </div>
          </div>

          {/* Bio Description */}
          <div>
            <span
              style={{
                fontFamily: "var(--mono)",
                fontSize: "0.75rem",
                color: "var(--fg)",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                display: "block",
                marginBottom: "12px",
              }}
            >
              {visionSubtitle}
            </span>

            <h3
              style={{
                fontFamily: "var(--sans)",
                fontSize: "clamp(1.5rem, 3vw, 2.4rem)",
                fontWeight: 800,
                color: "var(--text)",
                lineHeight: 1.25,
                textTransform: "uppercase",
                marginBottom: "20px",
              }}
            >
              {visionTitle}
            </h3>

            <p
              style={{
                fontFamily: "var(--sans)",
                fontSize: "1.05rem",
                color: "var(--text-dim)",
                lineHeight: 1.8,
                marginBottom: "24px",
              }}
            >
              {about.description}
            </p>

            {/* Personal Details Tag List */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "16px",
                borderTop: "1px solid var(--border)",
                paddingTop: "20px",
              }}
            >
              <div>
                <span style={{ fontFamily: "var(--mono)", fontSize: "0.68rem", color: "var(--text-dim)", display: "block", letterSpacing: "0.08em" }}>
                  {birthDateLabel}
                </span>
                <span style={{ fontFamily: "var(--mono)", fontSize: "0.82rem", color: "var(--text)", fontWeight: 700 }}>
                  {formatBirthDate(personal.birthDate)}
                </span>
              </div>
              <div>
                <span style={{ fontFamily: "var(--mono)", fontSize: "0.68rem", color: "var(--text-dim)", display: "block", letterSpacing: "0.08em" }}>
                  {whatsappLabel}
                </span>
                <a
                  href={`https://wa.me/${personal.whatsapp.replace(/\D/g, "").replace(/^0/, "62")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontFamily: "var(--mono)", fontSize: "0.82rem", color: "var(--fg)", fontWeight: 700, textDecoration: "none" }}
                >
                  {personal.whatsapp}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Personal Photo Gallery Grid */}
        {gallery && gallery.length > 0 && (
          <div id="gallery" style={{ scrollMarginTop: "100px" }}>
            <div
              style={{
                fontFamily: "var(--mono)",
                fontSize: "0.75rem",
                color: "var(--fg)",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                marginBottom: "20px",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <span style={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: "var(--fg)" }} />
              {galleryTitle}
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                gap: "20px",
              }}
            >
              {gallery.map((item) => {
                const isVideo = isVideoItem(item);
                return (
                  <div
                    key={item.id}
                    style={{
                      position: "relative",
                      height: "240px",
                      overflow: "hidden",
                      border: "1px solid var(--border)",
                      cursor: "pointer",
                      backgroundColor: "#0a0a0a",
                    }}
                    onClick={() => setActivePhoto(item)}
                  >
                    {isVideo ? (
                      <>
                        <video
                          src={item.src}
                          muted
                          loop
                          playsInline
                          autoPlay
                          preload="metadata"
                          aria-label={item.alt}
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            transition: "transform 0.5s ease",
                          }}
                          onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.08)")}
                          onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
                        />
                        <div
                          style={{
                            position: "absolute",
                            top: 12,
                            right: 12,
                            backgroundColor: "rgba(10, 10, 10, 0.85)",
                            border: "1px solid var(--fg)",
                            padding: "4px 8px",
                            fontFamily: "var(--mono)",
                            fontSize: "0.65rem",
                            color: "var(--fg)",
                            letterSpacing: "0.08em",
                          }}
                        >
                          ▶ VIDEO
                        </div>
                      </>
                    ) : (
                      <img
                        src={item.src}
                        alt={item.alt}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          transition: "transform 0.5s ease",
                        }}
                        onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.08)")}
                        onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
                      />
                    )}
                    {item.caption && (
                      <div
                        style={{
                          position: "absolute",
                          bottom: 0,
                          left: 0,
                          right: 0,
                          background: "linear-gradient(to top, rgba(0,0,0,0.92), transparent)",
                          padding: "12px",
                          fontFamily: "var(--mono)",
                          fontSize: "0.7rem",
                          color: "var(--text)",
                        }}
                      >
                        {item.caption}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Lightbox for Gallery Photo */}
      {activePhoto && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 100010,
            backgroundColor: "rgba(10, 10, 10, 0.95)",
            backdropFilter: "blur(20px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
          }}
          onClick={() => setActivePhoto(null)}
        >
          <div style={{ maxWidth: "900px", width: "100%", textAlign: "center" }} onClick={(e) => e.stopPropagation()}>
            {isVideoItem(activePhoto) ? (
              <video
                src={activePhoto.src}
                controls
                autoPlay
                playsInline
                style={{ maxWidth: "100%", maxHeight: "75vh", border: "1px solid var(--border)", backgroundColor: "#000" }}
              />
            ) : (
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                style={{ maxWidth: "100%", maxHeight: "75vh", objectFit: "contain", border: "1px solid var(--border)" }}
              />
            )}
            {activePhoto.caption && (
              <p style={{ marginTop: "14px", fontFamily: "var(--mono)", fontSize: "0.85rem", color: "var(--text)" }}>
                {activePhoto.caption}
              </p>
            )}
            <button
              onClick={() => setActivePhoto(null)}
              className="ag-btn ag-btn--ghost"
              style={{ marginTop: "16px", padding: "8px 20px" }}
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

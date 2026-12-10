import React, { useState } from "react";
import type { CertificateItem, CertificatesTexts } from "../../types/portfolio";
import { SectionHead } from "../ui/SectionHead";
import { CertificateModal } from "../ui/CertificateModal";
import { Award, ExternalLink } from "lucide-react";

interface CertificatesSectionProps {
  certificates: CertificateItem[];
  certificatesTexts?: CertificatesTexts;
}

export const CertificatesSection: React.FC<CertificatesSectionProps> = ({ certificates, certificatesTexts }) => {
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);

  if (!certificates || certificates.length === 0) return null;

  const badge = certificatesTexts?.badge || "VALIDASI & KREDIBILITAS";
  const title1 = certificatesTexts?.title1 || "SERTIFIKASI";
  const title2 = certificatesTexts?.title2 || "PROFESIONAL";

  return (
    <section id="certificates" className="ag-section">
      <div className="ag-container">
        <SectionHead
          badge={badge}
          line1={title1}
          line2={title2}
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "clamp(24px, 3vw, 36px)",
          }}
        >
          {certificates.map((cert) => (
            <div
              key={cert.id}
              style={{
                backgroundColor: "rgba(255, 255, 255, 0.02)",
                border: "1px solid var(--border)",
                overflow: "hidden",
                cursor: "pointer",
                transition: "all 0.35s ease",
                display: "flex",
                flexDirection: "column",
              }}
              onClick={() => setSelectedCert(cert)}
              onMouseOver={(e) => {
                e.currentTarget.style.borderColor = "var(--fg)";
                e.currentTarget.style.transform = "translateY(-4px)";
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.borderColor = "var(--border)";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              {/* Image Preview */}
              <div
                style={{
                  width: "100%",
                  height: "190px",
                  overflow: "hidden",
                  backgroundColor: "#000000",
                  position: "relative",
                }}
              >
                <img
                  src={cert.image}
                  alt={cert.title}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transition: "transform 0.5s ease",
                  }}
                  loading="lazy"
                />
                <div
                  style={{
                    position: "absolute",
                    top: 12,
                    right: 12,
                    backgroundColor: "rgba(10, 10, 10, 0.85)",
                    border: "1px solid var(--border)",
                    padding: "4px 8px",
                    fontFamily: "var(--mono)",
                    fontSize: "0.65rem",
                    color: "var(--fg)",
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",
                  }}
                >
                  <Award size={12} /> {cert.year}
                </div>
              </div>

              {/* Info */}
              <div style={{ padding: "20px", display: "flex", flexDirection: "column", flexGrow: 1, justifyContent: "space-between" }}>
                <div>
                  <span
                    style={{
                      fontFamily: "var(--mono)",
                      fontSize: "0.7rem",
                      color: "var(--fg)",
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                      display: "block",
                      marginBottom: "6px",
                    }}
                  >
                    {cert.issuer}
                  </span>
                  <h4
                    style={{
                      fontFamily: "var(--sans)",
                      fontSize: "1.05rem",
                      fontWeight: 700,
                      color: "var(--text)",
                      lineHeight: 1.4,
                      marginBottom: "16px",
                    }}
                  >
                    {cert.title}
                  </h4>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    fontFamily: "var(--mono)",
                    fontSize: "0.72rem",
                    color: "var(--text-dim)",
                  }}
                >
                  <span>Lihat Kredensial</span>
                  <ExternalLink size={12} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <CertificateModal
        certificate={selectedCert}
        onClose={() => setSelectedCert(null)}
      />
    </section>
  );
};

import React from "react";
import type { CertificateItem } from "../../types/portfolio";
import { X, ExternalLink } from "lucide-react";

interface CertificateModalProps {
  certificate: CertificateItem | null;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({ certificate, onClose }) => {
  if (!certificate) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 100010,
        backgroundColor: "rgba(10, 10, 10, 0.94)",
        backdropFilter: "blur(20px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "clamp(20px, 4vw, 40px)",
      }}
      onClick={onClose}
    >
      <div
        style={{
          backgroundColor: "#111111",
          border: "1px solid var(--border)",
          maxWidth: "760px",
          width: "100%",
          maxHeight: "90vh",
          overflowY: "auto",
          position: "relative",
          display: "flex",
          flexDirection: "column",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: "16px",
            right: "16px",
            background: "rgba(255, 255, 255, 0.05)",
            border: "1px solid var(--border)",
            color: "var(--text)",
            padding: "8px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 10,
          }}
          aria-label="Tutup"
        >
          <X size={20} />
        </button>

        <div style={{ width: "100%", backgroundColor: "#000000", display: "flex", justifyContent: "center" }}>
          <img
            src={certificate.image}
            alt={certificate.title}
            style={{ width: "100%", maxHeight: "500px", objectFit: "contain" }}
          />
        </div>

        <div style={{ padding: "clamp(20px, 3vw, 32px)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
            <span style={{ fontFamily: "var(--mono)", fontSize: "0.75rem", color: "var(--fg)" }}>
              {certificate.issuer}
            </span>
            <span style={{ fontFamily: "var(--mono)", fontSize: "0.75rem", color: "var(--text-dim)" }}>
              Tahun {certificate.year}
            </span>
          </div>

          <h3 style={{ fontFamily: "var(--sans)", fontSize: "1.4rem", fontWeight: 700, marginBottom: "20px" }}>
            {certificate.title}
          </h3>

          <div style={{ display: "flex", gap: "12px" }}>
            {certificate.credentialUrl && (
              <a
                href={certificate.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ag-btn ag-btn--primary"
              >
                Verifikasi Kredensial <ExternalLink size={14} />
              </a>
            )}
            <button onClick={onClose} className="ag-btn ag-btn--ghost">
              Tutup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

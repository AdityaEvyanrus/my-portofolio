import React, { useState } from "react";
import type { SocialItem, ContactTexts } from "../../types/portfolio";
import { useScrambleHover } from "../../animations/textScramble";
import { ArrowUp, Copy, Check, Send, Mail, MessageSquare } from "lucide-react";

interface FooterProps {
  email: string;
  whatsapp?: string;
  name?: string;
  location: string;
  socials: SocialItem[];
  tagline: string;
  copyrightYear: string;
  copyrightName: string;
  contactTexts?: ContactTexts;
}

export const Footer: React.FC<FooterProps> = ({
  email,
  whatsapp = "+6281234567890",
  name = "Arya Pratama",
  location,
  socials,
  tagline,
  copyrightYear,
  copyrightName,
  contactTexts,
}) => {
  const [copied, setCopied] = useState(false);
  const emailScramble = useScrambleHover(email);

  // Form state for Direct Message (Message only)
  const [message, setMessage] = useState("");
  const [formFeedback, setFormFeedback] = useState<{ text: string; isError?: boolean } | null>(null);

  // Custom text fallbacks
  const badgeText = contactTexts?.badge || "✦ HUBUNGI SAYA UNTUK PROYEK BERIKUTNYA ✦";
  const title1Text = contactTexts?.title1 || "MARI KOLABORASI";
  const title2Text = contactTexts?.title2 || "BERSAMA";
  const emailLabelText = contactTexts?.emailLabel || "Klik untuk menyalin alamat email";
  const formTitleText = contactTexts?.formTitle || "TULIS PESAN LANGSUNG";
  const formSubtitleText =
    contactTexts?.formSubtitle ||
    "Punya ide proyek atau tawaran kolaborasi? Tulis dan kirimkan pesan langsung melalui WhatsApp atau Email di bawah ini:";
  const formMessageLabel = contactTexts?.formMessageLabel || "Tulis Pesan *";
  const formPlaceholder = contactTexts?.formPlaceholder || "Ceritakan detail proyek atau pertanyaan Anda di sini...";
  const whatsappBtnText = contactTexts?.whatsappBtnText || "Kirim via WhatsApp";
  const emailBtnText = contactTexts?.emailBtnText || "Kirim via Email";
  const locationLabelText = contactTexts?.locationLabel || "Lokasi";
  const socialsLabelText = contactTexts?.socialsLabel || "Jejaring Sosial";
  const backToTopText = contactTexts?.backToTopText || "Kembali ke Atas";

  const copyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const validateForm = () => {
    if (!message.trim()) {
      setFormFeedback({ text: "Mohon tuliskan pesan yang ingin disampaikan.", isError: true });
      return false;
    }
    return true;
  };

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const cleanWa = whatsapp.replace(/\D/g, "").replace(/^0/, "62");
    const greeting = name ? `Halo ${name},\n\n` : "";
    const waUrl = `https://wa.me/${cleanWa}?text=${encodeURIComponent(greeting + message.trim())}`;
    setFormFeedback({ text: "Membuka WhatsApp untuk mengirim pesan...", isError: false });
    window.open(waUrl, "_blank");
  };

  const handleSendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const greeting = name ? `Halo ${name},\n\n` : "";
    const emailSubject = `Pesan Langsung Portofolio`;
    const emailBody = `${greeting}${message.trim()}\n\n--\nPesan dikirim via website portofolio`;
    const mailUrl = `mailto:${email}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
    setFormFeedback({ text: "Membuka aplikasi Email untuk mengirim pesan...", isError: false });
    window.location.href = mailUrl;
  };

  return (
    <footer
      id="contact"
      style={{
        position: "relative",
        overflow: "hidden",
        backgroundColor: "var(--bg)",
        borderTop: "1px solid var(--border)",
        paddingTop: "clamp(80px, 12vh, 160px)",
        paddingBottom: "clamp(40px, 6vh, 60px)",
      }}
    >
      {/* Background Animated Pulse Tracks & Scanline */}
      <div className="footer-bg" aria-hidden="true">
        <div className="footer-bg__grid">
          <div className="footer-bg__line">
            <div className="footer-bg__pulse" />
          </div>
          <div className="footer-bg__line">
            <div className="footer-bg__pulse" />
          </div>
          <div className="footer-bg__line">
            <div className="footer-bg__pulse" />
          </div>
          <div className="footer-bg__line">
            <div className="footer-bg__pulse" />
          </div>
          <div className="footer-bg__line">
            <div className="footer-bg__pulse" />
          </div>
        </div>

        <div className="footer-bg__scan" />

        {/* Ambient Floating Particles */}
        <div
          className="bg-particle"
          style={{ width: 4, height: 4, left: "20%", bottom: "-10px", animationDuration: "7s" }}
        />
        <div
          className="bg-particle"
          style={{ width: 3, height: 3, left: "50%", bottom: "-10px", animationDuration: "9s", animationDelay: "1.5s" }}
        />
        <div
          className="bg-particle"
          style={{ width: 5, height: 5, left: "80%", bottom: "-10px", animationDuration: "6s", animationDelay: "3s" }}
        />

        {/* Breathing Glow */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "radial-gradient(ellipse at 50% 80%, rgba(237, 87, 36, 0.12) 0%, transparent 60%)",
            pointerEvents: "none",
          }}
        />
      </div>

      <div className="ag-container" style={{ position: "relative", zIndex: 2 }}>
        {/* Massive Call-to-Action Headline */}
        <div style={{ textAlign: "center", marginBottom: "clamp(40px, 6vh, 60px)" }}>
          <div
            style={{
              fontFamily: "var(--mono)",
              fontSize: "0.8rem",
              color: "var(--fg)",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              marginBottom: "16px",
            }}
          >
            {badgeText}
          </div>

          <h2
            style={{
              fontFamily: "var(--sans)",
              fontSize: "clamp(2.5rem, 8vw, 6.5rem)",
              fontWeight: 800,
              lineHeight: 0.95,
              textTransform: "uppercase",
              letterSpacing: "-0.03em",
              color: "var(--text)",
            }}
          >
            {title1Text}
          </h2>
          <h2
            style={{
              fontFamily: "var(--sans)",
              fontSize: "clamp(2.5rem, 8vw, 6.5rem)",
              fontWeight: 800,
              lineHeight: 0.95,
              textTransform: "uppercase",
              letterSpacing: "-0.03em",
              WebkitTextStroke: "1.5px var(--text)",
              color: "transparent",
              marginBottom: "32px",
            }}
          >
            {title2Text}
          </h2>

          {/* Interactive Scramble Email with Click-To-Copy */}
          <div style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", gap: "8px", marginBottom: "48px" }}>
            <a
              href={`mailto:${email}`}
              onClick={copyEmail}
              onMouseEnter={emailScramble}
              style={{
                fontFamily: "var(--mono)",
                fontSize: "clamp(1.1rem, 3.5vw, 2.2rem)",
                fontWeight: 700,
                color: "var(--fg)",
                textDecoration: "none",
                letterSpacing: "0.04em",
                display: "inline-flex",
                alignItems: "center",
                gap: "12px",
                padding: "10px 20px",
                border: "1px solid rgba(237, 87, 36, 0.25)",
                backgroundColor: "rgba(237, 87, 36, 0.05)",
                transition: "all 0.3s ease",
              }}
              title="Klik untuk menyalin email"
            >
              {email}
              {copied ? <Check size={20} color="#00d084" /> : <Copy size={20} />}
            </a>
            <span style={{ fontFamily: "var(--mono)", fontSize: "0.7rem", color: "var(--text-dim)" }}>
              {copied ? "Alamat email berhasil disalin!" : emailLabelText}
            </span>
          </div>

          {/* FITUR BARU: TULIS PESAN LANGSUNG */}
          <div
            style={{
              maxWidth: "680px",
              margin: "0 auto",
              textAlign: "left",
              backgroundColor: "rgba(20, 20, 20, 0.75)",
              backdropFilter: "blur(16px)",
              WebkitBackdropFilter: "blur(16px)",
              border: "1px solid rgba(237, 87, 36, 0.3)",
              padding: "clamp(24px, 4vw, 36px)",
              position: "relative",
              boxShadow: "0 10px 40px rgba(0, 0, 0, 0.6)",
            }}
          >
            {/* Corner Decorative Accents */}
            <span style={{ position: "absolute", top: -8, left: -8, color: "var(--fg)", fontFamily: "var(--mono)" }}>+</span>
            <span style={{ position: "absolute", top: -8, right: -8, color: "var(--fg)", fontFamily: "var(--mono)" }}>+</span>
            <span style={{ position: "absolute", bottom: -8, left: -8, color: "var(--fg)", fontFamily: "var(--mono)" }}>+</span>
            <span style={{ position: "absolute", bottom: -8, right: -8, color: "var(--fg)", fontFamily: "var(--mono)" }}>+</span>

            {/* Form Header */}
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
              <MessageSquare size={20} color="var(--fg)" />
              <h3
                style={{
                  margin: 0,
                  fontFamily: "var(--sans)",
                  fontSize: "clamp(1.1rem, 2.2vw, 1.4rem)",
                  fontWeight: 800,
                  color: "var(--text)",
                  letterSpacing: "0.02em",
                  textTransform: "uppercase",
                }}
              >
                {formTitleText}
              </h3>
            </div>
            <p
              style={{
                margin: "0 0 24px 0",
                fontFamily: "var(--sans)",
                fontSize: "0.85rem",
                color: "var(--text-dim)",
                lineHeight: 1.5,
              }}
            >
              {formSubtitleText}
            </p>

            {/* Form Fields */}
            <form onSubmit={handleSendWhatsApp} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div>
                <label
                  style={{
                    display: "block",
                    fontFamily: "var(--mono)",
                    fontSize: "0.72rem",
                    color: "var(--fg)",
                    marginBottom: "6px",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                  }}
                >
                  {formMessageLabel}
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder={formPlaceholder}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  style={{
                    width: "100%",
                    boxSizing: "border-box",
                    backgroundColor: "rgba(0, 0, 0, 0.5)",
                    border: "1px solid var(--border)",
                    color: "var(--text)",
                    fontFamily: "var(--mono)",
                    fontSize: "0.85rem",
                    padding: "12px 14px",
                    outline: "none",
                    resize: "vertical",
                    transition: "border-color 0.2s ease",
                  }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = "var(--fg)")}
                  onBlur={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
                />
              </div>

              {/* Status Feedback Notification */}
              {formFeedback && (
                <div
                  style={{
                    padding: "10px 14px",
                    fontFamily: "var(--mono)",
                    fontSize: "0.78rem",
                    backgroundColor: formFeedback.isError ? "rgba(239, 68, 68, 0.1)" : "rgba(0, 208, 132, 0.1)",
                    border: `1px solid ${formFeedback.isError ? "#ef4444" : "#00d084"}`,
                    color: formFeedback.isError ? "#ef4444" : "#00d084",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  {formFeedback.isError ? "⚠" : "✓"} {formFeedback.text}
                </div>
              )}

              {/* Action Buttons: Kirim via WA & Kirim via Email */}
              <div
                style={{
                  display: "flex",
                  gap: "12px",
                  flexWrap: "wrap",
                  marginTop: "8px",
                }}
              >
                <button
                  type="submit"
                  className="ag-btn ag-btn--primary"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    cursor: "pointer",
                    padding: "12px 22px",
                    fontSize: "0.82rem",
                  }}
                >
                  <Send size={15} /> {whatsappBtnText}
                </button>

                <button
                  type="button"
                  onClick={handleSendEmail}
                  className="ag-btn ag-btn--ghost"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    cursor: "pointer",
                    padding: "12px 22px",
                    fontSize: "0.82rem",
                  }}
                >
                  <Mail size={15} /> {emailBtnText}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Metadata & Social Columns */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "30px",
            borderTop: "1px solid var(--border)",
            borderBottom: "1px solid var(--border)",
            padding: "36px 0",
            marginBottom: "40px",
          }}
        >
          {/* Location */}
          <div>
            <span
              style={{
                fontFamily: "var(--mono)",
                fontSize: "0.7rem",
                color: "var(--fg)",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                display: "block",
                marginBottom: "8px",
              }}
            >
              {locationLabelText}
            </span>
            <span style={{ fontFamily: "var(--sans)", fontSize: "1rem", color: "var(--text)" }}>{location}</span>
          </div>

          {/* Social Links */}
          <div>
            <span
              style={{
                fontFamily: "var(--mono)",
                fontSize: "0.7rem",
                color: "var(--fg)",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                display: "block",
                marginBottom: "8px",
              }}
            >
              {socialsLabelText}
            </span>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
              {Array.isArray(socials) && socials.length > 0 ? (
                socials.map((item) => (
                  <a
                    key={item.id}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      fontFamily: "var(--mono)",
                      fontSize: "0.85rem",
                      color: "var(--text)",
                      textDecoration: "none",
                      transition: "color 0.2s ease",
                    }}
                    onMouseOver={(e) => (e.currentTarget.style.color = "var(--fg)")}
                    onMouseOut={(e) => (e.currentTarget.style.color = "var(--text)")}
                  >
                    {item.name} ↗
                  </a>
                ))
              ) : (
                <span style={{ fontFamily: "var(--mono)", fontSize: "0.78rem", color: "var(--text-dim)" }}>
                  -
                </span>
              )}
            </div>
          </div>

          {/* Quick Back to Top */}
          <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center" }}>
            <button
              onClick={scrollToTop}
              style={{
                background: "rgba(255, 255, 255, 0.04)",
                border: "1px solid var(--border)",
                color: "var(--text)",
                fontFamily: "var(--mono)",
                fontSize: "0.75rem",
                padding: "10px 18px",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                cursor: "pointer",
                transition: "all 0.3s ease",
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.borderColor = "var(--fg)";
                e.currentTarget.style.color = "var(--fg)";
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.borderColor = "var(--border)";
                e.currentTarget.style.color = "var(--text)";
              }}
            >
              {backToTopText} <ArrowUp size={14} />
            </button>
          </div>
        </div>

        {/* Bottom Credits & Tagline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "12px",
            alignItems: "center",
            textAlign: "center",
          }}
        >
          <span style={{ fontFamily: "var(--sans)", fontSize: "0.85rem", color: "var(--text-dim)", maxWidth: "600px" }}>
            {tagline}
          </span>
          <span
            style={{
              fontFamily: "var(--mono)",
              fontSize: "0.7rem",
              color: "rgba(240, 236, 228, 0.3)",
              letterSpacing: "0.08em",
            }}
          >
            © {copyrightYear} {copyrightName}
          </span>
        </div>
      </div>
    </footer>
  );
};

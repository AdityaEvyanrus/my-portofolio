import type { PortfolioData } from "../types/portfolio";
import { initialPortfolioData } from "./portfolioData";

const PREVIEW_KEY = "preview_portfolio_data_v8";

export async function loadPortfolioData(): Promise<PortfolioData> {
  // Clear any old stale preview cache
  try {
    localStorage.removeItem("preview_portfolio_data_v6");
    localStorage.removeItem("preview_portfolio_data_v7");
    localStorage.removeItem("preview_portfolio_data_v8");
  } catch {
    // ignore
  }

  // 1. Coba fetch dari public/portfolio-data.json (Prioritas Utama: file fisik proyek)
  try {
    const res = await fetch(`./portfolio-data.json?t=${Date.now()}`, {
      cache: "no-store",
    });
    if (res.ok) {
      const data = await res.json();
      if (data && data.personal && data.personal.name) {
        normalizeData(data);
        return data as PortfolioData;
      }
    }
  } catch (err) {
    console.warn("Gagal memuat portfolio-data.json via fetch, menggunakan fallback data:", err);
  }

  // 2. Cek apakah ada data dari form /buat-template di localStorage (Fallback jika offline / file://)
  try {
    const saved = localStorage.getItem(PREVIEW_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && parsed.personal && parsed.personal.name) {
        normalizeData(parsed);
        return parsed as PortfolioData;
      }
    }
  } catch (err) {
    console.warn("Gagal membaca preview data dari localStorage:", err);
  }

  // 3. Fallback ke data internal
  return initialPortfolioData;
}

function normalizeData(data: PortfolioData): void {
  if (data?.personal) {
    if (data.personal.heroHeadline1 === "KREATIF &" || !data.personal.heroHeadline1) {
      data.personal.heroHeadline1 = "HAI, SAYA";
      data.personal.heroHeadline2 = "";
      data.personal.heroHeadlineAccent = data.personal.name ? data.personal.name.toUpperCase() : "ARYA PRATAMA";
    }
    if (!data.personal.quote) {
      data.personal.quote = initialPortfolioData.personal.quote;
    }
    if (!data.personal.ctaGalleryText) data.personal.ctaGalleryText = initialPortfolioData.personal.ctaGalleryText;
    if (!data.personal.ctaContactText) data.personal.ctaContactText = initialPortfolioData.personal.ctaContactText;
    if (!data.personal.scrollText) data.personal.scrollText = initialPortfolioData.personal.scrollText;
  }
  if (!data.about.badge) data.about.badge = initialPortfolioData.about.badge;
  if (!data.about.title1) data.about.title1 = initialPortfolioData.about.title1;
  if (!data.about.title2) data.about.title2 = initialPortfolioData.about.title2;
  if (!data.about.visionSubtitle) data.about.visionSubtitle = initialPortfolioData.about.visionSubtitle;
  if (!data.about.visionTitle) data.about.visionTitle = initialPortfolioData.about.visionTitle;
  if (!data.about.birthDateLabel) data.about.birthDateLabel = initialPortfolioData.about.birthDateLabel;
  if (!data.about.whatsappLabel) data.about.whatsappLabel = initialPortfolioData.about.whatsappLabel;
  if (!data.about.galleryTitle) data.about.galleryTitle = initialPortfolioData.about.galleryTitle;

  if (!data.timelineTexts) data.timelineTexts = { ...initialPortfolioData.timelineTexts };
  if (!data.servicesTexts) data.servicesTexts = { ...initialPortfolioData.servicesTexts };
  if (!data.certificatesTexts) data.certificatesTexts = { ...initialPortfolioData.certificatesTexts };
  if (!data.contactTexts) data.contactTexts = { ...initialPortfolioData.contactTexts };
  if (!data.navTexts) data.navTexts = { ...initialPortfolioData.navTexts };

  if (data?.socials) {
    if (!Array.isArray(data.socials)) {
      const legacy = data.socials as unknown as Record<string, string>;
      const items = [];
      if (legacy.instagram) items.push({ id: "soc-ig", name: "Instagram", url: legacy.instagram });
      if (legacy.linkedin) items.push({ id: "soc-li", name: "LinkedIn", url: legacy.linkedin });
      if (legacy.tiktok) items.push({ id: "soc-tt", name: "TikTok", url: legacy.tiktok });
      if (legacy.facebook) items.push({ id: "soc-fb", name: "Facebook", url: legacy.facebook });
      if (legacy.github) items.push({ id: "soc-gh", name: "GitHub", url: legacy.github });
      data.socials = items.length > 0 ? items : [...initialPortfolioData.socials];
    }
  } else {
    data.socials = [...initialPortfolioData.socials];
  }
}

export function savePreviewData(data: PortfolioData): void {
  try {
    localStorage.setItem(PREVIEW_KEY, JSON.stringify(data));
  } catch (err) {
    console.error("Gagal menyimpan preview data ke localStorage:", err);
  }
}

export function clearPreviewData(): void {
  try {
    localStorage.removeItem(PREVIEW_KEY);
  } catch (err) {
    console.error("Gagal menghapus preview data:", err);
  }
}

export function downloadPortfolioJson(data: PortfolioData): void {
  const jsonStr = JSON.stringify(data, null, 2);
  const blob = new Blob([jsonStr], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "portfolio-data.json";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

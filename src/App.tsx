import React, { useEffect, useState } from "react";
import type { PortfolioData } from "./types/portfolio";
import { initialPortfolioData } from "./data/portfolioData";
import { loadPortfolioData } from "./data/loadPortfolio";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// UI Components
import { Preloader } from "./components/ui/Preloader";
import { PageTransition } from "./components/ui/PageTransition";
import { CustomCursor } from "./components/ui/CustomCursor";
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";

// Section Components
import { Hero } from "./components/sections/Hero";
import { StatsSection } from "./components/sections/StatsSection";
import { AboutSection } from "./components/sections/AboutSection";
import { TimelineSection } from "./components/sections/TimelineSection";
import { ServicesSection } from "./components/sections/ServicesSection";
import { CertificatesSection } from "./components/sections/CertificatesSection";

// Generator Page
import { GeneratorPage } from "./generator/GeneratorPage";

gsap.registerPlugin(ScrollTrigger);

export const App: React.FC = () => {
  const [data, setData] = useState<PortfolioData>(initialPortfolioData);
  const isGeneratorRoute = () => {
    if (typeof window === "undefined") return false;
    return (
      window.location.hash === "#/buat-template" ||
      window.location.hash === "#buat-template" ||
      window.location.pathname === "/buat-template" ||
      window.location.pathname.endsWith("/buat-template")
    );
  };

  const [currentView, setCurrentView] = useState<"portfolio" | "generator">(() => {
    return isGeneratorRoute() ? "generator" : "portfolio";
  });
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [showPreloader, setShowPreloader] = useState(true);

  // Load portfolio data on initial mount
  useEffect(() => {
    loadPortfolioData().then((loaded) => {
      setData(loaded);
    });

    const handleRouteChange = () => {
      if (isGeneratorRoute()) {
        setCurrentView("generator");
      } else {
        setCurrentView("portfolio");
      }
    };

    window.addEventListener("hashchange", handleRouteChange);
    window.addEventListener("popstate", handleRouteChange);
    return () => {
      window.removeEventListener("hashchange", handleRouteChange);
      window.removeEventListener("popstate", handleRouteChange);
    };
  }, []);

  // Initialize Lenis smooth scroll
  useEffect(() => {
    if (currentView !== "portfolio") return;

    // Check prefers-reduced-motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tickerCb = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCb);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerCb);
      lenis.destroy();
    };
  }, [currentView]);

  // Navigate between portfolio and generator with curtain page transition
  const navigateTo = (view: "portfolio" | "generator") => {
    if (view === currentView) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentView(view);
      window.location.hash = view === "generator" ? "/buat-template" : "";
      window.scrollTo({ top: 0, behavior: "instant" });
    }, 450);
  };

  const handleApplyUpdatedData = (updatedData: PortfolioData) => {
    setData(updatedData);
    navigateTo("portfolio");
  };

  return (
    <div className="ag-page" style={{ position: "relative", minHeight: "100vh" }}>
      {/* Noise Texture Overlay */}
      <div className="ag-noise-overlay" aria-hidden="true" />

      {/* Preloader */}
      {showPreloader && <Preloader onComplete={() => setShowPreloader(false)} />}

      {/* 3-Panel Curtain Page Transition */}
      <PageTransition isNavigating={isTransitioning} onTransitionEnd={() => setIsTransitioning(false)} />

      {/* Custom Crosshair & Glow Cursor */}
      <CustomCursor />

      {/* VIEW 1: PORTFOLIO */}
      {currentView === "portfolio" && (
        <div id="agPage">
          {/* Fixed Navbar */}
          <Navbar
            brandName={data.meta.brandName}
            navTexts={data.navTexts}
            onNavigateToGenerator={() => navigateTo("generator")}
            isGeneratorActive={false}
          />

          {/* Main Sections */}
          <main>
            <Hero personal={data.personal} marqueeItems={data.meta.marqueeItems} />
            <StatsSection stats={data.stats} />
            <AboutSection about={data.about} personal={data.personal} gallery={data.gallery} />
            <TimelineSection
              education={data.education}
              experience={data.experience}
              timelineTexts={data.timelineTexts}
            />
            <ServicesSection
              services={data.services}
              skills={data.skills}
              languages={data.languages}
              servicesTexts={data.servicesTexts}
            />
            <CertificatesSection
              certificates={data.certificates}
              certificatesTexts={data.certificatesTexts}
            />
          </main>

          {/* Footer & Contact */}
          <Footer
            email={data.personal.email}
            whatsapp={data.personal.whatsapp}
            name={data.personal.name}
            location={data.personal.location}
            socials={data.socials}
            tagline={data.meta.tagline}
            copyrightYear={data.meta.copyrightYear}
            copyrightName={data.meta.copyrightName}
            contactTexts={data.contactTexts}
          />
        </div>
      )}

      {/* VIEW 2: DATA GENERATOR */}
      {currentView === "generator" && (
        <GeneratorPage
          initialData={data}
          onApplyAndReturn={handleApplyUpdatedData}
          onCancel={() => navigateTo("portfolio")}
        />
      )}
    </div>
  );
};

export default App;


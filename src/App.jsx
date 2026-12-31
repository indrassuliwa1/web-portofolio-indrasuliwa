import React, { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { CERTIFICATES_DATA, NAV_ITEMS, PROJECTS_DATA } from "./utils/sectionData";
import Navbar from "./components/parallax/Navbar";
import Hero from "./components/parallax/Hero";
import MarqueeBand from "./components/parallax/MarqueeBand";
import About from "./components/parallax/About";
import Skills from "./components/parallax/Skills";
import Projects from "./components/parallax/Projects";
import Process from "./components/parallax/Process";
import Experience from "./components/parallax/Experience";
import Certificates from "./components/parallax/Certificates";
import Contact from "./components/parallax/Contact";
import CertificateModal from "./components/parallax/CertificateModal";
import CertificateGalleryModal from "./components/parallax/CertificateGalleryModal";
import ProjectModal from "./components/parallax/ProjectModal";
import CursorGlow from "./components/ui/CursorGlow";
import {
  useCursorParallax,
  useScrollVelocityTracking,
  useVelocitySkew,
} from "./hooks/interactions";

gsap.registerPlugin(ScrollTrigger);

const SECTION_IDS = ["beranda", ...NAV_ITEMS.map((item) => item.id), "kontak"];

export default function App() {
  const lenisRef = useRef(null);
  const activeSectionRef = useRef("beranda");
  const navigatingRef = useRef(false);
  const navigateTimerRef = useRef(null);
  const modalOpenRef = useRef(false);

  const [activeSection, setActiveSection] = useState("beranda");
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCertId, setActiveCertId] = useState(null);
  const [activeProjectId, setActiveProjectId] = useState(null);
  const [galleryOpen, setGalleryOpen] = useState(false);

  const activeCertificate =
    CERTIFICATES_DATA.find((certificate) => certificate.id === activeCertId) || null;
  const activeProject =
    PROJECTS_DATA.find((project) => project.id === activeProjectId) || null;
  // Modal galeri & modal detail sertifikat bisa bertumpuk; ScrollTrigger cukup dijeda sekali.
  const isOverlayOpen = Boolean(activeProject || galleryOpen || activeCertificate);

  const setActiveSectionSynced = useCallback((id) => {
    if (activeSectionRef.current === id) return;
    activeSectionRef.current = id;
    setActiveSection(id);
  }, []);

  /* ---------------------------------------------------------------------- */
  /*  Interaksi cursor: parallax global, kecepatan scroll, skew teks       */
  /* ---------------------------------------------------------------------- */
  useCursorParallax();
  useScrollVelocityTracking();
  useVelocitySkew();

  /* ---------------------------------------------------------------------- */
  /*  Smooth scroll + scroll-driven parallax (GSAP ScrollTrigger & Lenis)   */
  /* ---------------------------------------------------------------------- */
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const canUseLenis = !prefersReducedMotion && !coarsePointer;

    let lenis = null;
    let lenisTick = null;
    if (canUseLenis && typeof Lenis === "function") {
      lenis = new Lenis({
        lerp: 0.09,
        smoothWheel: true,
        syncTouch: false,
      });
      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      lenisTick = (time) => lenis.raf(time * 1000);
      gsap.ticker.add(lenisTick);
      gsap.ticker.lagSmoothing(0);
    }

    ScrollTrigger.config({ ignoreMobileResize: true });

    // Mobile browsers resize the viewport while the URL bar hides/shows.
    // Ignore height-only resizes so transforms never jump mid-scroll.
    let lastWidth = window.innerWidth;
    const handleResize = () => {
      if (window.innerWidth === lastWidth) return;
      lastWidth = window.innerWidth;
      ScrollTrigger.refresh();
    };

    if (!prefersReducedMotion) {
      const ctx = gsap.context(() => {
        /* --------------------------- Scroll progress ------------------ */
        gsap.to(".scroll-progress", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.3,
          },
        });

        /* --------------------------- Hero intro ----------------------- */
        const heroIntro = gsap.timeline({
          defaults: { ease: "power3.out", duration: 1.05 },
          delay: 0.1,
        });
        heroIntro
          .fromTo(
            "[data-hero-fade]",
            { y: 22, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, stagger: 0.07, duration: 0.9 }
          )
          .fromTo(
            "[data-hero-line]",
            { yPercent: 108 },
            { yPercent: 0, stagger: 0.1, duration: 1.15, ease: "power4.out" },
            0.05
          )
          .fromTo(
            "[data-hero-card]",
            { y: 36, autoAlpha: 0, rotate: 3 },
            { y: 0, autoAlpha: 1, rotate: 0, duration: 1.15 },
            0.25
          );

        /* --------------------------- Hero parallax layers -------------- */
        gsap.utils.toArray("[data-parallax-hero] [data-parallax]").forEach((layer) => {
          const speed = parseFloat(layer.dataset.parallax || "0");
          const range = parseFloat(layer.dataset.parallaxRange || "1");
          const triggerEl = layer.closest("[data-parallax-hero]") || layer;
          const travel = (window.innerHeight + 160) * speed * range;
          gsap.fromTo(
            layer,
            { y: 0 },
            {
              y: travel,
              ease: "none",
              scrollTrigger: {
                trigger: triggerEl,
                start: "top top",
                end: "bottom top",
                scrub: true,
                invalidateOnRefresh: true,
              },
            }
          );
        });

        /* --------------------------- Generic scroll parallax ----------- */
        gsap.utils
          .toArray("[data-parallax]:not([data-parallax-hero] [data-parallax])")
          .forEach((layer) => {
            const speed = parseFloat(layer.dataset.parallax || "0");
            if (!speed) return;
            const triggerEl = layer.closest("[data-parallax-scope]") || layer;
            gsap.fromTo(
              layer,
              { yPercent: speed * -50 },
              {
                yPercent: speed * 50,
                ease: "none",
                scrollTrigger: {
                  trigger: triggerEl,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.6,
                  invalidateOnRefresh: true,
                },
              }
            );
          });

        /* --------------------------- Horizontal marquee parallax ------- */
        gsap.utils.toArray("[data-parallax-x]").forEach((layer) => {
          const distance = parseFloat(layer.dataset.parallaxX || "0");
          if (!distance) return;
          gsap.fromTo(
            layer,
            { x: -distance },
            {
              x: distance,
              ease: "none",
              scrollTrigger: {
                trigger: layer,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.8,
                invalidateOnRefresh: true,
              },
            }
          );
        });

        /* --------------------------- Section reveal -------------------- */
        gsap.utils.toArray("[data-reveal]").forEach((element) => {
          const delay = parseFloat(element.dataset.revealDelay || "0");
          gsap.fromTo(
            element,
            { y: 34, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.95,
              delay,
              ease: "power3.out",
              scrollTrigger: {
                trigger: element,
                start: "top 88%",
                once: true,
              },
            }
          );
        });

        /* --------------------------- Active section tracking ----------- */
        SECTION_IDS.forEach((id) => {
          const element = document.getElementById(id);
          if (!element) return;
          ScrollTrigger.create({
            trigger: element,
            start: "top 45%",
            end: "bottom 45%",
            onToggle: (self) => {
              if (self.isActive && !navigatingRef.current) {
                setActiveSectionSynced(id);
              }
            },
          });
        });

        /* --------------------------- Shooting star loop ---------------- */
        if (!coarsePointer) {
          const shoot = document.querySelector(".animate-shoot");
          if (shoot) {
            ScrollTrigger.create({
              trigger: shoot,
              start: "top bottom",
              end: "bottom top",
              onToggle: (self) => {
                shoot.style.animationPlayState = self.isActive ? "running" : "paused";
              },
            });
          }
        }
      });

      window.addEventListener("resize", handleResize, { passive: true });

      if (document.fonts?.ready) {
        document.fonts.ready.then(() => ScrollTrigger.refresh());
      } else {
        ScrollTrigger.refresh();
      }

      return () => {
        ctx.revert();
        window.removeEventListener("resize", handleResize);
        if (lenis) {
          if (lenisTick) gsap.ticker.remove(lenisTick);
          lenis.destroy();
          lenisRef.current = null;
        }
      };
    }

    // Reduced motion: no ScrollTrigger, still track active section quietly
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !navigatingRef.current) {
            setActiveSectionSynced(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    SECTION_IDS.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [setActiveSectionSynced]);

  /* ---------------------------------------------------------------------- */
  /*  Pause page scroll while a modal or the mobile menu is open            */
  /* ---------------------------------------------------------------------- */
  useEffect(() => {
    if (modalOpenRef.current === isOverlayOpen) return;
    modalOpenRef.current = isOverlayOpen;
    const lenis = lenisRef.current;
    if (isOverlayOpen) {
      lenis?.stop();
      document.body.style.overflow = "hidden";
    } else {
      lenis?.start();
      document.body.style.overflow = "";
    }
  }, [isOverlayOpen]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const lenis = lenisRef.current;
    lenis?.stop();
    document.body.style.overflow = "hidden";
    return () => {
      lenis?.start();
      if (!modalOpenRef.current) document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(
    () => () => {
      if (navigateTimerRef.current) clearTimeout(navigateTimerRef.current);
    },
    []
  );

  /* ---------------------------------------------------------------------- */
  /*  Navigation                                                            */
  /* ---------------------------------------------------------------------- */
  const handleNavigate = useCallback((sectionId) => {
    setMenuOpen(false);
    const target = document.getElementById(sectionId);
    if (!target) return;

    if (sectionId === activeSectionRef.current && !navigatingRef.current) {
      const lenis = lenisRef.current;
      if (sectionId === "beranda") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        lenis?.scrollTo(0, { duration: 1.1 });
      }
      return;
    }

    navigatingRef.current = true;
    activeSectionRef.current = sectionId;
    setActiveSection(sectionId);
    if (navigateTimerRef.current) clearTimeout(navigateTimerRef.current);

    const release = () => {
      navigatingRef.current = false;
    };

    const lenis = lenisRef.current;
    if (lenis) {
      lenis.scrollTo(sectionId === "beranda" ? 0 : target, {
        duration: 1.15,
        easing: (t) => 1 - Math.pow(1 - t, 4),
        onComplete: release,
      });
      navigateTimerRef.current = setTimeout(release, 1500);
    } else {
      if (sectionId === "beranda") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      navigateTimerRef.current = setTimeout(release, 900);
    }
  }, []);

  const handleOpenProject = useCallback((projectId) => {
    setActiveCertId(null);
    setActiveProjectId(projectId);
  }, []);

  const handleOpenCertificate = useCallback((certificateId) => {
    setActiveProjectId(null);
    setActiveCertId(certificateId);
  }, []);

  const handleOpenGallery = useCallback(() => {
    setActiveCertId(null);
    setGalleryOpen(true);
  }, []);

  const handleCloseGallery = useCallback(() => {
    setActiveCertId(null);
    setGalleryOpen(false);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#0D1A13] text-[#14211A]">
      {/* Indikator progres baca */}
      <div
        className="scroll-progress fixed inset-x-0 top-0 z-[60] h-[2px] bg-gradient-to-r from-[#93D486] via-[#457A4C] to-[#93D486]"
        aria-hidden="true"
      />

      {/* Navigasi utama */}
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        menuOpen={menuOpen}
        onToggleMenu={setMenuOpen}
      />

      <main>
        <Hero onNavigate={handleNavigate} />
        <MarqueeBand />
        <About />
        <Skills />
        <Projects onOpenProject={handleOpenProject} onNavigate={handleNavigate} />
        <Process />
        <Experience onNavigate={handleNavigate} />
        <Certificates
          onSelectCertificate={handleOpenCertificate}
          onOpenGallery={handleOpenGallery}
        />
        <Contact onNavigate={handleNavigate} />
      </main>

      {/* Modal & lightbox */}
      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProjectId(null)}
        onSelectProject={handleOpenProject}
      />
      <CertificateGalleryModal
        key={galleryOpen ? "gallery-open" : "gallery-closed"}
        open={galleryOpen}
        suspended={Boolean(activeCertificate)}
        onClose={handleCloseGallery}
        onSelectCertificate={handleOpenCertificate}
      />
      <CertificateModal
        certificate={activeCertificate}
        onClose={() => setActiveCertId(null)}
        onSelectCertificate={handleOpenCertificate}
      />

      {/* Tekstur kertas tipis */}
      <div className="grain" aria-hidden="true" />

      {/* Aksen cursor */}
      <CursorGlow />
    </div>
  );
}

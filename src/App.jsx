import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import LoadingCurtain from "./components/theater/LoadingCurtain";
import TheaterNavbar from "./components/theater/TheaterNavbar";
import StorySections from "./components/theater/StorySections";
import ProjectPlaybillModal from "./components/theater/ProjectPlaybillModal";
import WebGLFallbackStage from "./components/theater/WebGLFallbackStage";
import { PROJECTS_DATA, SKILL_TOTEMS } from "./utils/sectionData";

const TheaterCanvas = lazy(() => import("./components/theater/TheaterCanvas"));

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const wrapperRef = useRef(null);
  const scrollProgressRef = useRef(0);
  const lenisRef = useRef(null);

  const [stageReady, setStageReady] = useState(false);
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [selectedSkillId, setSelectedSkillId] = useState(SKILL_TOTEMS[0].id);
  const [activeProjectId, setActiveProjectId] = useState(null);
  const [contactHighlight, setContactHighlight] = useState(false);

  const activeProject =
    PROJECTS_DATA.find((p) => p.id === activeProjectId) || null;

  // Initialize Lenis Smooth Scroll + GSAP ScrollTrigger Choreography
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      syncTouch: false,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const tickerCallback = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      // Master 3D Journey Progress (0 -> 1)
      ScrollTrigger.create({
        trigger: wrapperRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
        },
      });

      // Scene Index Tracking & Gentle Editorial Reveals
      const scenes = gsap.utils.toArray(".story-scene");
      scenes.forEach((sceneEl, index) => {
        ScrollTrigger.create({
          trigger: sceneEl,
          start: "top 55%",
          end: "bottom 45%",
          onEnter: () => setActiveSceneIndex(index),
          onEnterBack: () => setActiveSceneIndex(index),
        });

        if (index > 0) {
          const cards = sceneEl.querySelectorAll(".story-reveal");
          if (cards.length > 0) {
            gsap.fromTo(
              cards,
              { y: 32, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.85,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: sceneEl,
                  start: "top 76%",
                  toggleActions: "play none none reverse",
                },
              }
            );
          }
        }
      });
    }, wrapperRef);

    // Refresh ScrollTrigger once custom editorial web fonts settle to avoid layout shift
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        ScrollTrigger.refresh();
      });
    }

    return () => {
      ctx.revert();
      gsap.ticker.remove(tickerCallback);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause smooth scrolling while Project Playbill modal is open
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (activeProjectId) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [activeProjectId]);

  const handleNavigateScene = useCallback((sceneId) => {
    const target = document.getElementById(sceneId);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { duration: 1.35 });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const handleStageReady = useCallback(() => {
    setStageReady(true);
  }, []);

  const handlePostboxInteract = useCallback(() => {
    setContactHighlight(true);
    setTimeout(() => setContactHighlight(false), 1800);
  }, []);

  return (
    <div
      ref={wrapperRef}
      className="relative min-h-screen bg-[#EFE7DA] text-[#241912] selection:bg-[#9E4B3B] selection:text-[#F6F0E6]"
    >
      {/* Artistic Theatrical Loading Curtain */}
      <LoadingCurtain stageReady={stageReady} />

      {/* Lazy-Loaded Fixed 3D Wooden Marionette & Miniature Stage World */}
      <Suspense fallback={<WebGLFallbackStage activeSceneIndex={activeSceneIndex} />}>
        <TheaterCanvas
          scrollProgressRef={scrollProgressRef}
          activeSceneIndex={activeSceneIndex}
          selectedSkillId={selectedSkillId}
          onSelectSkill={setSelectedSkillId}
          onSelectProject={setActiveProjectId}
          onPostboxInteract={handlePostboxInteract}
          onReady={handleStageReady}
        />
      </Suspense>

      {/* Soft Theatrical Vignette Overlay */}
      <div className="theater-vignette pointer-events-none fixed inset-0 z-[5]" />

      {/* Minimalist Playbill Header & Vertical Chapter Rail */}
      <TheaterNavbar
        activeSceneIndex={activeSceneIndex}
        onNavigateScene={handleNavigateScene}
      />

      {/* 6 Scroll-Driven Storytelling Scenes */}
      <StorySections
        selectedSkillId={selectedSkillId}
        onSelectSkill={setSelectedSkillId}
        onSelectProject={setActiveProjectId}
        contactHighlight={contactHighlight}
      />

      {/* Interactive 3D Project Detail Playbill Modal */}
      <ProjectPlaybillModal
        project={activeProject}
        onClose={() => setActiveProjectId(null)}
      />
    </div>
  );
}

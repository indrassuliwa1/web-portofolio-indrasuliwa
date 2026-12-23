import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import LoadingCurtain from "./components/theater/LoadingCurtain";
import TheaterNavbar from "./components/theater/TheaterNavbar";
import StorySections from "./components/theater/StorySections";
import CertificateModal from "./components/theater/CertificateModal";
import DimensionRiftOverlay from "./components/theater/DimensionRiftOverlay";
import WebGLFallbackStage from "./components/theater/WebGLFallbackStage";
import { CERTIFICATES_DATA, SKILL_TOTEMS, STORY_SCENES } from "./utils/sectionData";

const TheaterCanvas = lazy(() => import("./components/theater/TheaterCanvas"));
const ProjectsDimension = lazy(() => import("./components/theater/ProjectsDimension"));

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const wrapperRef = useRef(null);
  const sceneFloatRef = useRef(0);
  const lenisRef = useRef(null);
  const returnSceneIdRef = useRef(null);
  const transitionTimersRef = useRef([]);
  const isTransitioningRef = useRef(false);
  const suppressAutoPortalRef = useRef(false);

  const [initialLoaded, setInitialLoaded] = useState(false);
  const [activeView, setActiveView] = useState("theater"); // "theater" | "projects-dimension"
  const [dimensionProjectId, setDimensionProjectId] = useState(null);
  const [transitionMode, setTransitionMode] = useState(null); // null | "entering-dark" | "returning-warm"
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [selectedSkillId, setSelectedSkillId] = useState(SKILL_TOTEMS[0].id);
  const [activeCertId, setActiveCertId] = useState(null);
  const [contactHighlight, setContactHighlight] = useState(false);

  const activeCertificate =
    CERTIFICATES_DATA.find((c) => c.id === activeCertId) || null;

  const clearTransitionTimers = useCallback(() => {
    transitionTimersRef.current.forEach((id) => clearTimeout(id));
    transitionTimersRef.current = [];
  }, []);

  useEffect(() => () => clearTransitionTimers(), [clearTransitionTimers]);

  // Enter the Dark Dimension Projects Page
  const handleEnterProjectsDimension = useCallback(
    (projectId = null) => {
      if (isTransitioningRef.current) return;
      isTransitioningRef.current = true;
      clearTransitionTimers();
      setActiveCertId(null);
      setTransitionMode("entering-dark");

      if (lenisRef.current) {
        lenisRef.current.stop();
      }

      const t1 = setTimeout(() => {
        setDimensionProjectId(projectId);
        setActiveView("projects-dimension");
      }, 340);

      const t2 = setTimeout(() => {
        setTransitionMode(null);
        isTransitioningRef.current = false;
      }, 780);

      transitionTimersRef.current = [t1, t2];
    },
    [clearTransitionTimers]
  );

  // Return from the Dark Dimension back to the Warm Theater World (default: Scene 05 Experience)
  const handleExitProjectsDimension = useCallback(
    (targetSceneId = "scene-experience") => {
      if (isTransitioningRef.current) return;
      isTransitioningRef.current = true;
      suppressAutoPortalRef.current = true;
      clearTransitionTimers();

      const targetIdx = Math.max(
        0,
        STORY_SCENES.findIndex((s) => s.id === targetSceneId)
      );
      returnSceneIdRef.current = targetSceneId;
      setTransitionMode("returning-warm");

      const t1 = setTimeout(() => {
        sceneFloatRef.current = targetIdx;
        setActiveSceneIndex(targetIdx);
        setActiveView("theater");
      }, 340);

      const t2 = setTimeout(() => {
        setTransitionMode(null);
        isTransitioningRef.current = false;
        // Re-enable auto portal after scroll settle finishes
        const t3 = setTimeout(() => {
          suppressAutoPortalRef.current = false;
        }, 450);
        transitionTimersRef.current.push(t3);
      }, 820);

      transitionTimersRef.current = [t1, t2];
    },
    [clearTransitionTimers]
  );

  // Initialize Lenis + GSAP ScrollTrigger whenever the main Warm Theater World is active
  useEffect(() => {
    if (activeView !== "theater") return;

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
      const scenes = gsap.utils.toArray(".story-scene");
      const lastIdx = scenes.length - 1;

      scenes.forEach((sceneEl, index) => {
        ScrollTrigger.create({
          trigger: sceneEl,
          start: "top 55%",
          end: "bottom 45%",
          onEnter: () => setActiveSceneIndex(index),
          onEnterBack: () => setActiveSceneIndex(index),
        });

        // Automatic Dimensional Rift when scrolling DOWN into Scene 04 (Projects)
        if (sceneEl.id === "scene-projects") {
          ScrollTrigger.create({
            trigger: sceneEl,
            start: "top 48%",
            onEnter: () => {
              if (!suppressAutoPortalRef.current && !isTransitioningRef.current) {
                handleEnterProjectsDimension(null);
              }
            },
          });
        }

        if (index < lastIdx) {
          const isFirst = index === 0;
          const isLastSegment = index === lastIdx - 1;
          ScrollTrigger.create({
            trigger: sceneEl,
            start: isFirst ? "top top" : "top 40%",
            endTrigger: scenes[index + 1],
            end: isLastSegment ? "bottom bottom" : "top 40%",
            scrub: true,
            onUpdate: (self) => {
              if (self.isActive) {
                sceneFloatRef.current = index + self.progress;
              }
            },
          });
        }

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
                  start: "top 88%",
                  toggleActions: "play none none reverse",
                },
              }
            );
          }
        }
      });
    }, wrapperRef);

    // If returning from the Dark Dimension, land directly at the target scene (e.g. Scene 05 Experience)
    if (returnSceneIdRef.current) {
      const targetId = returnSceneIdRef.current;
      returnSceneIdRef.current = null;
      const targetIdx = Math.max(
        0,
        STORY_SCENES.findIndex((s) => s.id === targetId)
      );
      sceneFloatRef.current = targetIdx;

      requestAnimationFrame(() => {
        const el = document.getElementById(targetId);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          window.scrollTo(0, top);
          lenis.scrollTo(top, { immediate: true });
        }
        ScrollTrigger.refresh();
      });
    } else if (document.fonts?.ready) {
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
  }, [activeView, handleEnterProjectsDimension]);

  // Pause smooth scrolling while certificate modal is open
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (activeCertId) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [activeCertId]);

  const handleNavigateScene = useCallback(
    (sceneId) => {
      // Jumping to Scene 04 directly enters the Dark Dimension Projects Gallery
      if (sceneId === "scene-projects") {
        handleEnterProjectsDimension(null);
        return;
      }

      const target = document.getElementById(sceneId);
      if (!target) return;

      // Prevent Scene 04 from hijacking programmatic scroll when jumping to Scene 05/06/07
      suppressAutoPortalRef.current = true;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, {
          duration: 1.25,
          onComplete: () => {
            suppressAutoPortalRef.current = false;
          },
        });
      } else {
        target.scrollIntoView({ behavior: "smooth" });
        setTimeout(() => {
          suppressAutoPortalRef.current = false;
        }, 900);
      }
    },
    [handleEnterProjectsDimension]
  );

  const handleStageReady = useCallback(() => {
    setInitialLoaded(true);
  }, []);

  const handlePostboxInteract = useCallback(() => {
    setContactHighlight(true);
    setTimeout(() => setContactHighlight(false), 1800);
  }, []);

  const handleLayoutChange = useCallback(() => {
    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  }, []);

  return (
    <>
      {/* Initial Artistic Theatrical Loading Curtain (first visit only) */}
      <LoadingCurtain stageReady={initialLoaded} />

      {/* Dimensional Rift Transition Curtain */}
      <DimensionRiftOverlay transitionMode={transitionMode} />

      {activeView === "projects-dimension" ? (
        <Suspense fallback={<div className="min-h-screen bg-[#06070c]" />}>
          <ProjectsDimension
            initialProjectId={dimensionProjectId}
            onExitDimension={handleExitProjectsDimension}
          />
        </Suspense>
      ) : (
        <div
          ref={wrapperRef}
          className="relative min-h-screen bg-[#EFE7DA] text-[#241912] selection:bg-[#9E4B3B] selection:text-[#F6F0E6]"
        >
          {/* Lazy-Loaded Fixed 3D Wooden Marionette & Miniature Stage World */}
          <Suspense fallback={<WebGLFallbackStage activeSceneIndex={activeSceneIndex} />}>
            <TheaterCanvas
              sceneFloatRef={sceneFloatRef}
              activeSceneIndex={activeSceneIndex}
              selectedSkillId={selectedSkillId}
              onSelectSkill={setSelectedSkillId}
              onSelectProject={handleEnterProjectsDimension}
              onSelectCertificate={setActiveCertId}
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

          {/* 7 Scroll-Driven Storytelling Scenes (Morning -> Afternoon -> Dusk -> Night) */}
          <StorySections
            selectedSkillId={selectedSkillId}
            onSelectSkill={setSelectedSkillId}
            onSelectProject={handleEnterProjectsDimension}
            onSelectCertificate={setActiveCertId}
            onLayoutChange={handleLayoutChange}
            contactHighlight={contactHighlight}
          />

          {/* Interactive Certificate Gallery Lightbox Modal */}
          <CertificateModal
            certificate={activeCertificate}
            onClose={() => setActiveCertId(null)}
            onSelectCertificate={setActiveCertId}
          />
        </div>
      )}
    </>
  );
}

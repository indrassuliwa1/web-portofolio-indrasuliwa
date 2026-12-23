import React from "react";
import { PERSONAL_INFO, STORY_SCENES } from "../../utils/sectionData";

export default function TheaterNavbar({ activeSceneIndex, onNavigateScene }) {
  const currentScene = STORY_SCENES[activeSceneIndex] || STORY_SCENES[0];

  return (
    <>
      {/* Minimalist Top Editorial Header */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-30 flex items-center justify-between px-5 py-5 sm:px-10">
        <button
          onClick={() => onNavigateScene(STORY_SCENES[0].id)}
          className="pointer-events-auto group flex cursor-pointer items-center gap-3 text-left"
        >
          <span className="grid h-8 w-8 place-items-center rounded-full border border-[#4A3425]/35 bg-[#F6F0E6]/80 font-serif text-base italic text-[#241912] backdrop-blur-sm transition group-hover:border-[#4A3425]">
            I
          </span>
          <span className="hidden sm:block">
            <span className="block font-serif text-base font-semibold leading-none text-[#241912]">
              {PERSONAL_INFO.name}
            </span>
            <span className="mt-0.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-[#6B5344]">
              Act {currentScene.number} · {currentScene.label}
            </span>
          </span>
        </button>

        {/* Subtle Top Act Pill on Mobile */}
        <div className="rounded-full border border-[#4A3425]/20 bg-[#F6F0E6]/75 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#4A3425] backdrop-blur-sm sm:hidden">
          {currentScene.number} / 06 · {currentScene.label}
        </div>

        <button
          onClick={() => onNavigateScene("scene-contact")}
          className="pointer-events-auto cursor-pointer rounded-full border border-[#4A3425]/30 bg-[#F6F0E6]/80 px-4 py-1.5 font-sans text-xs font-medium text-[#241912] backdrop-blur-sm transition hover:border-[#4A3425] hover:bg-[#4A3425] hover:text-[#F6F0E6]"
        >
          Curtain Call · Contact
        </button>
      </header>

      {/* Right-Edge Vertical Playbill Chapter Rail (Desktop) */}
      <nav
        aria-label="Story Chapters"
        className="fixed right-6 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-3.5 lg:flex"
      >
        {STORY_SCENES.map((scene, idx) => {
          const isActive = idx === activeSceneIndex;
          return (
            <button
              key={scene.id}
              onClick={() => onNavigateScene(scene.id)}
              className="group flex cursor-pointer items-center gap-2.5 py-0.5 text-right"
            >
              <span
                className={`font-mono text-[10px] uppercase tracking-[0.2em] transition-all duration-300 ${
                  isActive
                    ? "translate-x-0 text-[#241912] opacity-100"
                    : "translate-x-1 text-[#7A5C46] opacity-0 group-hover:translate-x-0 group-hover:opacity-90"
                }`}
              >
                {scene.number} · {scene.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? "h-6 w-1.5 bg-[#9E4B3B]"
                    : "h-1.5 w-1.5 bg-[#4A3425]/35 group-hover:bg-[#4A3425]"
                }`}
              />
            </button>
          );
        })}
      </nav>
    </>
  );
}

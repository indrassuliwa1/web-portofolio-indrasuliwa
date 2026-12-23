import React from "react";
import { Moon, Sun } from "lucide-react";
import { NIGHT_SCENE_START, PERSONAL_INFO, STORY_SCENES } from "../../utils/sectionData";

export default function TheaterNavbar({ activeSceneIndex, onNavigateScene }) {
  const currentScene = STORY_SCENES[activeSceneIndex] || STORY_SCENES[0];
  const isNight = activeSceneIndex >= NIGHT_SCENE_START;
  const totalScenes = String(STORY_SCENES.length).padStart(2, "0");

  return (
    <>
      {/* Minimalist Top Editorial Header */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-30 flex items-center justify-between px-4 py-4 sm:px-10 sm:py-5">
        <button
          onClick={() => onNavigateScene(STORY_SCENES[0].id)}
          className="pointer-events-auto group flex cursor-pointer items-center gap-3 text-left"
        >
          <span
            className={`grid h-9 w-9 place-items-center rounded-full border font-serif text-base font-bold italic backdrop-blur-md transition ${
              isNight
                ? "border-[#F6F0E6]/35 bg-[#1B2235]/85 text-[#FAF5EC] group-hover:border-[#F6F0E6]"
                : "border-[#4A3425]/40 bg-[#FAF5EC]/90 text-[#1A110B] group-hover:border-[#1A110B]"
            }`}
          >
            I
          </span>
          <span
            className={`hidden rounded-full border px-3.5 py-1.5 backdrop-blur-md transition sm:block ${
              isNight
                ? "border-[#F6F0E6]/25 bg-[#1B2235]/80 text-[#FAF5EC]"
                : "border-[#4A3425]/25 bg-[#FAF5EC]/88 text-[#1A110B]"
            }`}
          >
            <span className="block font-serif text-base font-bold leading-none">
              {PERSONAL_INFO.name}
            </span>
            <span
              className={`mt-1 flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] ${
                isNight ? "text-[#E6C78B]" : "text-[#6B4E3B]"
              }`}
            >
              {isNight ? <Moon className="h-2.5 w-2.5" /> : <Sun className="h-2.5 w-2.5" />}
              Act {currentScene.number} · {currentScene.label} · {currentScene.time} ({currentScene.period})
            </span>
          </span>
        </button>

        {/* Mobile Act Pill */}
        <div
          className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] backdrop-blur-md transition sm:hidden ${
            isNight
              ? "border-[#F6F0E6]/30 bg-[#1B2235]/85 text-[#FAF5EC]"
              : "border-[#4A3425]/30 bg-[#FAF5EC]/90 text-[#1A110B]"
          }`}
        >
          {isNight ? <Moon className="h-3 w-3 text-[#E6C78B]" /> : <Sun className="h-3 w-3 text-[#9E4B3B]" />}
          {currentScene.number}/{totalScenes} · {currentScene.label}
        </div>

        <div className="pointer-events-auto flex items-center gap-2">
          <button
            onClick={() => onNavigateScene("scene-certificates")}
            className={`hidden cursor-pointer rounded-full border px-3.5 py-1.5 font-sans text-xs font-semibold backdrop-blur-md transition md:inline-flex ${
              isNight
                ? "border-[#F6F0E6]/30 bg-[#1B2235]/80 text-[#FAF5EC] hover:bg-[#FAF5EC] hover:text-[#1A110B]"
                : "border-[#4A3425]/35 bg-[#FAF5EC]/90 text-[#1A110B] hover:border-[#1A110B] hover:bg-[#241912] hover:text-[#FAF5EC]"
            }`}
          >
            Sertifikasi
          </button>
          <button
            onClick={() => onNavigateScene("scene-contact")}
            className={`cursor-pointer rounded-full border px-4 py-1.5 font-sans text-xs font-semibold backdrop-blur-md transition ${
              isNight
                ? "border-[#E6C78B]/50 bg-[#E6C78B] text-[#141A2A] hover:bg-[#FAF5EC]"
                : "border-[#241912] bg-[#241912] text-[#FAF5EC] hover:bg-[#4A3425]"
            }`}
          >
            Contact
          </button>
        </div>
      </header>

      {/* Mobile & Tablet Bottom Floating Chapter Dock */}
      <nav
        aria-label="Mobile Story Chapters"
        className="pointer-events-none fixed inset-x-0 bottom-3 z-30 flex justify-center px-3 lg:hidden"
      >
        <div
          className={`pointer-events-auto flex max-w-full items-center gap-1 overflow-x-auto rounded-full border p-1 shadow-lg backdrop-blur-md transition ${
            isNight
              ? "border-[#F6F0E6]/25 bg-[#1B2235]/90 text-[#FAF5EC]"
              : "border-[#4A3425]/30 bg-[#FAF5EC]/92 text-[#1A110B]"
          }`}
        >
          {STORY_SCENES.map((scene, idx) => {
            const isActive = idx === activeSceneIndex;
            return (
              <button
                key={scene.id}
                onClick={() => onNavigateScene(scene.id)}
                className={`shrink-0 cursor-pointer rounded-full px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider transition ${
                  isActive
                    ? isNight
                      ? "bg-[#E6C78B] text-[#141A2A]"
                      : "bg-[#1A110B] text-[#FAF5EC]"
                    : "opacity-70 hover:opacity-100"
                }`}
              >
                {scene.number}
                <span className="ml-1 hidden sm:inline">{scene.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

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
                className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] transition-all duration-300 ${
                  isActive
                    ? isNight
                      ? "translate-x-0 bg-[#1B2235]/90 text-[#FAF5EC] opacity-100"
                      : "translate-x-0 bg-[#FAF5EC]/90 text-[#1A110B] opacity-100 shadow-sm"
                    : isNight
                    ? "translate-x-1 text-[#E6DEC8] opacity-0 group-hover:translate-x-0 group-hover:opacity-95"
                    : "translate-x-1 text-[#4A3425] opacity-0 group-hover:translate-x-0 group-hover:opacity-95"
                }`}
              >
                {scene.number} · {scene.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? isNight
                      ? "h-6 w-1.5 bg-[#E6C78B]"
                      : "h-6 w-1.5 bg-[#9E4B3B]"
                    : isNight
                    ? "h-1.5 w-1.5 bg-[#FAF5EC]/40 group-hover:bg-[#FAF5EC]"
                    : "h-1.5 w-1.5 bg-[#4A3425]/45 group-hover:bg-[#1A110B]"
                }`}
              />
            </button>
          );
        })}
      </nav>
    </>
  );
}

"use client";

import { useState } from "react";
import PinCardCompact, {
  type PinCategory,
  type PinSummary,
} from "./PinCardCompact";
import { ReactNode } from "react";

export type TabId = "all" | "projects" | "experience" | "skills";

const TAB_CATEGORIES: Record<TabId, PinCategory[] | "all"> = {
  all: "all",
  projects: ["featured-project", "project", "patent"],
  experience: ["experience"],
  skills: ["skills", "philosophy", "evaluation", "education"],
};

export interface PinItem {
  id: string;
  category: PinCategory;
  summary: PinSummary;
  href?: string;
  content: ReactNode;
}

interface PinGridProps {
  pins: PinItem[];
  pinCountLabel: string;
}

export default function PinGrid({ pins, pinCountLabel }: PinGridProps) {
  const [activeTab, setActiveTab] = useState<TabId>("all");

  const visiblePins = pins.filter((pin) => {
    const tabCats = TAB_CATEGORIES[activeTab];
    if (tabCats === "all") return true;
    return (tabCats as PinCategory[]).includes(pin.category);
  });

  const tabs: { id: TabId; label: string }[] = [
    { id: "all", label: "All Pins" },
    { id: "projects", label: "Projects" },
    { id: "experience", label: "Experience" },
    { id: "skills", label: "Skills" },
  ];

  return (
    <>
      {/* Category tabs */}
      <section className="border-b border-gray-200 sticky top-14 bg-white z-40">
        <div className="max-w-[700px] mx-auto flex items-center justify-center gap-1 px-4 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`shrink-0 px-4 py-3.5 text-[15px] font-semibold transition-colors border-b-[3px] ${
                activeTab === tab.id
                  ? "text-gray-900 border-gray-900"
                  : "text-gray-500 border-transparent hover:text-gray-900 hover:border-gray-300"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      <div className="max-w-[1600px] mx-auto px-4 pt-5 pb-2">
        <p className="text-center text-xs font-semibold text-gray-400 tracking-wider uppercase">
          {visiblePins.length} {pinCountLabel}
        </p>
      </div>

      <section className="max-w-[1600px] mx-auto px-2 sm:px-4 pb-16">
        <div className="masonry-grid">
          {visiblePins.map((pin, i) => (
            <PinCardCompact
              key={pin.id}
              id={pin.id}
              category={pin.category}
              summary={pin.summary}
              href={pin.href}
              delay={i * 0.03}
              visible
            >
              {pin.content}
            </PinCardCompact>
          ))}
        </div>
      </section>
    </>
  );
}

"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ReactNode } from "react";
import PinModal from "./PinModal";
import Tag from "./Tag";

export type PinCategory =
  | "featured-project"
  | "project"
  | "experience"
  | "skills"
  | "education"
  | "philosophy"
  | "patent"
  | "resume"
  | "github"
  | "evaluation";

export interface PinSummary {
  categoryLabel: string;
  title: string;
  subtitle?: string;
  gradient: string;
  icon: ReactNode;
  /** Optional project/role image, e.g. /projects/codementor.jpg */
  image?: string;
  /** Tech stack tags shown on the card face */
  tags?: string[];
}

interface PinCardCompactProps {
  id: string;
  category: PinCategory;
  summary: PinSummary;
  href?: string;
  delay?: number;
  visible?: boolean;
  children: ReactNode;
}

export default function PinCardCompact({
  id,
  category,
  summary,
  href,
  delay = 0,
  visible = true,
  children,
}: PinCardCompactProps) {
  const [modalOpen, setModalOpen] = useState(false);

  if (!visible) return null;

  return (
    <>
      <motion.button
        type="button"
        onClick={() => setModalOpen(true)}
        className="group relative break-inside-avoid mb-4 rounded-[20px] overflow-hidden bg-white cursor-pointer text-left w-full border-0 p-0 shadow-sm hover:shadow-md transition-shadow aspect-[2/3] flex flex-col"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-30px" }}
        transition={{ duration: 0.35, delay, ease: "easeOut" }}
      >
        {/* Photo / image area */}
        <div
          className={`pin-visual ${summary.gradient} relative flex-1 min-h-[200px] overflow-hidden flex flex-col justify-end ${
            summary.image ? "" : "p-6 pb-5"
          }`}
        >
          {summary.image && (
            <img
              src={summary.image}
              alt=""
              className="absolute inset-0 w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
              aria-hidden
            />
          )}
          <div className={`relative z-10 ${summary.image ? "p-6 pt-24 bg-gradient-to-t from-black/70 to-transparent" : ""}`}>
            <div className="flex items-center gap-2 mb-2">
              {summary.icon}
              <span className="text-[10px] font-bold text-white/80 uppercase tracking-widest">
                {summary.categoryLabel}
              </span>
            </div>
            <h3 className="text-xl font-bold text-white leading-tight drop-shadow-sm">
              {summary.title}
            </h3>
            {summary.subtitle && (
              <p className="text-sm text-white/80 mt-0.5 drop-shadow-sm">
                {summary.subtitle}
              </p>
            )}
          </div>
        </div>
        {/* Tech stack on card face */}
        {summary.tags && summary.tags.length > 0 && (
          <div className="p-4 pt-3 bg-white border-t border-gray-100">
            <div className="flex flex-wrap gap-1.5">
              {summary.tags.map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </div>
          </div>
        )}
        <div className="absolute inset-0 rounded-[20px] bg-black/0 group-hover:bg-black/[0.04] transition-all duration-200 pointer-events-none" />
      </motion.button>

      <PinModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={summary.title}
      >
        <div className="space-y-4">
          {children}
          {href && (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#e60023] text-white text-sm font-bold rounded-full hover:bg-[#ad081b] transition-colors"
            >
              View on GitHub →
            </a>
          )}
        </div>
      </PinModal>
    </>
  );
}

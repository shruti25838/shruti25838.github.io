"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { ArrowUpRight, Share } from "lucide-react";

interface PinCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  href?: string;
  saveLabel?: string;
}

export default function PinCard({
  children,
  className = "",
  delay = 0,
  href,
  saveLabel = "Save",
}: PinCardProps) {
  return (
    <motion.div
      className={`group relative break-inside-avoid mb-4 rounded-[16px] overflow-hidden bg-white cursor-pointer ${className}`}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.35, delay, ease: "easeOut" }}
    >
      {children}

      {/* Hover overlay */}
      <div className="absolute inset-0 rounded-[16px] bg-black/0 group-hover:bg-black/[0.08] transition-all duration-200 pointer-events-none" />

      {/* Pinterest red Save button, top right */}
      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-all duration-200 z-10 translate-y-0.5 group-hover:translate-y-0">
        <button className="px-4 py-[9px] bg-[#e60023] text-white font-bold rounded-full text-[14px] leading-none hover:bg-[#ad081b] transition-colors shadow-sm">
          {saveLabel}
        </button>
      </div>

      {/* Action buttons, bottom right */}
      <div className="absolute bottom-2.5 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-all duration-200 z-10">
        {href && (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm hover:bg-gray-50 transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            <ArrowUpRight size={16} className="text-gray-800" />
          </a>
        )}
        <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm hover:bg-gray-50 transition-colors">
          <Share size={14} className="text-gray-800" />
        </button>
      </div>
    </motion.div>
  );
}

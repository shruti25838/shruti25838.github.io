"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Menu, X, Github, Linkedin } from "lucide-react";

const navLinks: { label: string; href: string; download?: string }[] = [
  { label: "Projects", href: "/#pins" },
  { label: "Experience", href: "/#pins" },
  { label: "Skills", href: "/#pins" },
  { label: "Resume", href: "/resume.pdf", download: "Shruti_Sridhar_Resume.pdf" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-[0_1px_0_0_rgba(0,0,0,0.06)]">
      <div className="flex items-center gap-2 h-14 px-3 sm:px-4">
        {/* Pinterest-style logo */}
        <Link
          href="/"
          className="shrink-0 w-8 h-8 bg-[#e60023] rounded-full flex items-center justify-center hover:bg-[#ad081b] transition-colors"
          aria-label="Home"
        >
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white">
            <path d="M7.55 23.12c-.15-1.36-.04-2.67.25-3.93L9.6 12.3c-.47-.93-.7-2.04-.7-3.31 0-3.17 1.87-4.64 4.14-4.64 1.83 0 3.21 1.01 3.21 3.21 0 2.09-1.12 4.88-1.72 7.58-.36 1.47.75 2.71 2.2 2.71 2.65 0 4.47-3.39 4.47-7.41 0-3.06-2.06-5.35-5.82-5.35-4.24 0-6.87 3.16-6.87 6.69 0 1.21.36 2.06.92 2.72.26.31.3.43.2.79l-.3 1.18c-.1.38-.4.52-.73.38-2.04-.83-2.99-3.06-2.99-5.56C5.61 5.57 9.28 2 14.33 2 18.4 2 21.5 5.07 21.5 9.16c0 4.82-2.68 8.42-6.64 8.42-1.33 0-2.58-.72-3.01-1.54l-.86 3.43c-.37 1.35-.92 2.25-1.44 3.65z" />
          </svg>
        </Link>

        {/* Home / Explore tabs */}
        <Link
          href="/"
          className="hidden sm:inline-flex px-4 py-2 text-[15px] font-semibold text-white bg-black rounded-full leading-tight"
        >
          Home
        </Link>
        <a
          href="/#pins"
          className="hidden sm:inline-flex px-4 py-2 text-[15px] font-semibold text-gray-700 hover:bg-gray-100 rounded-full leading-tight transition-colors"
        >
          Explore
        </a>

        {/* Search bar */}
        <div className="flex-1 relative">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500"
          />
          <input
            type="text"
            placeholder="Search"
            className="w-full h-12 sm:h-[48px] pl-10 pr-4 bg-[#e1e1e1] hover:bg-[#d2d2d2] focus:bg-white rounded-full text-[16px] outline-none focus:ring-[3px] focus:ring-sky-200/80 focus:shadow-sm transition-all placeholder:text-gray-500"
            readOnly
          />
        </div>

        {/* Right icons */}
        <div className="hidden sm:flex items-center">
          <a
            href="https://github.com/shruti25838"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 hover:bg-gray-100 rounded-full transition-colors"
            aria-label="GitHub"
          >
            <Github size={22} className="text-gray-500" />
          </a>
          <a
            href="https://www.linkedin.com/in/shruti-sridhar-666269296/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 hover:bg-gray-100 rounded-full transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin size={22} className="text-gray-500" />
          </a>
          {/* Avatar */}
          <div className="w-8 h-8 rounded-full bg-[#e60023] flex items-center justify-center ml-1 cursor-pointer hover:opacity-80 transition-opacity">
            <span className="text-white text-xs font-bold">SS</span>
          </div>
        </div>

        {/* Mobile menu */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="sm:hidden p-2 hover:bg-gray-100 rounded-full transition-colors"
          aria-label="Menu"
        >
          {mobileOpen ? (
            <X size={22} className="text-gray-600" />
          ) : (
            <Menu size={22} className="text-gray-600" />
          )}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="sm:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="px-4 py-3 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  {...(link.download ? { download: link.download } : {})}
                  onClick={() => setMobileOpen(false)}
                  className="block px-4 py-3 text-[15px] font-semibold text-gray-800 hover:bg-gray-100 rounded-xl transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="h-px bg-gray-100 my-2" />
              <div className="flex gap-1 px-2 pb-2">
                <a
                  href="https://github.com/shruti25838"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 hover:bg-gray-100 rounded-full"
                >
                  <Github size={20} className="text-gray-600" />
                </a>
                <a
                  href="https://www.linkedin.com/in/shruti-sridhar-666269296/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 hover:bg-gray-100 rounded-full"
                >
                  <Linkedin size={20} className="text-gray-600" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

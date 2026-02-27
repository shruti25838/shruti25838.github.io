import Navbar from "@/components/Navbar";
import PinGrid from "@/components/PinGrid";
import Avatar from "@/components/Avatar";
import ResumeLink from "@/components/ResumeLink";
import { buildPins } from "@/data/pins";
import { Github, Linkedin, Mail, MapPin, Globe } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      {/* ═══════════════════════════════════════════════════════════
          PINTEREST-STYLE PROFILE HEADER
          ═══════════════════════════════════════════════════════════ */}
      <section className="pt-16 pb-4 px-4">
        <div className="max-w-[600px] mx-auto flex flex-col items-center text-center">
          {/* Avatar: add public/avatar.jpg for your photo */}
          <Avatar />

          {/* Name */}
          <h1 className="text-[32px] font-bold text-gray-900 tracking-tight mt-1">
            Shruti Sridhar
          </h1>

          {/* Handle */}
          <p className="text-[15px] text-gray-500 mt-0.5">@shrutisridhar</p>

          {/* Bio */}
          <p className="text-[15px] text-gray-700 mt-3 leading-relaxed max-w-lg">
            Master&apos;s student in Computer Engineering at NYU. I build intelligent, user-centric systems powered by AI, with a focus on Generative AI and large language models. Full-stack apps that combine language understanding, retrieval, and reasoning.
          </p>

          {/* Location + link */}
          <div className="flex items-center gap-3 mt-2.5 text-sm text-gray-500">
            <span className="flex items-center gap-1">
              <MapPin size={13} />
              New York, NY
            </span>
            <span>·</span>
            <a
              href="https://github.com/shruti25838"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 hover:underline"
            >
              <Globe size={13} />
              github.com/shruti25838
            </a>
          </div>

          {/* Stats */}
          <div className="flex items-center gap-1 mt-3 text-[15px]">
            <span className="font-bold text-gray-900">12</span>
            <span className="text-gray-500">projects</span>
            <span className="text-gray-400 mx-1">·</span>
            <span className="font-bold text-gray-900">3</span>
            <span className="text-gray-500">roles</span>
            <span className="text-gray-400 mx-1">·</span>
            <span className="font-bold text-gray-900">9</span>
            <span className="text-gray-500">skill areas</span>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2 mt-4">
            <a
              href="https://github.com/shruti25838"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 bg-[#e9e9e9] text-gray-800 text-sm font-bold rounded-full hover:bg-[#dadada] transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/shruti-sridhar-666269296/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 bg-[#e9e9e9] text-gray-800 text-sm font-bold rounded-full hover:bg-[#dadada] transition-colors"
            >
              LinkedIn
            </a>
            <ResumeLink variant="button">Resume</ResumeLink>
          </div>
        </div>
      </section>

      {/* About Me section */}
      <section className="max-w-[700px] mx-auto px-4 py-10 border-t border-gray-100">
        <h2 className="text-xl font-bold text-gray-900 mb-4">About Me</h2>
        <div className="text-[15px] text-gray-700 leading-relaxed space-y-4">
          <p>
            I&apos;m a Master&apos;s student in Computer Engineering at NYU with a strong focus on building intelligent, user-centric systems powered by AI. My current work revolves around Generative AI and large language models.
          </p>
          <p>
            I enjoy designing full-stack applications that combine language understanding, retrieval, and reasoning to create tools that feel useful and human. I work across the stack using Python, React, and Flask, and I experiment with modern GenAI frameworks like LangChain, vector databases, and prompt engineering strategies.
          </p>
          <p>
            My goal is to develop systems that not only answer questions but also understand context, adapt to users, and scale to real-world needs. I&apos;m constantly exploring how we can push AI forward with creativity, precision, and a focus on real impact.
          </p>
        </div>
      </section>

      {/* Tabs filter pins; click a card to open full details in a modal */}
      <div id="pins" className="scroll-mt-20">
        <PinGrid pins={buildPins()} pinCountLabel="Pins" />
      </div>

      {/* ═══════════════════════════════════════════════════════════
          FOOTER
          ═══════════════════════════════════════════════════════════ */}
      <footer className="bg-white border-t border-gray-100">
        <div className="max-w-[1600px] mx-auto px-4 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-[#e60023] flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-3 h-3 fill-white">
                  <path d="M7.55 23.12c-.15-1.36-.04-2.67.25-3.93L9.6 12.3c-.47-.93-.7-2.04-.7-3.31 0-3.17 1.87-4.64 4.14-4.64 1.83 0 3.21 1.01 3.21 3.21 0 2.09-1.12 4.88-1.72 7.58-.36 1.47.75 2.71 2.2 2.71 2.65 0 4.47-3.39 4.47-7.41 0-3.06-2.06-5.35-5.82-5.35-4.24 0-6.87 3.16-6.87 6.69 0 1.21.36 2.06.92 2.72.26.31.3.43.2.79l-.3 1.18c-.1.38-.4.52-.73.38-2.04-.83-2.99-3.06-2.99-5.56C5.61 5.57 9.28 2 14.33 2 18.4 2 21.5 5.07 21.5 9.16c0 4.82-2.68 8.42-6.64 8.42-1.33 0-2.58-.72-3.01-1.54l-.86 3.43c-.37 1.35-.92 2.25-1.44 3.65z" />
                </svg>
              </div>
              <p className="text-[13px] text-gray-500">
                &copy; {new Date().getFullYear()} Shruti Sridhar
              </p>
            </div>
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/shruti25838"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <Github size={16} />
              </a>
              <a
                href="https://www.linkedin.com/in/shruti-sridhar-666269296/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <Linkedin size={16} />
              </a>
              <a
                href="mailto:shrutisridhar4@gmail.com"
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <Mail size={16} />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}

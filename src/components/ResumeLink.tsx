"use client";

import { Download } from "lucide-react";

export default function ResumeLink({
  className,
  children = "Download Resume",
  variant = "button",
}: {
  className?: string;
  children?: React.ReactNode;
  variant?: "button" | "inline";
}) {
  const handleDownload = async (e: React.MouseEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/resume.pdf");
      if (!res.ok) throw new Error("Failed to fetch");
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "Shruti_Sridhar_Resume.pdf";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch {
      window.open("/resume.pdf", "_blank");
    }
  };

  const baseClass =
    variant === "button"
      ? "px-4 py-2.5 bg-[#e60023] text-white text-sm font-bold rounded-full hover:bg-[#ad081b] transition-colors"
      : "inline-flex items-center gap-2 px-5 py-2.5 bg-[#e60023] text-white text-[14px] font-bold rounded-full hover:bg-[#ad081b] transition-colors";

  return (
    <button
      type="button"
      onClick={handleDownload}
      className={className ?? baseClass}
    >
      {variant === "inline" && <Download size={15} />}
      {children}
    </button>
  );
}

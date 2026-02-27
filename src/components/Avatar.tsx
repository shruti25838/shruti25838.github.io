"use client";

import { useState } from "react";

export default function Avatar() {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="relative w-[140px] h-[140px] rounded-full overflow-hidden bg-gradient-to-br from-[#e60023] to-[#ad081b] flex items-center justify-center mb-2 shadow-lg ring-2 ring-[#e60023] ring-offset-2">
      <img
        src="/avatar.jpg"
        alt="Shruti Sridhar"
        className="w-full h-full object-cover object-center"
        style={{ display: imgError ? "none" : "block" }}
        onError={() => setImgError(true)}
      />
      <span
        className="absolute inset-0 flex items-center justify-center text-white text-[56px] font-bold leading-none"
        style={{ display: imgError ? "flex" : "none" }}
        aria-hidden
      >
        S
      </span>
    </div>
  );
}

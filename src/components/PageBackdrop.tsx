"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { WorldMapBackdrop } from "./WorldMapBackdrop";

export function PageBackdrop() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  if (isHome) {
    return <WorldMapBackdrop fixed />;
  }

  return (
    <div
      className="fixed inset-0 -z-10 pointer-events-none overflow-hidden bg-navy-dark"
      aria-hidden="true"
    >
      {/* Subtle Architectural Gold Grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #D6AD60 1px, transparent 1px), linear-gradient(to bottom, #D6AD60 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Ambient Navy & Gold Lighting */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 42%, rgba(214,173,96,0.16) 0%, rgba(16,35,63,0.45) 45%, rgba(9,23,43,0.96) 100%)",
        }}
      />
      <div className="absolute -top-28 -right-28 w-[420px] h-[420px] rounded-full bg-gold/10 blur-3xl" />
      <div className="absolute -bottom-32 -left-28 w-[440px] h-[440px] rounded-full bg-navy-primary/90 blur-3xl" />

      {/* Centered Company Logo Watermark behind Glass UI */}
      <div className="absolute inset-0 flex items-center justify-center p-6">
        <div className="relative flex items-center justify-center">
          {/* Concentric Gold Halo Rings */}
          <div className="absolute w-[340px] h-[340px] sm:w-[490px] sm:h-[490px] lg:w-[600px] lg:h-[600px] rounded-full border border-gold/15" />
          <div className="absolute w-[390px] h-[390px] sm:w-[560px] sm:h-[560px] lg:w-[680px] lg:h-[680px] rounded-full border border-white/[0.06]" />
          <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-gold/15 blur-3xl" />

          {/* Softly Masked Official Emblem */}
          <div
            className="relative w-[300px] h-[300px] sm:w-[440px] sm:h-[440px] lg:w-[540px] lg:h-[540px] rounded-full overflow-hidden opacity-[0.32]"
            style={{
              maskImage:
                "radial-gradient(circle, rgba(0,0,0,1) 46%, rgba(0,0,0,0.58) 64%, transparent 79%)",
              WebkitMaskImage:
                "radial-gradient(circle, rgba(0,0,0,1) 46%, rgba(0,0,0,0.58) 64%, transparent 79%)",
            }}
          >
            <Image
              src="/logo.jpg"
              alt=""
              fill
              unoptimized
              sizes="(max-width: 640px) 300px, (max-width: 1024px) 440px, 540px"
              className="object-contain scale-[1.06] contrast-110"
            />
          </div>
        </div>
      </div>

      {/* Gentle Edge Vignette for Text Legibility */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 48%, rgba(9,23,43,0.02) 0%, rgba(9,23,43,0.34) 75%, rgba(9,23,43,0.6) 100%)",
        }}
      />
    </div>
  );
}

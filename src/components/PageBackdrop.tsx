"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { withBasePath } from "@/lib/basePath";
import { WorldMapBackdrop } from "./WorldMapBackdrop";

export function PageBackdrop() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  if (isHome) {
    return <WorldMapBackdrop fixed />;
  }

  return (
    <div
      className="fixed inset-0 -z-10 pointer-events-none overflow-hidden bg-gradient-to-br from-[#f7f9fc] via-[#eef3fa] to-[#e5ecf7]"
      aria-hidden="true"
    >
      {/* Subtle Architectural Grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #10233F 1px, transparent 1px), linear-gradient(to bottom, #10233F 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Ambient Light Gold & Navy Lighting */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(214,173,96,0.12) 0%, rgba(255,255,255,0.32) 45%, rgba(226,234,246,0.55) 100%)",
        }}
      />
      <div className="absolute -top-28 -right-28 w-[420px] h-[420px] rounded-full bg-gold/10 blur-3xl" />
      <div className="absolute -bottom-32 -left-28 w-[440px] h-[440px] rounded-full bg-navy-primary/[0.06] blur-3xl" />

      {/* Centered Company Logo Watermark behind Light Glass UI */}
      <div className="absolute inset-0 flex items-center justify-center p-6">
        <div className="relative flex items-center justify-center">
          {/* Concentric Gold & Navy Halo Rings */}
          <div className="absolute w-[340px] h-[340px] sm:w-[490px] sm:h-[490px] lg:w-[600px] lg:h-[600px] rounded-full border border-gold/15" />
          <div className="absolute w-[390px] h-[390px] sm:w-[560px] sm:h-[560px] lg:w-[680px] lg:h-[680px] rounded-full border border-navy-primary/[0.06]" />
          <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-gold/10 blur-3xl" />

          {/* Official Emblem with softened opacity so foreground text remains sharp */}
          <div className="relative w-[300px] h-[300px] sm:w-[440px] sm:h-[440px] lg:w-[540px] lg:h-[540px] opacity-[0.09]">
            <Image
              src={withBasePath("/logo.jpg")}
              alt=""
              fill
              unoptimized
              sizes="(max-width: 640px) 300px, (max-width: 1024px) 440px, 540px"
              className="object-contain mix-blend-multiply contrast-110"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

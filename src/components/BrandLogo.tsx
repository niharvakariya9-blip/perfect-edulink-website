import Image from "next/image";
import Link from "next/link";
import { withBasePath } from "@/lib/basePath";

interface BrandLogoProps {
  variant?: "light" | "dark";
  href?: string;
  className?: string;
}

export function BrandLogo({
  variant = "dark",
  href = "/",
  className = "",
}: BrandLogoProps) {
  const isLight = variant === "light";

  const content = (
    <span className={`inline-flex items-center gap-3 group ${className}`}>
      {/* Official Perfect Edulink Pvt. Ltd. Emblem */}
      <span
        className={`relative shrink-0 w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white p-0.5 flex items-center justify-center overflow-hidden transition-transform duration-300 group-hover:scale-[1.03] ${
          isLight
            ? "border border-gold/60 shadow-[0_2px_10px_rgba(0,0,0,0.25)]"
            : "border border-slate-200 shadow-sm"
        }`}
      >
        <Image
          src={withBasePath("/logo.jpg")}
          alt="Perfect Edulink Pvt. Ltd. Logo"
          width={44}
          height={44}
          priority
          className="w-full h-full object-contain rounded-lg"
        />
      </span>

      <span className="flex flex-col leading-none">
        <span
          className={`font-heading text-sm sm:text-lg font-extrabold tracking-[0.1em] uppercase whitespace-nowrap ${
            isLight ? "text-white" : "text-navy-primary"
          }`}
        >
          PERFECT EDULINK
        </span>
        <span className="text-[9px] sm:text-[10px] font-semibold tracking-[0.26em] uppercase text-gold mt-1">
          PVT. LTD.
        </span>
      </span>
    </span>
  );

  if (!href) return content;

  return (
    <Link
      href={href}
      aria-label="Perfect Edulink Pvt. Ltd. Home"
      className="focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-lg"
    >
      {content}
    </Link>
  );
}

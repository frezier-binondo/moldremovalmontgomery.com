import Link from "next/link";
import { SITE_CONFIG } from "@/data/site";

interface BrandLogoProps {
  inverted?: boolean;
}

export function BrandLogo({ inverted = false }: BrandLogoProps) {
  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d94e1f] rounded-lg"
    >
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-transform duration-200 group-hover:scale-105 ${
          inverted
            ? "border-emerald-400/30 bg-[#133935] text-[#ff9a62]"
            : "border-[#0d6e56]/20 bg-[#0d2825] text-[#ff9a62]"
        }`}
        aria-hidden="true"
      >
        {/* Clean Shield & Moisture-Free Emblem */}
        <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none">
          <path
            d="M16 4L6 8.2V15.5C6 21.8 10.3 26.8 16 28.5C21.7 26.8 26 21.8 26 15.5V8.2L16 4Z"
            stroke="#34d399"
            strokeWidth="2.1"
            strokeLinejoin="round"
            fill="#34d399"
            fillOpacity="0.14"
          />
          <path
            d="M11.5 16.5L14.5 19.5L20.8 13"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-tight">
        <span
          className={`text-sm font-extrabold tracking-tight sm:text-base ${
            inverted ? "text-white" : "text-[#0d2825]"
          }`}
        >
          {SITE_CONFIG.brandLogo}
        </span>
        <span
          className={`text-[11px] font-semibold uppercase tracking-[0.14em] ${
            inverted ? "text-emerald-300/90" : "text-[#0d6e56]"
          }`}
        >
          Central Alabama • River Region
        </span>
      </span>
    </Link>
  );
}

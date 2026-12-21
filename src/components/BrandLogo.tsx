import Link from "next/link";
import { SITE_CONFIG } from "@/data/site";

interface BrandLogoProps {
  inverted?: boolean;
}

export function BrandLogo({ inverted = false }: BrandLogoProps) {
  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1d4ed8]"
    >
      <span
        className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-all duration-200 group-hover:scale-105 ${
          inverted
            ? "border-sky-300/30 bg-[#142c4c] shadow-inner shadow-sky-900/40"
            : "border-[#0b192c]/15 bg-gradient-to-br from-[#0b192c] to-[#19365a] shadow-md shadow-slate-900/15"
        }`}
        aria-hidden="true"
      >
        {/* Architectural Home Roofline + Pure Airflow Wave Emblem */}
        <svg viewBox="0 0 36 36" className="h-7 w-7" fill="none">
          {/* Outer subtle frame diamond accent */}
          <path
            d="M5.5 16.5L18 6.5L30.5 16.5"
            stroke="#f59e0b"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Clean structural home walls */}
          <path
            d="M9.5 15.5V27.5H26.5V15.5"
            stroke="#ffffff"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeOpacity="0.92"
          />
          {/* Pure air / moisture-free dual waves inside the home */}
          <path
            d="M12.5 20.5C14.2 19 15.8 19 17.5 20.5C19.2 22 20.8 22 23.5 20"
            stroke="#38bdf8"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M13.5 24.3C15.1 23.1 16.5 23.1 18 24.3C19.5 25.5 21 25.5 22.8 24"
            stroke="#7dd3fc"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-tight">
        <span
          className={`text-sm font-extrabold tracking-tight sm:text-base ${
            inverted ? "text-white" : "text-[#0b192c]"
          }`}
        >
          {SITE_CONFIG.brandLogo}
        </span>
        <span
          className={`text-[10.5px] font-bold uppercase tracking-[0.16em] ${
            inverted ? "text-sky-300/90" : "text-[#0e7490]"
          }`}
        >
          Central Alabama • River Region
        </span>
      </span>
    </Link>
  );
}

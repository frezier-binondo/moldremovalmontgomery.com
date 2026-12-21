"use client";

import { PhoneCall } from "lucide-react";
import { motion } from "framer-motion";
import { SITE_CONFIG } from "@/data/site";

interface CallNowButtonProps {
  variant?: "primary" | "light" | "compact" | "sticky";
  pulse?: boolean;
  className?: string;
}

/**
 * Phone-only CTA button. ALWAYS links to tel:+17262689261 and displays
 * strictly "Call Now" without ever rendering the phone digits visibly.
 */
export function CallNowButton({
  variant = "primary",
  pulse = false,
  className = "",
}: CallNowButtonProps) {
  const styles: Record<string, string> = {
    primary:
      "inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#f59e0b] px-7 py-4 text-base font-extrabold tracking-wide text-[#0b192c] shadow-lg shadow-amber-500/25 hover:bg-[#e08a06] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f59e0b]",
    light:
      "inline-flex items-center justify-center gap-2.5 rounded-xl bg-white px-7 py-4 text-base font-bold tracking-wide text-[#0b192c] shadow-lg hover:bg-[#eef6fb] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
    compact:
      "inline-flex items-center justify-center gap-2 rounded-lg bg-[#0b192c] px-4 py-2.5 text-sm font-bold tracking-wide text-white shadow-md shadow-slate-900/15 ring-1 ring-amber-400/40 hover:bg-[#19365a]",
    sticky:
      "flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#f59e0b] px-6 py-3.5 text-base font-extrabold tracking-wide text-[#0b192c] shadow-xl shadow-amber-500/35 active:scale-[0.98]",
  };

  return (
    <motion.a
      href={SITE_CONFIG.phoneHref}
      aria-label="Call Now to speak with a local Montgomery mold removal specialist"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      className={`transition-colors ${styles[variant]} ${pulse ? "cta-pulse" : ""} ${className}`}
    >
      <PhoneCall className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span>{SITE_CONFIG.callCtaLabel}</span>
    </motion.a>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV_LINKS } from "@/data/site";
import { ALL_SERVICES } from "@/data/services";
import { ALL_LOCATIONS } from "@/data/locations";
import { BrandLogo } from "./BrandLogo";
import { CallNowButton } from "./CallNowButton";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-slate-200/90 bg-white/95 shadow-sm shadow-slate-900/[0.03] backdrop-blur-md">
        {/* Crisp top brand accent hairline */}
        <div
          className="h-1 w-full bg-gradient-to-r from-[#0b192c] via-[#0e7490] to-[#f59e0b]"
          aria-hidden="true"
        />

        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <BrandLogo />

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              const isServices = item.href === "/services";
              const isLocations = item.href === "/locations";

              if (isServices || isLocations) {
                return (
                  <div key={item.href} className="group relative">
                    <Link
                      href={item.href}
                      className={`inline-flex items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                        active
                          ? "bg-[#1d4ed8]/10 text-[#1d4ed8] underline decoration-2 underline-offset-4"
                          : "text-slate-700 hover:bg-[#eef6fb] hover:text-[#0b192c]"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" />
                    </Link>

                    <div className="pointer-events-none invisible absolute left-0 top-full pt-2 opacity-0 transition-all duration-150 group-hover:pointer-events-auto group-hover:visible group-hover:opacity-100">
                      <div className="w-72 rounded-2xl border border-slate-200 bg-white p-3 shadow-2xl shadow-slate-900/12">
                        <Link
                          href={item.href}
                          className="mb-1.5 block rounded-xl bg-[#eef6fb] px-3 py-2 text-xs font-bold uppercase tracking-wider text-[#0e7490] transition-colors hover:bg-[#0b192c] hover:text-white"
                        >
                          {isServices ? "All 9 Montgomery Services →" : "All Montgomery & Nearby Cities →"}
                        </Link>
                        <div className="grid gap-0.5">
                          {isServices
                            ? ALL_SERVICES.map((svc) => (
                                <Link
                                  key={svc.slug}
                                  href={`/services/${svc.slug}`}
                                  className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                                    pathname === `/services/${svc.slug}`
                                      ? "bg-[#1d4ed8]/10 text-[#1d4ed8] underline underline-offset-4"
                                      : "text-slate-700 hover:bg-slate-50 hover:text-[#1d4ed8]"
                                  }`}
                                >
                                  {svc.shortName}
                                </Link>
                              ))
                            : ALL_LOCATIONS.map((loc) => (
                                <Link
                                  key={loc.slug}
                                  href={`/locations/${loc.slug}`}
                                  className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                                    pathname === `/locations/${loc.slug}`
                                      ? "bg-[#1d4ed8]/10 text-[#1d4ed8] underline underline-offset-4"
                                      : "text-slate-700 hover:bg-slate-50 hover:text-[#1d4ed8]"
                                  }`}
                                >
                                  {loc.cityState} ({loc.county})
                                </Link>
                              ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                    active
                      ? "bg-[#1d4ed8]/10 text-[#1d4ed8] underline decoration-2 underline-offset-4"
                      : "text-slate-700 hover:bg-[#eef6fb] hover:text-[#0b192c]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Call Now CTA & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <CallNowButton variant="compact" />
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-800 hover:bg-slate-50 lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden border-t border-slate-200 bg-white lg:hidden"
            >
              <nav aria-label="Mobile Navigation" className="mx-auto max-w-7xl space-y-2 px-4 py-5">
                {NAV_LINKS.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`block rounded-xl px-4 py-3 text-base font-semibold ${
                        active
                          ? "bg-[#1d4ed8]/10 text-[#1d4ed8] underline decoration-2 underline-offset-4"
                          : "text-slate-800 hover:bg-slate-50"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}

                <div className="border-t border-slate-100 pt-3">
                  <p className="px-4 pb-2 text-xs font-bold uppercase tracking-wider text-[#0e7490]">
                    Core Services
                  </p>
                  <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                    {ALL_SERVICES.map((svc) => (
                      <Link
                        key={svc.slug}
                        href={`/services/${svc.slug}`}
                        onClick={() => setMobileOpen(false)}
                        className="rounded-lg px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-[#1d4ed8]"
                      >
                        {svc.shortName}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-3">
                  <p className="px-4 pb-2 text-xs font-bold uppercase tracking-wider text-[#0e7490]">
                    Nearby Markets
                  </p>
                  <div className="grid grid-cols-2 gap-1">
                    {ALL_LOCATIONS.map((loc) => (
                      <Link
                        key={loc.slug}
                        href={`/locations/${loc.slug}`}
                        onClick={() => setMobileOpen(false)}
                        className="rounded-lg px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-[#1d4ed8]"
                      >
                        {loc.cityState}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="pt-3">
                  <CallNowButton variant="sticky" />
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Sticky Bottom Phone-Only Conversion Bar */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200/90 bg-white/95 p-3 shadow-2xl backdrop-blur-md md:hidden">
        <CallNowButton variant="sticky" pulse />
      </div>
    </>
  );
}

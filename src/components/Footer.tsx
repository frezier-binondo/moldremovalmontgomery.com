import Link from "next/link";
import { MapPin, Clock, ExternalLink, ShieldCheck } from "lucide-react";
import { SITE_CONFIG, EXTERNAL_AUTHORITIES } from "@/data/site";
import { ALL_SERVICES } from "@/data/services";
import { ALL_LOCATIONS } from "@/data/locations";
import { BrandLogo } from "./BrandLogo";
import { CallNowButton } from "./CallNowButton";

export function Footer() {
  return (
    <footer className="border-t border-emerald-950/40 bg-[#071917] text-slate-200">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Column 1: Brand + Phone-Only CTA */}
          <div className="space-y-5 lg:col-span-4">
            <BrandLogo inverted />
            <p className="text-sm leading-relaxed text-slate-300">
              Connecting Montgomery, Autauga, and Elmore County homeowners, landlords, and
              commercial property managers directly with local mold inspection, testing,
              remediation, and drying specialists—by phone only, with zero slow web forms.
            </p>

            <div className="space-y-2.5 text-sm text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#ff9a62]" />
                <span>Serving Montgomery, Prattville, Millbrook, Wetumpka, Pike Road &amp; Deatsville, AL</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>{SITE_CONFIG.serviceHours}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>Source-first containment &amp; moisture verification</span>
              </div>
            </div>

            <div className="pt-2">
              <CallNowButton variant="primary" pulse />
            </div>
          </div>

          {/* Column 2: Services Silo */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-300">
              Mold Services Silo
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/services" className="body-link-on-dark">
                  All Mold Services Overview
                </Link>
              </li>
              {ALL_SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-slate-300 hover:text-[#ff9a62] hover:underline underline-offset-4 transition-colors"
                  >
                    {service.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Locations & Pages */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-300">
              Service Areas
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/locations" className="body-link-on-dark">
                  Montgomery &amp; River Region
                </Link>
              </li>
              {ALL_LOCATIONS.map((loc) => (
                <li key={loc.slug}>
                  <Link
                    href={`/locations/${loc.slug}`}
                    className="text-slate-300 hover:text-[#ff9a62] hover:underline underline-offset-4 transition-colors"
                  >
                    {loc.cityState}
                  </Link>
                </li>
              ))}
            </ul>

            <h2 className="mt-7 text-xs font-bold uppercase tracking-[0.16em] text-emerald-300">
              Resources
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <Link href="/blog" className="text-slate-300 hover:text-[#ff9a62] hover:underline underline-offset-4">
                  Mold &amp; Moisture Blog
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-slate-300 hover:text-[#ff9a62] hover:underline underline-offset-4">
                  10 Key FAQs
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-300 hover:text-[#ff9a62] hover:underline underline-offset-4">
                  Contact Us &amp; Map
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Visible Google Map */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-300">
                Montgomery, AL Service Map
              </h2>
              <a
                href={SITE_CONFIG.mapShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="body-link-on-dark inline-flex items-center gap-1 text-xs"
              >
                <span>Open Map</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            <div className="mt-4 overflow-hidden rounded-2xl border border-emerald-500/30 bg-[#0d2825] shadow-xl">
              <iframe
                title="Montgomery, AL Mold Removal Service Area Map"
                src={SITE_CONFIG.mapEmbedUrl}
                width="100%"
                height="230"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block w-full border-0"
                allowFullScreen
              />
            </div>
            <p className="mt-2.5 text-xs text-slate-400">
              Direct local coverage across Montgomery, Prattville, Millbrook, Wetumpka, Pike Road,
              and Deatsville.
            </p>
          </div>
        </div>

        {/* Authority Links & Copyright */}
        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 md:flex-row md:items-center md:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {SITE_CONFIG.brandLogo} — Montgomery, AL Mold Removal
            Information &amp; Local Specialist Matching.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={EXTERNAL_AUTHORITIES.epaMold.url}
              target="_blank"
              rel="noopener noreferrer"
              className="body-link-on-dark"
            >
              U.S. EPA Mold Guide
            </a>
            <a
              href={EXTERNAL_AUTHORITIES.cdcMold.url}
              target="_blank"
              rel="noopener noreferrer"
              className="body-link-on-dark"
            >
              CDC Mold &amp; Health
            </a>
            <a
              href={SITE_CONFIG.mapShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="body-link-on-dark"
            >
              Google Maps Location
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

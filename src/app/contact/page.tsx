import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  PhoneCall,
  MapPin,
  Clock,
  ShieldAlert,
  CheckCircle2,
  ExternalLink,
  ArrowRight,
} from "lucide-react";
import { SITE_CONFIG, CALLER_CHECKLIST, EXTERNAL_AUTHORITIES } from "@/data/site";
import { ALL_LOCATIONS } from "@/data/locations";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CallNowButton } from "@/components/CallNowButton";
import { Reveal } from "@/components/MotionPrimitives";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Contact Montgomery Mold Removal | Call Now & Map",
  description:
    "Phone-only mold removal matching in Montgomery, AL and the River Region—zero slow forms. Tap Call Now to connect with a local specialist and view our map.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Montgomery Mold Removal | Call Now & Map",
    description:
      "Speak directly with a local Montgomery, AL mold specialist. No web forms—just fast phone matching across 6 River Region cities.",
    url: "/contact",
    images: [{ url: "/images/homeowner-specialist-handshake.jpg", width: 1024, height: 1024 }],
  },
};

export default function ContactPage() {
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.domain },
        {
          "@type": "ListItem",
          position: 2,
          name: "Contact Us",
          item: `${SITE_CONFIG.domain}/contact`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      name: "Contact Montgomery Mold Removal",
      url: `${SITE_CONFIG.domain}/contact`,
    },
  ];

  return (
    <>
      <JsonLd data={schema} />

      {/* HERO */}
      <section className="bg-arch-grid bg-[#0b192c] text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:py-20 lg:px-8">
          <div className="space-y-5 lg:col-span-7">
            <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact Us" }]} onDark />
            <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/30 bg-sky-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-sky-200">
              <PhoneCall className="h-3.5 w-3.5 text-[#f59e0b]" />
              Phone-Only Service • Zero Lead Forms
            </span>
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
              Speak Directly With a Montgomery Mold Specialist
            </h1>
            <p className="text-base leading-relaxed text-slate-200 sm:text-lg">
              Water damage and mold do not wait on email queues. We operate strictly by telephone so
              homeowners, landlords, and commercial facility managers across Montgomery, Prattville,
              Millbrook, Wetumpka, Pike Road, and Deatsville get matched with local expertise right
              away.
            </p>
            <div className="pt-2">
              <CallNowButton variant="primary" pulse />
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-white/15 shadow-2xl">
              <Image
                src="/images/homeowner-specialist-handshake.jpg"
                alt="Local Montgomery mold specialist greeting a homeowner outside a residence"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* PHONE CALL GUIDANCE + VISIBLE INTERACTIVE MAP */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left: Phone-Only Info + What to Have Ready */}
          <div className="space-y-8 lg:col-span-6">
            <Reveal className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
              <h2 className="text-2xl font-extrabold text-[#0b192c]">
                Why We Answer by Phone Instead of Lead Forms
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-700">
                When you discover dark spotting on damp drywall, smell mustiness rising from a crawl
                space, or notice ceiling stains after an Alabama thunderstorm, two minutes on the
                phone accomplishes more than ten back-and-forth form emails. A live conversation lets
                us confirm your exact River Region neighborhood, understand whether you need a{" "}
                <Link href="/services/mold-inspection" className="body-link">
                  mold inspection in Montgomery
                </Link>
                , accredited{" "}
                <Link href="/services/mold-testing" className="body-link">
                  mold testing in Montgomery
                </Link>
                , or full-containment{" "}
                <Link href="/services/mold-remediation" className="body-link">
                  mold remediation in Montgomery
                </Link>
                , and match you immediately with a specialist ready to visit on site.
              </p>

              <div className="mt-6 space-y-3 border-t border-slate-100 pt-5 text-sm text-slate-700">
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#0e7490]" />
                  <div>
                    <p className="font-bold text-[#0b192c]">Dispatch Hours</p>
                    <p>{SITE_CONFIG.serviceHours}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#1d4ed8]" />
                  <div>
                    <p className="font-bold text-[#0b192c]">Primary Service Area</p>
                    <p>
                      Montgomery,{" "}
                      <Link href="/locations/prattville-al" className="body-link">
                        Prattville
                      </Link>
                      ,{" "}
                      <Link href="/locations/millbrook-al" className="body-link">
                        Millbrook
                      </Link>
                      ,{" "}
                      <Link href="/locations/wetumpka-al" className="body-link">
                        Wetumpka
                      </Link>
                      ,{" "}
                      <Link href="/locations/pike-road-al" className="body-link">
                        Pike Road
                      </Link>
                      , and{" "}
                      <Link href="/locations/deatsville-al" className="body-link">
                        Deatsville, AL
                      </Link>
                      .
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <CallNowButton variant="primary" pulse />
              </div>
            </Reveal>

            <Reveal className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
              <h2 className="text-2xl font-extrabold text-[#0b192c]">
                What to Have Ready Before You Call
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Having these five observations handy makes your phone consultation fast and accurate:
              </p>
              <ul className="mt-5 space-y-3.5">
                {CALLER_CHECKLIST.map((item) => (
                  <li key={item.title} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0e7490]" />
                    <div className="text-sm text-slate-700">
                      <strong className="text-[#0b192c]">{item.title}:</strong> {item.detail}
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="rounded-3xl border border-amber-200 bg-amber-50/70 p-6">
              <div className="flex items-start gap-3">
                <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#b45309]" />
                <div className="space-y-1.5 text-sm text-slate-800">
                  <h3 className="font-bold text-[#0b192c]">Important Health &amp; Safety Note</h3>
                  <p>
                    If you smell raw sewage, face active electrical hazards in standing floodwater,
                    or experience sudden severe breathing trouble, contact emergency or medical
                    services first. For reliable federal health information regarding indoor mold
                    exposure, consult{" "}
                    <a
                      href={EXTERNAL_AUTHORITIES.cdcMold.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="body-link inline-flex items-baseline gap-1"
                    >
                      <span>{EXTERNAL_AUTHORITIES.cdcMold.label}</span>
                      <ExternalLink className="inline h-3.5 w-3.5 translate-y-[2px]" />
                    </a>
                    .
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right: Visible Google Map & Nearby Markets */}
          <div className="space-y-8 lg:col-span-6">
            <Reveal className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-6 py-4">
                <div>
                  <h2 className="text-lg font-extrabold text-[#0b192c]">
                    Montgomery, AL Service Area Map
                  </h2>
                  <p className="text-xs text-slate-500">
                    Serving Montgomery, Autauga &amp; Elmore Counties
                  </p>
                </div>
                <a
                  href={SITE_CONFIG.mapShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="body-link inline-flex items-center gap-1 text-xs"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="w-full">
                <iframe
                  title="Montgomery, AL Mold Removal Interactive Google Map"
                  src={SITE_CONFIG.mapEmbedUrl}
                  width="100%"
                  height="430"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="block w-full border-0"
                  allowFullScreen
                />
              </div>
            </Reveal>

            <Reveal className="rounded-3xl border border-sky-900/15 bg-[#eef6fb] p-7">
              <h2 className="text-xl font-extrabold text-[#0b192c]">
                What Happens After You Tap Call Now?
              </h2>
              <ol className="mt-4 space-y-3 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0b192c] text-xs font-bold text-[#f59e0b]">
                    1
                  </span>
                  <span>
                    You share your city, affected rooms, visible signs, and recent water history in
                    a quick phone call.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0b192c] text-xs font-bold text-[#f59e0b]">
                    2
                  </span>
                  <span>
                    We match you directly with a local specialist serving your part of the River
                    Region.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0b192c] text-xs font-bold text-[#f59e0b]">
                    3
                  </span>
                  <span>
                    The specialist performs an on-site moisture assessment and gives you a clear
                    written estimate with zero obligation before any work begins.
                  </span>
                </li>
              </ol>

              <div className="mt-6 border-t border-sky-900/15 pt-5">
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#0e7490]">
                  Explore Nearby City Guides
                </h3>
                <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
                  {ALL_LOCATIONS.map((loc) => (
                    <li key={loc.slug} className="flex items-center gap-1.5">
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#1d4ed8]" />
                      <Link href={`/locations/${loc.slug}`} className="body-link">
                        {loc.cityState}
                      </Link>
                    </li>
                  ))}
                  <li className="flex items-center gap-1.5">
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#1d4ed8]" />
                    <Link href="/services/black-mold-removal" className="body-link">
                      Black Mold Removal
                    </Link>
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

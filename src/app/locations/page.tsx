import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MapPin, ArrowRight, ShieldCheck, Compass } from "lucide-react";
import {
  ALL_LOCATIONS,
  LOCATIONS_HUB_CONTENT,
  LOCATIONS_HUB_METADATA,
} from "@/data/locations";
import { ALL_SERVICES } from "@/data/services";
import { SITE_CONFIG } from "@/data/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CallNowButton } from "@/components/CallNowButton";
import { RichText } from "@/components/RichText";
import { Reveal, StaggerGrid, StaggerCard } from "@/components/MotionPrimitives";
import { CallerPrepSection } from "@/components/CallerPrepSection";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: LOCATIONS_HUB_METADATA.title,
  description: LOCATIONS_HUB_METADATA.description,
  alternates: { canonical: "/locations" },
  openGraph: {
    title: LOCATIONS_HUB_METADATA.title,
    description: LOCATIONS_HUB_METADATA.description,
    url: "/locations",
    images: [{ url: LOCATIONS_HUB_CONTENT.heroImage, width: 1200, height: 800 }],
  },
};

export default function LocationsHubPage() {
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.domain },
        {
          "@type": "ListItem",
          position: 2,
          name: "Locations",
          item: `${SITE_CONFIG.domain}/locations`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      name: SITE_CONFIG.brandLogo,
      areaServed: [
        "Montgomery, AL",
        ...ALL_LOCATIONS.map((loc) => loc.cityState),
      ],
      hasMap: SITE_CONFIG.mapShareUrl,
    },
  ];

  return (
    <>
      <JsonLd data={schema} />

      {/* HERO */}
      <section className="bg-arch-grid bg-[#0b192c] text-white">
        <div className="mx-auto max-w-5xl px-4 py-16 text-center sm:px-6 lg:py-22 lg:px-8">
          <div className="flex flex-col items-center space-y-5">
            <Breadcrumbs
              items={[{ label: "Home", href: "/" }, { label: "Locations" }]}
              onDark
              centered
            />
            <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/30 bg-sky-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-sky-200">
              <Compass className="h-3.5 w-3.5 text-[#f59e0b]" />
              Montgomery + 5 Nearby River Region Markets
            </span>
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
              {LOCATIONS_HUB_CONTENT.h1}
            </h1>
            <p className="mx-auto max-w-3xl text-base leading-relaxed text-slate-200 sm:text-lg">
              {LOCATIONS_HUB_CONTENT.heroSubtitle}
            </p>
            <div className="pt-2">
              <CallNowButton variant="primary" pulse />
            </div>
          </div>
        </div>
      </section>

      {/* 5 NEARBY MARKET CARDS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal className="mb-10 max-w-2xl space-y-2">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#0e7490]">
            5 Nearby Markets Served Daily
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight text-[#0b192c]">
            Explore Our Dedicated City Guides Around Montgomery
          </h2>
        </Reveal>

        <StaggerGrid className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ALL_LOCATIONS.map((loc) => (
            <StaggerCard
              key={loc.slug}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-xl"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={loc.heroImage}
                  alt={loc.heroImageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3.5 top-3.5 rounded-full bg-[#0b192c]/85 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-sky-200">
                  {loc.county}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#0e7490]">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>{loc.distanceFromMontgomery}</span>
                </div>
                <h3 className="mt-2 text-2xl font-extrabold text-[#0b192c]">{loc.cityState}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{loc.tagline}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {loc.neighborhoods.slice(0, 3).map((nb) => (
                    <span
                      key={nb}
                      className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700"
                    >
                      {nb}
                    </span>
                  ))}
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                  <Link href={`/locations/${loc.slug}`} className="body-link text-sm">
                    Mold Removal in {loc.cityState}
                  </Link>
                  <ArrowRight className="h-4 w-4 text-[#1d4ed8] transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </StaggerCard>
          ))}
        </StaggerGrid>
      </section>

      {/* DEEP LOCAL EDITORIAL SECTIONS (2000+ WORDS TOTAL) */}
      <section className="border-y border-slate-200/80 bg-white py-16">
        <div className="mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <Reveal className="space-y-4 lg:col-span-7">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#0e7490]">
                River Region Hydrology &amp; Climate
              </span>
              <h2 className="text-3xl font-extrabold tracking-tight text-[#0b192c]">
                {LOCATIONS_HUB_CONTENT.regionalOverviewHeading}
              </h2>
              <div className="space-y-4 text-base leading-relaxed text-slate-700">
                {LOCATIONS_HUB_CONTENT.regionalOverviewParagraphs.map((p, idx) => (
                  <RichText
                    key={idx}
                    text={p}
                    links={LOCATIONS_HUB_CONTENT.regionalOverviewLinks}
                  />
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-slate-200 shadow-lg">
                <Image
                  src={LOCATIONS_HUB_CONTENT.secondaryImage}
                  alt={LOCATIONS_HUB_CONTENT.secondaryImageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>

          <div className="grid items-start gap-12 lg:grid-cols-12">
            <Reveal className="space-y-4 lg:col-span-6">
              <h2 className="text-2xl font-extrabold text-[#0b192c] sm:text-3xl">
                {LOCATIONS_HUB_CONTENT.montgomeryNeighborhoodsHeading}
              </h2>
              <div className="space-y-4 text-base leading-relaxed text-slate-700">
                {LOCATIONS_HUB_CONTENT.montgomeryNeighborhoodsParagraphs.map((p, idx) => (
                  <RichText
                    key={idx}
                    text={p}
                    links={LOCATIONS_HUB_CONTENT.montgomeryNeighborhoodsLinks}
                  />
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1} className="space-y-4 lg:col-span-6">
              <h2 className="text-2xl font-extrabold text-[#0b192c] sm:text-3xl">
                {LOCATIONS_HUB_CONTENT.triCountyBreakdownHeading}
              </h2>
              <div className="space-y-4 text-base leading-relaxed text-slate-700">
                {LOCATIONS_HUB_CONTENT.triCountyBreakdownParagraphs.map((p, idx) => (
                  <RichText
                    key={idx}
                    text={p}
                    links={LOCATIONS_HUB_CONTENT.triCountyBreakdownLinks}
                  />
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* COUNTY WATCHLIST */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal className="mb-8 max-w-3xl space-y-2">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#0e7490]">
            Tri-County Prevention Matrix
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight text-[#0b192c]">
            {LOCATIONS_HUB_CONTENT.regionalChecklistHeading}
          </h2>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3">
          {LOCATIONS_HUB_CONTENT.regionalWatchlist.map((row) => (
            <div
              key={row.county}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex items-center gap-2 text-[#0e7490]">
                <ShieldCheck className="h-5 w-5 shrink-0" />
                <h3 className="text-lg font-extrabold text-[#0b192c]">{row.county}</h3>
              </div>
              <p className="mt-2 text-xs font-bold uppercase tracking-wider text-[#1d4ed8]">
                Primary Focus: {row.focus}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">{row.guidance}</p>
            </div>
          ))}
        </div>

        {/* LOCAL BUILDING SCENARIOS WITH FEATURED BODY IMAGE */}
        <Reveal className="mt-14 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#0e7490]">
                Neighborhood-Level Building Science
              </span>
              <h2 className="mt-2 text-2xl font-extrabold text-[#0b192c] sm:text-3xl">
                {LOCATIONS_HUB_CONTENT.localScenariosHeading}
              </h2>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-slate-700">
                {LOCATIONS_HUB_CONTENT.localScenariosParagraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-slate-200 shadow-lg">
                <Image
                  src={LOCATIONS_HUB_CONTENT.heroImage}
                  alt={LOCATIONS_HUB_CONTENT.heroImageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </Reveal>

        {/* DISPATCH & SERVICE LINKS */}
        <div className="mt-14 grid gap-10 rounded-3xl border border-slate-200 bg-white p-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <h2 className="text-2xl font-extrabold text-[#0b192c] sm:text-3xl">
              {LOCATIONS_HUB_CONTENT.countyDispatchHeading}
            </h2>
            <div className="space-y-4 text-base leading-relaxed text-slate-700">
              {LOCATIONS_HUB_CONTENT.countyDispatchParagraphs.map((p, idx) => (
                <RichText
                  key={idx}
                  text={p}
                  links={LOCATIONS_HUB_CONTENT.countyDispatchLinks}
                />
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-[#eef6fb] p-6 lg:col-span-5">
            <h3 className="text-lg font-extrabold text-[#0b192c]">
              All 9 Mold Services Available Across Every City
            </h3>
            <ul className="mt-4 grid gap-2 text-sm">
              {ALL_SERVICES.map((svc) => (
                <li key={svc.slug}>
                  <Link href={`/services/${svc.slug}`} className="body-link">
                    {svc.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CallerPrepSection cityLabel="the Montgomery River Region" />
    </>
  );
}

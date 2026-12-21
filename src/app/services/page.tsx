import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck, CheckCircle2 } from "lucide-react";
import { ALL_SERVICES, SERVICES_HUB_CONTENT, SERVICES_HUB_METADATA } from "@/data/services";
import { ALL_LOCATIONS } from "@/data/locations";
import { SITE_CONFIG } from "@/data/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CallNowButton } from "@/components/CallNowButton";
import { RichText } from "@/components/RichText";
import { Reveal, StaggerGrid, StaggerCard } from "@/components/MotionPrimitives";
import { CallerPrepSection } from "@/components/CallerPrepSection";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: SERVICES_HUB_METADATA.title,
  description: SERVICES_HUB_METADATA.description,
  alternates: { canonical: "/services" },
  openGraph: {
    title: SERVICES_HUB_METADATA.title,
    description: SERVICES_HUB_METADATA.description,
    url: "/services",
    images: [{ url: SERVICES_HUB_CONTENT.heroImage, width: 1200, height: 800 }],
  },
};

export default function ServicesHubPage() {
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.domain },
        {
          "@type": "ListItem",
          position: 2,
          name: "Services",
          item: `${SITE_CONFIG.domain}/services`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      serviceType: "Mold Removal and Remediation Services",
      provider: { "@type": "LocalBusiness", name: SITE_CONFIG.brandLogo },
      areaServed: "Montgomery, AL",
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
              items={[{ label: "Home", href: "/" }, { label: "Services" }]}
              onDark
              centered
            />
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
              {SERVICES_HUB_CONTENT.h1}
            </h1>
            <p className="mx-auto max-w-3xl text-base leading-relaxed text-slate-200 sm:text-lg">
              {SERVICES_HUB_CONTENT.heroSubtitle}
            </p>
            <div className="pt-2">
              <CallNowButton variant="primary" pulse />
            </div>
          </div>
        </div>
      </section>

      {/* INTRO EDITORIAL SILO WITH FEATURED BODY IMAGE */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <Reveal className="space-y-5 lg:col-span-7">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#0e7490]">
              Montgomery Service Pillar
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-[#0b192c]">
              {SERVICES_HUB_CONTENT.introHeading}
            </h2>
            <div className="space-y-4 text-base leading-relaxed text-slate-700">
              {SERVICES_HUB_CONTENT.introParagraphs.map((p, i) => (
                <RichText key={i} text={p} links={SERVICES_HUB_CONTENT.introLinks} />
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-slate-200 shadow-xl">
              <Image
                src={SERVICES_HUB_CONTENT.heroImage}
                alt={SERVICES_HUB_CONTENT.heroImageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ALL 9 SERVICE SUB-PAGES */}
      <section className="border-y border-slate-200/80 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10 max-w-2xl space-y-2">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#0e7490]">
              9 Dedicated Sub-Pages
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-[#0b192c]">
              Select the Exact Mold Service You Need
            </h2>
          </Reveal>

          <StaggerGrid className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {ALL_SERVICES.map((service, index) => (
              <StaggerCard
                key={service.slug}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-[#f5f7fa] shadow-sm transition-shadow hover:shadow-xl"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={service.heroImage}
                    alt={service.heroImageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-[#0b192c]/85 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-sky-200">
                    0{index + 1} • {service.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-bold text-[#0b192c]">{service.name}</h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                    {service.tagline}
                  </p>
                  <ul className="mt-4 space-y-1.5 text-xs text-slate-700">
                    {service.signs.slice(0, 2).map((sign) => (
                      <li key={sign} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0e7490]" />
                        <span>{sign}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex items-center justify-between border-t border-slate-200/80 pt-4">
                    <Link href={`/services/${service.slug}`} className="body-link text-sm">
                      View {service.shortName} Guide
                    </Link>
                    <ArrowRight className="h-4 w-4 text-[#1d4ed8] transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </StaggerCard>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* CHOOSING THE RIGHT SERVICE & STANDARDS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="space-y-5 lg:col-span-7">
            <h2 className="text-3xl font-extrabold tracking-tight text-[#0b192c]">
              {SERVICES_HUB_CONTENT.choosingHeading}
            </h2>
            <div className="space-y-4 text-base leading-relaxed text-slate-700">
              {SERVICES_HUB_CONTENT.choosingParagraphs.map((p, i) => (
                <RichText key={i} text={p} links={SERVICES_HUB_CONTENT.choosingLinks} />
              ))}
            </div>

            <div className="pt-4">
              <h3 className="text-2xl font-extrabold text-[#0b192c]">
                {SERVICES_HUB_CONTENT.standardsHeading}
              </h3>
              <div className="mt-3 space-y-4 text-base leading-relaxed text-slate-700">
                {SERVICES_HUB_CONTENT.standardsParagraphs.map((p, i) => (
                  <RichText key={i} text={p} links={SERVICES_HUB_CONTENT.standardsLinks} />
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="space-y-6 lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-slate-200 shadow-lg">
              <Image
                src="/images/before-after-mold-restoration.jpg"
                alt="Before and after mold remediation and drywall restoration in Montgomery AL"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>

            <div className="rounded-2xl border border-sky-900/15 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2 text-[#0e7490]">
                <ShieldCheck className="h-5 w-5" />
                <h3 className="text-lg font-extrabold text-[#0b192c]">
                  Services Available Across Nearby Cities
                </h3>
              </div>
              <p className="mt-2 text-sm text-slate-600">
                Every service page extends throughout Montgomery and five surrounding River Region
                communities:
              </p>
              <ul className="mt-4 space-y-2 text-sm">
                {ALL_LOCATIONS.map((loc) => (
                  <li key={loc.slug}>
                    <Link href={`/locations/${loc.slug}`} className="body-link">
                      Mold Removal &amp; Remediation in {loc.cityState}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <CallerPrepSection cityLabel="Montgomery, AL" />
    </>
  );
}

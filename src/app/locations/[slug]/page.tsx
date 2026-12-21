import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, CheckCircle2, AlertTriangle, ExternalLink, ArrowRight } from "lucide-react";
import { ALL_LOCATIONS, getLocationBySlug } from "@/data/locations";
import { SITE_CONFIG } from "@/data/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CallNowButton } from "@/components/CallNowButton";
import { RichText } from "@/components/RichText";
import { Reveal, StaggerGrid, StaggerCard } from "@/components/MotionPrimitives";
import { CallerPrepSection } from "@/components/CallerPrepSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";

export function generateStaticParams() {
  return ALL_LOCATIONS.map((loc) => ({ slug: loc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const location = getLocationBySlug(slug);
  if (!location) return {};

  return {
    title: location.metaTitle,
    description: location.metaDescription,
    alternates: { canonical: `/locations/${location.slug}` },
    openGraph: {
      title: location.metaTitle,
      description: location.metaDescription,
      url: `/locations/${location.slug}`,
      images: [{ url: location.heroImage, width: 1200, height: 800 }],
    },
  };
}

export default async function LocationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const location = getLocationBySlug(slug);
  if (!location) notFound();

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
        {
          "@type": "ListItem",
          position: 3,
          name: location.cityState,
          item: `${SITE_CONFIG.domain}/locations/${location.slug}`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: `Mold Removal in ${location.cityState}`,
      description: location.metaDescription,
      provider: { "@type": "LocalBusiness", name: SITE_CONFIG.brandLogo },
      areaServed: {
        "@type": "City",
        name: location.city,
        containedInPlace: location.county,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: location.localFaqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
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
              items={[
                { label: "Home", href: "/" },
                { label: "Locations", href: "/locations" },
                { label: location.cityState },
              ]}
              onDark
              centered
            />
            <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/30 bg-sky-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-sky-200">
              <MapPin className="h-3.5 w-3.5 text-[#f59e0b]" />
              {location.county} • ZIP {location.zipCodes.join(", ")}
            </span>
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">{location.h1}</h1>
            <p className="mx-auto max-w-3xl text-base leading-relaxed text-slate-200 sm:text-lg">
              {location.tagline}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <CallNowButton variant="primary" pulse />
              <Link
                href="/locations"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-4 text-sm font-bold text-white hover:bg-white/20"
              >
                All Service Areas
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN BODY */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-8">
            <Reveal>
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-slate-200 shadow-lg">
                <Image
                  src={location.heroImage}
                  alt={location.heroImageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover"
                />
              </div>
            </Reveal>

            <Reveal className="space-y-4">
              <h2 className="text-2xl font-extrabold text-[#0b192c] sm:text-3xl">
                {location.localClimateHeading}
              </h2>
              {location.localClimateParagraphs.map((p, idx) => (
                <p key={idx} className="text-base leading-relaxed text-slate-700">
                  {p}
                </p>
              ))}
            </Reveal>

            <Reveal className="space-y-4">
              <h2 className="text-2xl font-extrabold text-[#0b192c] sm:text-3xl">
                {location.housingProfileHeading}
              </h2>
              {location.housingProfileParagraphs.map((p, idx) => (
                <RichText
                  key={idx}
                  text={p}
                  links={location.internalLinks}
                  className="text-base leading-relaxed text-slate-700"
                />
              ))}
            </Reveal>

            {/* COMMON LOCAL ISSUES */}
            <Reveal className="space-y-4">
              <h2 className="text-2xl font-extrabold text-[#0b192c] sm:text-3xl">
                Frequent Mold &amp; Moisture Problems in {location.city}
              </h2>
              <StaggerGrid className="grid gap-4 sm:grid-cols-2">
                {location.commonIssues.map((issue) => (
                  <StaggerCard
                    key={issue.title}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                  >
                    <h3 className="text-base font-bold text-[#0b192c]">{issue.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{issue.detail}</p>
                  </StaggerCard>
                ))}
              </StaggerGrid>
            </Reveal>

            {/* WHEN TO CALL */}
            <Reveal className="rounded-3xl border border-amber-200 bg-amber-50/70 p-7">
              <div className="flex items-center gap-2.5 text-[#b45309]">
                <AlertTriangle className="h-5 w-5 shrink-0" />
                <h2 className="text-2xl font-extrabold text-[#0b192c]">
                  {location.whenToCallHeading}
                </h2>
              </div>
              <ul className="mt-4 space-y-3">
                {location.whenToCallPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-3 text-sm text-slate-800 sm:text-base">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0e7490]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* PROCESS IN CITY */}
            <Reveal className="space-y-4">
              <h2 className="text-2xl font-extrabold text-[#0b192c] sm:text-3xl">
                How Local {location.city} Mold Matching Works
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {location.processSummary.map((item, idx) => (
                  <div
                    key={item.step}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                  >
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0b192c] text-xs font-extrabold text-[#f59e0b]">
                      0{idx + 1}
                    </span>
                    <h3 className="mt-3 text-base font-bold text-[#0b192c]">{item.step}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.detail}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* CONTEXTUAL INTERNAL + EXTERNAL LINKS */}
            <Reveal className="rounded-3xl border border-sky-900/15 bg-[#eef6fb] p-7">
              <h2 className="text-xl font-extrabold text-[#0b192c]">
                Related Services &amp; Neighboring River Region Cities
              </h2>
              <p className="mt-2 text-sm text-slate-700">
                Explore core mold services serving {location.cityState} and adjacent communities:
              </p>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {location.internalLinks.map((link) => (
                  <li key={link.href} className="flex items-center gap-2 text-sm">
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#1d4ed8]" />
                    <Link href={link.href} className="body-link">
                      {link.anchor}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-6 border-t border-sky-900/15 pt-4 text-sm text-slate-700">
                {location.externalLink.context}{" "}
                <a
                  href={location.externalLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="body-link inline-flex items-baseline gap-1"
                >
                  <span>{location.externalLink.anchor}</span>
                  <ExternalLink className="inline h-3.5 w-3.5 translate-y-[2px]" />
                </a>
                .
              </div>
            </Reveal>

            {/* CITY FAQS */}
            <Reveal className="space-y-4">
              <h2 className="text-2xl font-extrabold text-[#0b192c] sm:text-3xl">
                {location.cityState} Mold Removal FAQs
              </h2>
              <FaqAccordion items={location.localFaqs} />
            </Reveal>
          </div>

          {/* SIDEBAR */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="sticky top-24 space-y-6">
              <div className="rounded-3xl bg-[#0b192c] p-7 text-white shadow-xl">
                <span className="text-xs font-bold uppercase tracking-wider text-sky-300">
                  {location.county} Dispatch
                </span>
                <h3 className="mt-2 text-2xl font-extrabold">
                  Need Mold Help in {location.cityState}?
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Skip online forms. Tap Call Now to connect with a local specialist serving{" "}
                  {location.city} and nearby neighborhoods.
                </p>
                <div className="mt-5">
                  <CallNowButton variant="primary" pulse className="w-full" />
                </div>
              </div>

              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-slate-200 shadow-md">
                <Image
                  src={location.secondaryImage}
                  alt={location.secondaryImageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="text-base font-extrabold text-[#0b192c]">
                  {location.city} Neighborhoods Served
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {location.neighborhoods.map((nb) => (
                    <span
                      key={nb}
                      className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700"
                    >
                      {nb}
                    </span>
                  ))}
                </div>
                <p className="mt-4 text-xs text-slate-500">
                  Location reference: {location.distanceFromMontgomery}
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <CallerPrepSection cityLabel={location.cityState} />
    </>
  );
}

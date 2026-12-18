import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, AlertTriangle, ExternalLink, ArrowRight } from "lucide-react";
import { ALL_SERVICES, getServiceBySlug } from "@/data/services";
import { SITE_CONFIG } from "@/data/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CallNowButton } from "@/components/CallNowButton";
import { Reveal, StaggerGrid, StaggerCard } from "@/components/MotionPrimitives";
import { CallerPrepSection } from "@/components/CallerPrepSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";

export function generateStaticParams() {
  return ALL_SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      url: `/services/${service.slug}`,
      images: [{ url: service.heroImage, width: 1200, height: 800 }],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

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
        {
          "@type": "ListItem",
          position: 3,
          name: service.shortName,
          item: `${SITE_CONFIG.domain}/services/${service.slug}`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.name,
      description: service.metaDescription,
      provider: { "@type": "LocalBusiness", name: SITE_CONFIG.brandLogo },
      areaServed: "Montgomery, AL",
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: service.faqs.map((faq) => ({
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
      <section className="bg-[#071917] text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:py-20 lg:px-8">
          <div className="space-y-5 lg:col-span-7">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Services", href: "/services" },
                { label: service.shortName },
              ]}
              onDark
            />
            <span className="inline-block rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-emerald-200">
              {service.category} • Montgomery, AL
            </span>
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">{service.h1}</h1>
            <p className="text-base leading-relaxed text-slate-200 sm:text-lg">{service.tagline}</p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <CallNowButton variant="primary" pulse />
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-4 text-sm font-bold text-white hover:bg-white/20"
              >
                All 9 Services
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-white/15 shadow-2xl">
              <Image
                src={service.heroImage}
                alt={service.heroImageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* OVERVIEW & PROBLEM */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-8">
            <Reveal className="space-y-4">
              <h2 className="text-2xl font-extrabold text-[#0d2825] sm:text-3xl">
                Understanding {service.shortName} in Montgomery
              </h2>
              {service.introParagraphs.map((p, idx) => (
                <p key={idx} className="text-base leading-relaxed text-slate-700">
                  {p}
                </p>
              ))}
            </Reveal>

            <Reveal className="space-y-4">
              <h2 className="text-2xl font-extrabold text-[#0d2825] sm:text-3xl">
                {service.problemHeading}
              </h2>
              {service.problemParagraphs.map((p, idx) => (
                <p key={idx} className="text-base leading-relaxed text-slate-700">
                  {p}
                </p>
              ))}
            </Reveal>

            {/* WARNING SIGNS */}
            <Reveal className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <h2 className="text-2xl font-extrabold text-[#0d2825]">
                Signs You Need {service.shortName} in Montgomery
              </h2>
              <ul className="mt-5 space-y-3">
                {service.signs.map((sign) => (
                  <li key={sign} className="flex items-start gap-3 text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0d6e56]" />
                    <span className="text-sm sm:text-base">{sign}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* WHEN PROFESSIONAL HELP IS NEEDED */}
            <Reveal className="rounded-3xl border border-amber-200 bg-amber-50/70 p-7">
              <div className="flex items-center gap-2.5 text-[#b63b12]">
                <AlertTriangle className="h-5 w-5 shrink-0" />
                <h2 className="text-2xl font-extrabold text-[#0d2825]">
                  {service.whenProNeededHeading}
                </h2>
              </div>
              <ul className="mt-5 space-y-3">
                {service.whenProNeeded.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-slate-800">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#d94e1f]" />
                    <span className="text-sm leading-relaxed sm:text-base">{point}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* 6-STEP PROTOCOL */}
            <Reveal className="space-y-5">
              <h2 className="text-2xl font-extrabold text-[#0d2825] sm:text-3xl">
                Our Six-Step {service.shortName} Process
              </h2>
              <StaggerGrid className="grid gap-4 sm:grid-cols-2">
                {service.processSteps.map((step, i) => (
                  <StaggerCard
                    key={step.title}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                  >
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0d2825] text-xs font-extrabold text-[#ff9a62]">
                      0{i + 1}
                    </span>
                    <h3 className="mt-3 text-base font-bold text-[#0d2825]">{step.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{step.detail}</p>
                  </StaggerCard>
                ))}
              </StaggerGrid>
            </Reveal>

            {/* CAUSES & COST */}
            <Reveal className="space-y-4">
              <h2 className="text-2xl font-extrabold text-[#0d2825] sm:text-3xl">
                {service.causesHeading}
              </h2>
              {service.causesParagraphs.map((p, idx) => (
                <p key={idx} className="text-base leading-relaxed text-slate-700">
                  {p}
                </p>
              ))}
            </Reveal>

            <Reveal className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <h2 className="text-2xl font-extrabold text-[#0d2825]">
                What Affects {service.shortName} Pricing
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Accurate quotes require an on-site moisture evaluation. Local specialists calculate
                written scopes based on:
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-700 sm:text-base">
                {service.costFactors.map((factor) => (
                  <li key={factor} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0d6e56]" />
                    <span>{factor}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* CONTEXTUAL INTERNAL + EXTERNAL LINKS BLOCK */}
            <Reveal className="rounded-3xl border border-emerald-900/15 bg-[#effaf6] p-7">
              <h2 className="text-xl font-extrabold text-[#0d2825]">
                Related Montgomery Mold Services &amp; Nearby Service Areas
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                Mold issues rarely stay isolated to a single room or symptom. Explore closely
                related Montgomery services and neighboring River Region city pages:
              </p>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {service.internalLinks.map((link) => (
                  <li key={link.href} className="flex items-center gap-2 text-sm">
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#d94e1f]" />
                    <Link href={link.href} className="body-link">
                      {link.anchor}
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-6 border-t border-emerald-900/15 pt-4 text-sm text-slate-700">
                {service.externalLink.context}{" "}
                <a
                  href={service.externalLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="body-link inline-flex items-baseline gap-1"
                >
                  <span>{service.externalLink.anchor}</span>
                  <ExternalLink className="inline h-3.5 w-3.5 translate-y-[2px]" />
                </a>
                .
              </div>
            </Reveal>

            {/* FAQS */}
            <Reveal className="space-y-4">
              <h2 className="text-2xl font-extrabold text-[#0d2825] sm:text-3xl">
                {service.shortName} Frequently Asked Questions
              </h2>
              <FaqAccordion items={service.faqs} />
            </Reveal>
          </div>

          {/* STICKY SIDEBAR */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="sticky top-24 space-y-6">
              <div className="overflow-hidden rounded-3xl bg-[#0d2825] p-7 text-white shadow-xl">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                  Direct Phone Dispatch
                </span>
                <h3 className="mt-2 text-2xl font-extrabold">
                  Speak With a Montgomery Specialist Now
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  No web forms or waiting days for email quotes. Tap Call Now to describe what you
                  see and schedule an on-site moisture evaluation.
                </p>
                <div className="mt-5">
                  <CallNowButton variant="primary" pulse className="w-full" />
                </div>
              </div>

              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-slate-200 shadow-md">
                <Image
                  src={service.secondaryImage}
                  alt={service.secondaryImageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="text-base font-extrabold text-[#0d2825]">
                  All 9 Montgomery Mold Services
                </h3>
                <ul className="mt-4 space-y-2 text-sm">
                  {ALL_SERVICES.map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={`/services/${item.slug}`}
                        className={
                          item.slug === service.slug
                            ? "font-bold text-[#0d6e56] underline underline-offset-4"
                            : "body-link"
                        }
                      >
                        {item.shortName}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <CallerPrepSection cityLabel="Montgomery, AL" />
    </>
  );
}

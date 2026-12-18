import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  AlertCircle,
  MapPin,
  ArrowRight,
  CheckCircle2,
  Droplets,
  Microscope,
  Building2,
} from "lucide-react";
import { HOME_CONTENT, HOME_METADATA } from "@/data/home";
import { ALL_SERVICES } from "@/data/services";
import { ALL_LOCATIONS } from "@/data/locations";
import { BLOG_POSTS } from "@/data/blog";
import { SITE_CONFIG, EXTERNAL_AUTHORITIES } from "@/data/site";
import { CallNowButton } from "@/components/CallNowButton";
import { RichText } from "@/components/RichText";
import { Reveal, StaggerGrid, StaggerCard } from "@/components/MotionPrimitives";
import { CallerPrepSection } from "@/components/CallerPrepSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: HOME_METADATA.title,
  description: HOME_METADATA.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: HOME_METADATA.title,
    description: HOME_METADATA.description,
    url: "/",
    images: [{ url: "/images/mold-crew-arrival-home.jpg", width: 1200, height: 900 }],
  },
};

export default function HomePage() {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      name: SITE_CONFIG.brandLogo,
      description: HOME_METADATA.description,
      url: SITE_CONFIG.domain,
      areaServed: [
        "Montgomery, AL",
        "Prattville, AL",
        "Millbrook, AL",
        "Wetumpka, AL",
        "Pike Road, AL",
        "Deatsville, AL",
      ],
      hasMap: SITE_CONFIG.mapShareUrl,
      image: `${SITE_CONFIG.domain}/images/mold-crew-arrival-home.jpg`,
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: SITE_CONFIG.brandLogo,
      url: SITE_CONFIG.domain,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: HOME_CONTENT.homeFaqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ];

  return (
    <>
      <JsonLd data={structuredData} />

      {/* HERO SECTION WITH VISIBLE FULL-BLEED BACKGROUND IMAGE */}
      <section className="relative overflow-hidden bg-[#071917] text-white">
        <Image
          src={HOME_CONTENT.hero.backgroundImage}
          alt={HOME_CONTENT.hero.backgroundImageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-60"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#071917]/88 via-[#071917]/60 to-[#071917]/35"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071917]/80 via-transparent to-[#071917]/35"
          aria-hidden="true"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:py-24 lg:px-8">
          <div className="space-y-6 lg:col-span-7">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-emerald-200">
                <MapPin className="h-3.5 w-3.5 text-[#ff9a62]" />
                {HOME_CONTENT.hero.badge}
              </span>
            </Reveal>

            <Reveal delay={0.08}>
              <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.08]">
                {HOME_CONTENT.hero.h1}
              </h1>
            </Reveal>

            <Reveal delay={0.14}>
              <p className="max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
                {HOME_CONTENT.hero.subtitle}
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <CallNowButton variant="primary" pulse />
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-6 py-4 text-sm font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
                >
                  <span>Explore 9 Core Services</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.26}>
              <ul className="grid gap-2.5 pt-4 text-sm text-emerald-100/90 sm:grid-cols-3">
                {HOME_CONTENT.hero.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#ff9a62]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={0.16} className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#0d2825] shadow-2xl">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={HOME_CONTENT.hero.image}
                  alt={HOME_CONTENT.hero.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071917]/80 via-transparent to-transparent" />
              </div>
              <div className="grid grid-cols-3 divide-x divide-white/10 border-t border-white/10 bg-[#0b2320] px-4 py-4 text-center">
                <div>
                  <p className="text-lg font-extrabold text-[#ff9a62]">24–48h</p>
                  <p className="text-[11px] font-medium text-slate-300">Growth Window</p>
                </div>
                <div>
                  <p className="text-lg font-extrabold text-emerald-300">9 Core</p>
                  <p className="text-[11px] font-medium text-slate-300">Mold Services</p>
                </div>
                <div>
                  <p className="text-lg font-extrabold text-white">6 Cities</p>
                  <p className="text-[11px] font-medium text-slate-300">River Region</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 1: UNDERSTANDING THE PROBLEM */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-slate-200 shadow-xl">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={HOME_CONTENT.problemOverview.image}
                  alt={HOME_CONTENT.problemOverview.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              <div className="bg-white px-5 py-3.5 text-xs font-medium text-slate-600 border-t border-slate-100">
                Safe protective containment &amp; moisture tracing stop spores from spreading into clean rooms.
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="space-y-5 lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#0d6e56]">
              <Droplets className="h-4 w-4" />
              {HOME_CONTENT.problemOverview.eyebrow}
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-[#0d2825] sm:text-4xl">
              {HOME_CONTENT.problemOverview.heading}
            </h2>
            <div className="space-y-4 text-base leading-relaxed text-slate-700">
              {HOME_CONTENT.problemOverview.paragraphs.map((paragraph, idx) => (
                <RichText
                  key={idx}
                  text={paragraph}
                  links={HOME_CONTENT.problemOverview.links}
                />
              ))}
            </div>
            <div className="pt-2">
              <CallNowButton variant="primary" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 2: WHEN PROFESSIONAL HELP IS NEEDED */}
      <section className="border-y border-slate-200/80 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="space-y-5 lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#d94e1f]">
                <AlertCircle className="h-4 w-4" />
                {HOME_CONTENT.whenToCallPro.eyebrow}
              </span>
              <h2 className="text-3xl font-extrabold tracking-tight text-[#0d2825] sm:text-4xl">
                {HOME_CONTENT.whenToCallPro.heading}
              </h2>
              <RichText
                text={HOME_CONTENT.whenToCallPro.intro}
                links={HOME_CONTENT.whenToCallPro.introLinks}
                className="text-base leading-relaxed text-slate-700"
              />
              <div className="relative overflow-hidden rounded-2xl border border-slate-200 shadow-md">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={HOME_CONTENT.whenToCallPro.image}
                    alt={HOME_CONTENT.whenToCallPro.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <CallNowButton variant="primary" />
            </Reveal>

            <StaggerGrid className="space-y-4 lg:col-span-7">
              {HOME_CONTENT.whenToCallPro.criteria.map((item) => (
                <StaggerCard
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-[#f7f9f8] p-6 shadow-sm"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0d2825] text-[#ff9a62]">
                      <ShieldCheck className="h-4 w-4" />
                    </span>
                    <div className="space-y-1.5">
                      <h3 className="text-lg font-bold text-[#0d2825]">{item.title}</h3>
                      <RichText
                        text={item.body}
                        links={item.links}
                        className="text-sm leading-relaxed text-slate-700 sm:text-base"
                      />
                    </div>
                  </div>
                </StaggerCard>
              ))}
            </StaggerGrid>
          </div>
        </div>
      </section>

      {/* SECTION 3: 9 SILO SERVICES GRID */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#0d6e56]">
              Complete Montgomery Service Silo
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-[#0d2825] sm:text-4xl">
              Nine Specialized Mold Services Under One Roof
            </h2>
            <p className="text-base text-slate-600">
              Every mold condition calls for a specific protocol. Explore our nine focused service
              pages or{" "}
              <Link href="/services" className="body-link">
                view the full Montgomery services pillar guide
              </Link>
              .
            </p>
          </div>
          <CallNowButton variant="compact" />
        </Reveal>

        <StaggerGrid className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ALL_SERVICES.map((service) => (
            <StaggerCard
              key={service.slug}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-xl"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={service.heroImage}
                  alt={service.heroImageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3.5 top-3.5 rounded-full bg-[#071917]/85 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-200 backdrop-blur-sm">
                  {service.category}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-bold text-[#0d2825]">{service.shortName}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                  {service.tagline}
                </p>
                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                  <Link href={`/services/${service.slug}`} className="body-link text-sm">
                    Explore {service.shortName}
                  </Link>
                  <ArrowRight className="h-4 w-4 text-[#d94e1f] transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </StaggerCard>
          ))}
        </StaggerGrid>
      </section>

      {/* SECTION 4: LOCAL NEIGHBORHOODS & HOUSING SCIENCE */}
      <section className="border-y border-slate-200/80 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <Reveal className="space-y-5 lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#0d6e56]">
                <Building2 className="h-4 w-4" />
                {HOME_CONTENT.localHousingRealities.eyebrow}
              </span>
              <h2 className="text-3xl font-extrabold tracking-tight text-[#0d2825] sm:text-4xl">
                {HOME_CONTENT.localHousingRealities.heading}
              </h2>
              <div className="space-y-4 text-base leading-relaxed text-slate-700">
                {HOME_CONTENT.localHousingRealities.paragraphs.map((paragraph, idx) => (
                  <RichText
                    key={idx}
                    text={paragraph}
                    links={HOME_CONTENT.localHousingRealities.links}
                  />
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.12} className="space-y-6 lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl border border-slate-200 shadow-lg">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={HOME_CONTENT.localHousingRealities.image}
                    alt={HOME_CONTENT.localHousingRealities.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="rounded-2xl border border-emerald-900/10 bg-[#effaf6] p-6">
                <h3 className="text-lg font-extrabold text-[#0d2825]">
                  Nearby River Region Service Areas
                </h3>
                <p className="mt-1.5 text-sm text-slate-700">
                  Every service extends across Montgomery County, Autauga County, and Elmore County.
                  Explore dedicated local guides:
                </p>
                <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {ALL_LOCATIONS.map((loc) => (
                    <li key={loc.slug} className="flex items-center gap-2 text-sm">
                      <MapPin className="h-4 w-4 shrink-0 text-[#0d6e56]" />
                      <Link href={`/locations/${loc.slug}`} className="body-link">
                        {loc.cityState}
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 pt-3 border-t border-emerald-900/10">
                  <Link href="/locations" className="body-link text-sm">
                    View full Tri-County River Region locations hub
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 5: 6-STEP PROCESS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl space-y-3">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#0d6e56]">
            {HOME_CONTENT.processSteps.eyebrow}
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight text-[#0d2825] sm:text-4xl">
            {HOME_CONTENT.processSteps.heading}
          </h2>
          <RichText
            text={HOME_CONTENT.processSteps.intro}
            links={HOME_CONTENT.processSteps.introLinks}
            className="text-base leading-relaxed text-slate-700"
          />
        </Reveal>

        <StaggerGrid className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {HOME_CONTENT.processSteps.steps.map((step) => (
            <StaggerCard
              key={step.number}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0d2825] text-sm font-extrabold text-[#ff9a62]">
                {step.number}
              </span>
              <h3 className="mt-4 text-lg font-bold text-[#0d2825]">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.description}</p>
            </StaggerCard>
          ))}
        </StaggerGrid>
      </section>

      {/* SECTION 6: DIAGNOSTICS & COST TRANSPARENCY */}
      <section className="border-y border-slate-200/80 bg-white py-16">
        <div className="mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <Reveal className="space-y-4 lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#0d6e56]">
                <Microscope className="h-4 w-4" />
                {HOME_CONTENT.healthAndTestingSection.eyebrow}
              </span>
              <h2 className="text-3xl font-extrabold tracking-tight text-[#0d2825]">
                {HOME_CONTENT.healthAndTestingSection.heading}
              </h2>
              <div className="space-y-4 text-base leading-relaxed text-slate-700">
                {HOME_CONTENT.healthAndTestingSection.paragraphs.map((p, i) => (
                  <RichText
                    key={i}
                    text={p}
                    links={HOME_CONTENT.healthAndTestingSection.links}
                  />
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-slate-200 shadow-lg">
                <Image
                  src={HOME_CONTENT.healthAndTestingSection.image}
                  alt={HOME_CONTENT.healthAndTestingSection.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>

          <div className="grid items-center gap-12 lg:grid-cols-12">
            <Reveal className="order-2 lg:order-1 lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-slate-200 shadow-lg">
                <Image
                  src={HOME_CONTENT.costFactorsSection.image}
                  alt={HOME_CONTENT.costFactorsSection.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </Reveal>

            <Reveal delay={0.1} className="order-1 space-y-4 lg:order-2 lg:col-span-7">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#0d6e56]">
                {HOME_CONTENT.costFactorsSection.eyebrow}
              </span>
              <h2 className="text-3xl font-extrabold tracking-tight text-[#0d2825]">
                {HOME_CONTENT.costFactorsSection.heading}
              </h2>
              <div className="space-y-4 text-base leading-relaxed text-slate-700">
                {HOME_CONTENT.costFactorsSection.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              <p className="text-sm text-slate-600">
                Want to review independent public-health standards? See{" "}
                <a
                  href={EXTERNAL_AUTHORITIES.epaMold.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="body-link"
                >
                  {EXTERNAL_AUTHORITIES.epaMold.label}
                </a>
                .
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 7: WHAT CALLERS SHOULD HAVE READY */}
      <CallerPrepSection cityLabel="Montgomery, AL" />

      {/* SECTION 8: RECENT MONTGOMERY BLOG GUIDES */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#0d6e56]">
              Local Field Guides
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-[#0d2825]">
              Latest Montgomery Mold &amp; Moisture Articles
            </h2>
          </div>
          <Link href="/blog" className="body-link text-sm">
            Read all Montgomery blog guides →
          </Link>
        </Reveal>

        <StaggerGrid className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {BLOG_POSTS.map((post) => (
            <StaggerCard
              key={post.slug}
              className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={post.image}
                  alt={post.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#0d6e56]">
                  {post.category} • {post.readTime}
                </span>
                <h3 className="mt-2 text-base font-bold leading-snug text-[#0d2825]">
                  {post.title}
                </h3>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-600">{post.excerpt}</p>
                <div className="mt-4 pt-3 border-t border-slate-100">
                  <Link href={`/blog/${post.slug}`} className="body-link text-xs">
                    Read full guide
                  </Link>
                </div>
              </div>
            </StaggerCard>
          ))}
        </StaggerGrid>
      </section>

      {/* SECTION 9: HOME FAQ PREVIEW */}
      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <Reveal className="mb-8 text-center">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#0d6e56]">
            Quick Answers
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0d2825]">
            Common Montgomery Mold Removal Questions
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Have more questions?{" "}
            <Link href="/faq" className="body-link">
              Read all 10 Montgomery Mold FAQs
            </Link>{" "}
            or visit our{" "}
            <Link href="/contact" className="body-link">
              Contact &amp; Service Map page
            </Link>
            .
          </p>
        </Reveal>
        <FaqAccordion items={HOME_CONTENT.homeFaqs} />
      </section>
    </>
  );
}

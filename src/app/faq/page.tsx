import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HelpCircle, ArrowRight, ExternalLink } from "lucide-react";
import { FAQ_CONTENT, FAQ_METADATA } from "@/data/faq";
import { SITE_CONFIG, EXTERNAL_AUTHORITIES } from "@/data/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CallNowButton } from "@/components/CallNowButton";
import { RichText } from "@/components/RichText";
import { Reveal } from "@/components/MotionPrimitives";
import { FaqAccordion } from "@/components/FaqAccordion";
import { CallerPrepSection } from "@/components/CallerPrepSection";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: FAQ_METADATA.title,
  description: FAQ_METADATA.description,
  alternates: { canonical: "/faq" },
  openGraph: {
    title: FAQ_METADATA.title,
    description: FAQ_METADATA.description,
    url: "/faq",
    images: [{ url: FAQ_CONTENT.heroImage, width: 1200, height: 800 }],
  },
};

export default function FaqPage() {
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.domain },
        { "@type": "ListItem", position: 2, name: "FAQ", item: `${SITE_CONFIG.domain}/faq` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQ_CONTENT.faqs.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ];

  const relatedLinks = [
    { anchor: "mold remediation in Montgomery", href: "/services/mold-remediation" },
    { anchor: "black mold removal in Montgomery", href: "/services/black-mold-removal" },
    { anchor: "mold testing in Montgomery", href: "/services/mold-testing" },
    { anchor: "crawl space mold removal in Montgomery", href: "/services/crawl-space-mold-removal" },
    { anchor: "mold removal in Prattville, AL", href: "/locations/prattville-al" },
    { anchor: "mold removal in Wetumpka, AL", href: "/locations/wetumpka-al" },
  ];

  return (
    <>
      <JsonLd data={schema} />

      {/* HERO */}
      <section className="bg-[#071917] text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:py-20 lg:px-8">
          <div className="space-y-5 lg:col-span-7">
            <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "FAQ" }]} onDark />
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-emerald-200">
              <HelpCircle className="h-3.5 w-3.5 text-[#ff9a62]" />
              10 Essential Questions &amp; Straight Answers
            </span>
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
              {FAQ_CONTENT.h1}
            </h1>
            <p className="text-base leading-relaxed text-slate-200 sm:text-lg">
              {FAQ_CONTENT.heroSubtitle}
            </p>
            <div className="pt-2">
              <CallNowButton variant="primary" pulse />
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-white/15 shadow-2xl">
              <Image
                src={FAQ_CONTENT.heroImage}
                alt={FAQ_CONTENT.heroImageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* INTRO + 10 FAQS */}
      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal className="mb-10 space-y-4">
          {FAQ_CONTENT.introParagraphs.map((p, idx) => (
            <RichText
              key={idx}
              text={p}
              links={FAQ_CONTENT.introLinks}
              className="text-base leading-relaxed text-slate-700"
            />
          ))}
        </Reveal>

        <Reveal>
          <FaqAccordion items={FAQ_CONTENT.faqs} />
        </Reveal>

        {/* RELATED SILO LINKS + EXTERNAL AUTHORITY */}
        <Reveal className="mt-12 rounded-3xl border border-emerald-900/15 bg-[#effaf6] p-7">
          <h2 className="text-xl font-extrabold text-[#0d2825]">
            Explore Detailed Service &amp; Location Guides
          </h2>
          <p className="mt-2 text-sm text-slate-700">
            Ready to dive deeper into a specific problem area or River Region city? Start here:
          </p>
          <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {relatedLinks.map((link) => (
              <li key={link.href} className="flex items-center gap-2 text-sm">
                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#d94e1f]" />
                <Link href={link.href} className="body-link">
                  {link.anchor}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 border-t border-emerald-900/15 pt-4 text-sm text-slate-700">
            For additional health and respiratory guidance regarding indoor dampness, visit{" "}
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
        </Reveal>
      </section>

      <CallerPrepSection cityLabel="Montgomery, AL" />
    </>
  );
}

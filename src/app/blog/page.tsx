import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Calendar, Clock, ArrowRight, BookOpen } from "lucide-react";
import { BLOG_HUB_CONTENT, BLOG_HUB_METADATA, BLOG_POSTS } from "@/data/blog";
import { SITE_CONFIG } from "@/data/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CallNowButton } from "@/components/CallNowButton";
import { RichText } from "@/components/RichText";
import { Reveal, StaggerGrid, StaggerCard } from "@/components/MotionPrimitives";
import { CallerPrepSection } from "@/components/CallerPrepSection";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: BLOG_HUB_METADATA.title,
  description: BLOG_HUB_METADATA.description,
  alternates: { canonical: "/blog" },
  openGraph: {
    title: BLOG_HUB_METADATA.title,
    description: BLOG_HUB_METADATA.description,
    url: "/blog",
    images: [{ url: BLOG_HUB_CONTENT.heroImage, width: 1200, height: 800 }],
  },
};

export default function BlogHubPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: BLOG_HUB_CONTENT.h1,
    description: BLOG_HUB_METADATA.description,
    url: `${SITE_CONFIG.domain}/blog`,
  };

  return (
    <>
      <JsonLd data={schema} />

      {/* HERO */}
      <section className="bg-[#071917] text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:py-20 lg:px-8">
          <div className="space-y-5 lg:col-span-7">
            <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Blog" }]} onDark />
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-emerald-200">
              <BookOpen className="h-3.5 w-3.5 text-[#ff9a62]" />
              Central Alabama Building-Science Guides
            </span>
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
              {BLOG_HUB_CONTENT.h1}
            </h1>
            <p className="text-base leading-relaxed text-slate-200 sm:text-lg">
              {BLOG_HUB_CONTENT.heroSubtitle}
            </p>
            <div className="pt-2">
              <CallNowButton variant="primary" />
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-white/15 shadow-2xl">
              <Image
                src={BLOG_HUB_CONTENT.heroImage}
                alt={BLOG_HUB_CONTENT.heroImageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED BLOG ARTICLES GRID */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal className="mb-10 max-w-2xl space-y-2">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#0d6e56]">
            In-Depth Local Articles
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight text-[#0d2825]">
            Featured Montgomery Mold &amp; Humidity Field Guides
          </h2>
        </Reveal>

        <StaggerGrid className="grid gap-8 md:grid-cols-2">
          {BLOG_POSTS.map((post) => (
            <StaggerCard
              key={post.slug}
              className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-xl"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-[#071917]/85 px-3 py-1 text-xs font-bold text-emerald-200 backdrop-blur-sm">
                  {post.category}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-7">
                <div className="flex items-center gap-4 text-xs font-medium text-slate-500">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {post.publishedAt}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {post.readTime}
                  </span>
                </div>
                <h3 className="mt-3 text-xl font-extrabold leading-snug text-[#0d2825]">
                  {post.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{post.excerpt}</p>
                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                  <Link href={`/blog/${post.slug}`} className="body-link text-sm">
                    Read Complete Guide
                  </Link>
                  <ArrowRight className="h-4 w-4 text-[#d94e1f] transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </StaggerCard>
          ))}
        </StaggerGrid>
      </section>

      {/* EDITORIAL OVERVIEW + SEASONAL CALENDAR */}
      <section className="border-y border-slate-200/80 bg-white py-16">
        <div className="mx-auto max-w-5xl space-y-12 px-4 sm:px-6 lg:px-8">
          <Reveal className="space-y-4">
            <h2 className="text-3xl font-extrabold tracking-tight text-[#0d2825]">
              {BLOG_HUB_CONTENT.editorialHeading}
            </h2>
            <div className="space-y-4 text-base leading-relaxed text-slate-700">
              {BLOG_HUB_CONTENT.editorialParagraphs.map((p, idx) => (
                <RichText key={idx} text={p} links={BLOG_HUB_CONTENT.editorialLinks} />
              ))}
            </div>
          </Reveal>

          <Reveal className="space-y-5">
            <h2 className="text-3xl font-extrabold tracking-tight text-[#0d2825]">
              {BLOG_HUB_CONTENT.seasonalHeading}
            </h2>
            <RichText
              text={BLOG_HUB_CONTENT.seasonalIntro}
              links={BLOG_HUB_CONTENT.seasonalLinks}
              className="text-base leading-relaxed text-slate-700"
            />
            <div className="grid gap-5 pt-2 sm:grid-cols-2">
              {BLOG_HUB_CONTENT.seasons.map((item) => (
                <div
                  key={item.season}
                  className="rounded-2xl border border-slate-200 bg-[#f7f9f8] p-6"
                >
                  <h3 className="text-lg font-extrabold text-[#0d2825]">{item.season}</h3>
                  <p className="mt-1 text-xs font-bold uppercase tracking-wider text-[#d94e1f]">
                    {item.risk}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-700">{item.checklist}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <CallerPrepSection cityLabel="Montgomery, AL" />
    </>
  );
}

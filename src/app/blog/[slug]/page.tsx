import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, Clock, ExternalLink, ArrowRight, CheckCircle2 } from "lucide-react";
import { BLOG_POSTS, getBlogPostBySlug } from "@/data/blog";
import { SITE_CONFIG } from "@/data/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CallNowButton } from "@/components/CallNowButton";
import { RichText } from "@/components/RichText";
import { Reveal } from "@/components/MotionPrimitives";
import { CallerPrepSection } from "@/components/CallerPrepSection";
import { JsonLd } from "@/components/JsonLd";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};

  return {
    title: post.metaTitle,
    description: post.metaDescription,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.metaTitle,
      description: post.metaDescription,
      type: "article",
      url: `/blog/${post.slug}`,
      images: [{ url: post.image, width: 1200, height: 800 }],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const otherPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug);

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.domain },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_CONFIG.domain}/blog` },
        {
          "@type": "ListItem",
          position: 3,
          name: post.title,
          item: `${SITE_CONFIG.domain}/blog/${post.slug}`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.metaDescription,
      datePublished: post.publishedAt,
      author: { "@type": "Organization", name: post.author },
      publisher: { "@type": "Organization", name: SITE_CONFIG.brandLogo },
      image: `${SITE_CONFIG.domain}${post.image}`,
    },
  ];

  return (
    <>
      <JsonLd data={schema} />

      <article>
        {/* HEADER */}
        <header className="bg-[#071917] text-white">
          <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Blog", href: "/blog" },
                { label: post.category },
              ]}
              onDark
            />
            <span className="inline-block rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-emerald-200">
              {post.category}
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl sm:leading-tight">
              {post.title}
            </h1>
            <div className="mt-5 flex flex-wrap items-center gap-5 text-sm text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-[#ff9a62]" />
                {post.publishedAt}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-emerald-300" />
                {post.readTime}
              </span>
              <span>By {post.author}</span>
            </div>
          </div>
        </header>

        {/* FEATURED IMAGE + BODY */}
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
          <Reveal>
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl border border-slate-200 shadow-xl">
              <Image
                src={post.image}
                alt={post.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-cover"
              />
            </div>
          </Reveal>

          <div className="mt-10 space-y-10">
            {post.sections.map((section) => (
              <Reveal key={section.heading} className="space-y-4">
                <h2 className="text-2xl font-extrabold text-[#0d2825] sm:text-3xl">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p, idx) => (
                  <RichText
                    key={idx}
                    text={p}
                    links={post.internalLinks}
                    className="text-base leading-relaxed text-slate-700"
                  />
                ))}
                {section.bullets && (
                  <ul className="space-y-2.5 rounded-2xl border border-slate-200 bg-white p-6">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3 text-sm text-slate-700 sm:text-base">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0d6e56]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </Reveal>
            ))}

            {/* INTERNAL & EXTERNAL AUTHORITY BOX */}
            <Reveal className="rounded-3xl border border-emerald-900/15 bg-[#effaf6] p-7">
              <h2 className="text-xl font-extrabold text-[#0d2825]">
                Related Montgomery Mold Services &amp; Nearby Locations
              </h2>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {post.internalLinks.map((link) => (
                  <li key={link.href} className="flex items-center gap-2 text-sm">
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#d94e1f]" />
                    <Link href={link.href} className="body-link">
                      {link.anchor}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-5 border-t border-emerald-900/15 pt-4 text-sm text-slate-700">
                {post.externalLink.context}{" "}
                <a
                  href={post.externalLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="body-link inline-flex items-baseline gap-1"
                >
                  <span>{post.externalLink.anchor}</span>
                  <ExternalLink className="inline h-3.5 w-3.5 translate-y-[2px]" />
                </a>
                .
              </div>
              <div className="mt-6">
                <CallNowButton variant="primary" />
              </div>
            </Reveal>

            {/* MORE ARTICLES */}
            <div className="border-t border-slate-200 pt-10">
              <h2 className="text-2xl font-extrabold text-[#0d2825]">More Montgomery Guides</h2>
              <div className="mt-5 grid gap-5 sm:grid-cols-3">
                {otherPosts.map((other) => (
                  <div
                    key={other.slug}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                  >
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#0d6e56]">
                      {other.category}
                    </span>
                    <h3 className="mt-1.5 text-sm font-bold text-[#0d2825]">{other.title}</h3>
                    <div className="mt-3">
                      <Link href={`/blog/${other.slug}`} className="body-link text-xs">
                        Read guide →
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </article>

      <CallerPrepSection cityLabel="Montgomery, AL" />
    </>
  );
}

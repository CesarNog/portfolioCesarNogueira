import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { siteConfig } from "@/lib/site-config";
import { blogPosts, getBlogPost } from "@/lib/blog-posts";
import { jsonLdScript } from "@/lib/json-ld";
import { ogDefaults, twitterDefaults } from "@/lib/page-metadata";
import { CaseStudyHeader } from "@/components/case-study-header";
import { SiteFooter } from "@/components/site-footer";
import { BlogPostBody } from "@/components/blog-post-body";

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};

  const title = `${post.title} · ${siteConfig.name}`;
  const url = `${siteConfig.url}/blog/${post.slug}`;

  return {
    title: { absolute: title },
    description: post.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      ...ogDefaults,
      type: "article",
      publishedTime: post.publishedDate,
      authors: [siteConfig.url],
      url,
      title,
      description: post.metaDescription,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      ...twitterDefaults,
      card: "summary_large_image",
      title,
      description: post.metaDescription,
      images: [{ url: "/opengraph-image", alt: post.title }],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const url = `${siteConfig.url}/blog/${post.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: post.title,
        description: post.metaDescription,
        url,
        datePublished: post.publishedDate,
        dateModified: post.publishedDate,
        image: `${siteConfig.url}/opengraph-image`,
        author: {
          "@type": "Person",
          "@id": `${siteConfig.url}/#person`,
          name: siteConfig.name,
          url: siteConfig.url,
        },
        publisher: { "@id": `${siteConfig.url}/#organization` },
        about: post.domainLabel,
        mainEntityOfPage: url,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
          { "@type": "ListItem", position: 2, name: "Field Notes", item: `${siteConfig.url}/blog` },
          { "@type": "ListItem", position: 3, name: post.title, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }}
      />
      <CaseStudyHeader />
      <main className="mx-auto max-w-3xl px-6 py-20 lg:py-28">
        <BlogPostBody post={post} />
      </main>
      <SiteFooter />
    </>
  );
}

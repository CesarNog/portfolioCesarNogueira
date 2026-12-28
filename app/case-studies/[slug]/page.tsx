import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { siteConfig, projects } from "@/lib/site-config";
import { jsonLdScript } from "@/lib/json-ld";
import { ogDefaults, twitterDefaults } from "@/lib/page-metadata";
import { CaseStudyHeader } from "@/components/case-study-header";
import { SiteFooter } from "@/components/site-footer";
import { CaseStudyBody } from "@/components/case-study-body";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.id }));
}

function getProject(slug: string) {
  return projects.find((p) => p.id === slug);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  const { metaTitle: title, metaDescription: description } = project;
  const url = `${siteConfig.url}/case-studies/${project.id}`;

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      ...ogDefaults,
      type: "article",
      url,
      title,
      description,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: title }],
    },
    twitter: {
      ...twitterDefaults,
      card: "summary_large_image",
      title,
      description,
      images: [{ url: "/opengraph-image", alt: title }],
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const url = `${siteConfig.url}/case-studies/${project.id}`;
  const publishedDate = "2026-07-21";

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: `${project.title} — Case Study`,
        description: project.outcome,
        url,
        datePublished: publishedDate,
        dateModified: publishedDate,
        image: `${siteConfig.url}/opengraph-image`,
        author: {
          "@type": "Person",
          "@id": `${siteConfig.url}/#person`,
          name: siteConfig.name,
          url: siteConfig.url,
        },
        publisher: { "@id": `${siteConfig.url}/#organization` },
        about: project.category,
        mainEntityOfPage: url,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
          { "@type": "ListItem", position: 2, name: "Case Studies", item: `${siteConfig.url}/case-studies` },
          { "@type": "ListItem", position: 3, name: project.title, item: url },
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
        <CaseStudyBody project={project} />
      </main>
      <SiteFooter />
    </>
  );
}

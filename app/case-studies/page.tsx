import type { Metadata } from "next";
import { siteConfig, projects } from "@/lib/site-config";
import { jsonLdScript } from "@/lib/json-ld";
import { ogDefaults, twitterDefaults } from "@/lib/page-metadata";
import { CaseStudyHeader } from "@/components/case-study-header";
import { SiteFooter } from "@/components/site-footer";
import { CaseStudiesIndexBody } from "@/components/case-studies-index-body";

const title = "Cloud, FinOps & Data Case Studies";
const description = siteConfig.caseStudiesDescription;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${siteConfig.url}/case-studies` },
  openGraph: {
    ...ogDefaults,
    type: "website",
    url: `${siteConfig.url}/case-studies`,
    title: `${title} · ${siteConfig.name}`,
    description,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: title }],
  },
  twitter: {
    ...twitterDefaults,
    card: "summary_large_image",
    title: `${title} · ${siteConfig.name}`,
    description,
    images: [{ url: "/opengraph-image", alt: title }],
  },
};

export default function CaseStudiesIndexPage() {
  const url = `${siteConfig.url}/case-studies`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#collection`,
        url,
        name: title,
        description,
        isPartOf: { "@id": `${siteConfig.url}/#website` },
        about: { "@id": `${siteConfig.url}/#person` },
        hasPart: projects.map((p) => ({
          "@type": "Article",
          "@id": `${siteConfig.url}/case-studies/${p.id}#article`,
          url: `${siteConfig.url}/case-studies/${p.id}`,
          headline: `${p.title} — Case Study`,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
          { "@type": "ListItem", position: 2, name: "Case Studies", item: url },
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
        <CaseStudiesIndexBody />
      </main>
      <SiteFooter />
    </>
  );
}

import type { Metadata } from "next";
import { BrandPage } from "@/components/BrandPlatform";
import { servicePages } from "@/lib/brandPages";
import { siteUrl } from "@/lib/site";

const service = servicePages["ceramic-coatings"];
const title = "Ceramic Coating & Protection | A&S Detailing, Tyler TX";
const canonical = "/services/ceramic-coatings";
const faqs = [
  {
    question: "How long does ceramic coating last?",
    answer: "Longevity depends on coating tier, preparation, storage, driving habits, and maintenance cadence.",
  },
  {
    question: "Should paint correction happen before ceramic coating?",
    answer: "Correction options depend on the condition of the paint. The coating is only as good as the surface underneath.",
  },
] as const;

export const metadata: Metadata = {
  title,
  description: service.intro,
  alternates: { canonical },
  openGraph: {
    title,
    description: service.intro,
    url: canonical,
    siteName: "A&S Mobile Detail",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: service.intro,
  },
};

export default function CeramicCoatingsPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Ceramic Protection",
    provider: { "@type": "AutoDetailing", name: "A&S Detailing", url: siteUrl },
    url: `${siteUrl}/services/ceramic-coatings`,
    areaServed: "East Texas",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <BrandPage
        hero={{ eyebrow: service.eyebrow, title: service.title, intro: service.intro }}
        blocks={[
          ...service.blocks,
          ...faqs.map(({ question, answer }) => ({
            eyebrow: "Frequently Asked Questions",
            title: question,
            body: answer,
          })),
        ]}
        feature={{ eyebrow: "Consultation CTA", title: "Protect the vehicle before Texas does damage", body: "Ceramic coating is best planned after condition, correction needs, and maintenance expectations are clear.", points: [...service.points] }}
      />
    </>
  );
}

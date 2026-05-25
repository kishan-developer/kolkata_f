import ServiceClient from "./ServiceClient";

export function generateStaticParams() {
  return [
    { slug: "seo" },
    { slug: "social-media" },
    { slug: "website" },
    { slug: "ppc" },
    { slug: "personal-branding" },
    { slug: "influencer" },
    { slug: "branding" },
    { slug: "content" },
  ];
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ServiceClient slug={slug} />;
}

import { notFound } from "next/navigation";
import { getAllSlugs, getLanding } from "@/lib/content";
import { DocumentLayout } from "@/components/DocumentLayout";

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  return params.then(({ slug }) => {
    try {
      const doc = getLanding(slug);
      return {
        title: `${doc.meta.title} — Ingenia Latam`,
        description: doc.meta.subtitle,
      };
    } catch {
      return { title: "Not Found" };
    }
  });
}

export default async function LandingPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  try {
    const doc = getLanding(slug);
    return <DocumentLayout doc={doc} />;
  } catch {
    notFound();
  }
}

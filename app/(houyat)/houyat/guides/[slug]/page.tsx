import { notFound } from "next/navigation";
import { GuideDetail } from "@houyat/components/GuideDetail";
import { GUIDES, guideBySlug } from "@houyat/data/guides";

export function generateStaticParams() {
  return GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = guideBySlug(slug);
  if (!guide) return { title: "Guide not found · Hou Yat" };
  return { title: `${guide.en} · Hou Yat` };
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = guideBySlug(slug);
  if (!guide) notFound();
  return <GuideDetail guide={guide} />;
}

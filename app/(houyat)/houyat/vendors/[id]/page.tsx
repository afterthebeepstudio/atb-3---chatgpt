import { notFound } from "next/navigation";
import { VendorDetailView } from "@houyat/components/VendorDetailView";
import { LIVE_VENDORS, vendorById } from "@houyat/lib/catalog";
import { englishVendorName } from "@houyat/lib/vendorLocale";

export function generateStaticParams() {
  return LIVE_VENDORS.map((vendor) => ({ id: vendor.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const vendor = vendorById(id);
  if (!vendor) return { title: "Listing not found · Hou Yat" };
  return {
    title: `${englishVendorName(vendor.name)} · Hou Yat`,
    description: vendor.highlights[0] ?? vendor.category,
  };
}

export default async function VendorPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const vendor = vendorById(id);
  if (!vendor) notFound();
  return <VendorDetailView vendor={vendor} />;
}

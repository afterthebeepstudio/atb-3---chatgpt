import { ForVendorsView } from "@houyat/components/ForVendorsView";

export default async function ForVendorsPage({
  searchParams,
}: {
  searchParams: Promise<{ intent?: string; vendor?: string }>;
}) {
  const params = await searchParams;
  return <ForVendorsView intent={params.intent} vendorId={params.vendor} />;
}

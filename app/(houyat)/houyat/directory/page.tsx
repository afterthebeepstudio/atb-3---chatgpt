import { DirectoryView } from "@houyat/components/DirectoryView";
import { filterVendors } from "@houyat/lib/catalog";

export default async function DirectoryPage({
  searchParams,
}: {
  searchParams: Promise<{
    q?: string;
    stage?: string;
    area?: string;
    language?: string;
    budget?: string;
    style?: string;
    pet?: string;
  }>;
}) {
  const params = await searchParams;
  const filters = {
    q: params.q ?? "",
    stage: params.stage ?? "",
    area: params.area ?? "",
    language: params.language ?? "",
    budget: params.budget ?? "",
    style: params.style ?? "",
    pet: params.pet ?? "",
  };

  return <DirectoryView filters={filters} results={filterVendors(filters)} />;
}
